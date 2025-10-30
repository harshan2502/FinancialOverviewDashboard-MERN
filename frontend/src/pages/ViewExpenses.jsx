import React, { useState, useEffect } from 'react';
import { Plus, RefreshCw, ArrowLeft, Search, Filter, SortDesc } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import ExpenseCard from '../components/ExpenseCard';
import AddExpenseForm from '../components/AddExpenseForm';
import { expenseAPI, categoryAPI } from '../utils/api';

const ViewExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [expensesRes, categoriesRes] = await Promise.all([
        expenseAPI.getAll(),
        categoryAPI.getAll()
      ]);
      
      setExpenses(expensesRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddExpense = async (expenseData) => {
    try {
      await expenseAPI.create(expenseData);
      toast.success('Expense added successfully!');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add expense');
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) {
      return;
    }

    try {
      await expenseAPI.delete(expenseId);
      toast.success('Expense deleted successfully!');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete expense');
    }
  };

  const filteredAndSortedExpenses = expenses
    .filter(expense => {
      const matchesSearch = expense.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           expense.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || expense.categoryId?._id === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      let aValue, bValue;
      switch (sortBy) {
        case 'amount':
          aValue = a.amount;
          bValue = b.amount;
          break;
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        default:
          aValue = new Date(a.date);
          bValue = new Date(b.date);
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="loading">
          <div className="spinner" />
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        <div className="dashboard-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Link to="/dashboard" className="btn btn-secondary" style={{ color: 'white' }}>
                <ArrowLeft size={18} />
                Back to Dashboard
              </Link>
            </div>
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: 'white',
              margin: '0 0 8px 0'
            }}>
              All Expenses
            </h1>
            <p style={{
              color: '#000000',
              margin: 0,
              fontSize: '1.1rem'
            }}>
              Track and manage your expense history
            </p>
          </div>
          
          <div className="dashboard-actions">
            <button
              onClick={fetchData}
              className="btn btn-secondary"
              style={{ color: 'white' }}
            >
              <RefreshCw size={18} />
              Refresh
            </button>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn btn-primary"
            >
              <Plus size={18} />
              Add Expense
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            alignItems: 'end'
          }}>
            <div>
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Search size={16} />
                Search Expenses
              </label>
              <input
                type="text"
                className="form-input"
                placeholder="Search by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div>
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Filter size={16} />
                Filter by Category
              </label>
              <select
                className="form-input"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category._id} value={category._id}>
                    {category.categoryName}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <SortDesc size={16} />
                Sort By
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <select
                  className="form-input"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{ flex: 2 }}
                >
                  <option value="date">Date</option>
                  <option value="amount">Amount</option>
                  <option value="title">Title</option>
                </select>
                <select
                  className="form-input"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  style={{ flex: 1 }}
                >
                  <option value="desc">↓</option>
                  <option value="asc">↑</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {filteredAndSortedExpenses.length === 0 && expenses.length > 0 ? (
          <div className="card text-center">
            <div style={{ padding: '2rem 1rem' }}>
              <h3 style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                color: '#333',
                margin: '0 0 1rem 0'
              }}>
                No expenses match your filters
              </h3>
              <p style={{
                color: '#666',
                margin: 0
              }}>
                Try adjusting your search or filter criteria
              </p>
            </div>
          </div>
        ) : expenses.length === 0 ? (
          <div className="card text-center">
            <div style={{ padding: '3rem 1rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(230, 126, 34, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem'
              }}>
                <Plus size={40} color="#e67e22" />
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#333',
                margin: '0 0 1rem 0'
              }}>
                No Expenses Yet
              </h3>
              <p style={{
                color: '#666',
                marginBottom: '2rem',
                fontSize: '1.1rem'
              }}>
                Start tracking your expenses by adding your first expense
              </p>
              <button
                onClick={() => setShowAddForm(true)}
                className="btn btn-primary"
              >
                <Plus size={18} />
                Add Your First Expense
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: 'white',
                margin: 0
              }}>
                Expenses ({filteredAndSortedExpenses.length} of {expenses.length})
              </h2>
            </div>
            
            <div className="grid grid-3">
              {filteredAndSortedExpenses.map((expense) => (
                <ExpenseCard
                  key={expense._id}
                  expense={expense}
                  onDelete={handleDeleteExpense}
                />
              ))}
            </div>
          </div>
        )}

        <AddExpenseForm
          categories={categories}
          isOpen={showAddForm}
          onClose={() => setShowAddForm(false)}
          onAdd={handleAddExpense}
        />
      </div>
    </>
  );
};

export default ViewExpenses;