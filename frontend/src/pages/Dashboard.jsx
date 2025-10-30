import React, { useState, useEffect } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import SummaryCards from '../components/SummaryCards';
import CategoryCard from '../components/CategoryCard';
import AddCategoryForm from '../components/AddCategoryForm';
import ExpenseChart from '../components/ExpenseChart';
import { categoryAPI } from '../utils/api';

const Dashboard = () => {
  const [categories, setCategories] = useState([]);
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [categoriesRes, summaryRes] = await Promise.all([
        categoryAPI.getAll(),
        categoryAPI.getSummary()
      ]);
      
      setCategories(categoriesRes.data);
      setSummary(summaryRes.data);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddCategory = async (categoryData) => {
    try {
      await categoryAPI.create(categoryData);
      toast.success('Category added successfully!');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add category');
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm('Are you sure you want to delete this category?')) {
      return;
    }

    try {
      await categoryAPI.delete(categoryId);
      toast.success('Category deleted successfully!');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete category');
    }
  };

  const handleUpdateSpent = async (categoryId, spentAmount) => {
    try {
      await categoryAPI.updateSpent(categoryId, spentAmount);
      toast.success('Spent amount updated successfully!');
      fetchData();
    } catch (error) {
      toast.error('Failed to update spent amount');
    }
  };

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
            <h1 className="neon-text" style={{
              fontSize: '3.5rem',
              fontWeight: '900',
              margin: '0 0 16px 0',
              letterSpacing: '3px',
              textTransform: 'uppercase'
            }}>
              Financial Hub
            </h1>
            <p style={{
              color: '#000000',
              margin: 0,
              fontSize: '1.2rem',
              letterSpacing: '1px'
            }}>
              Advanced Budget Management System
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
            <Link to="/expenses" className="btn btn-secondary" style={{ color: 'white' }}>
              View Expenses
            </Link>
            <Link to="/expense-summary" className="btn btn-secondary" style={{ color: 'white' }}>
              Expense Summary
            </Link>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn btn-primary"
            >
              <Plus size={18} />
              Add Category
            </button>
          </div>
        </div>

        <SummaryCards summary={summary} />

        {/* Mini Chart */}
        {categories.length > 0 && (
          <div className="card" style={{ marginBottom: '2rem' }}>
            <h3 style={{
              fontSize: '1.2rem',
              fontWeight: '600',
              color: '#333',
              marginBottom: '1.5rem'
            }}>
              Budget Overview
            </h3>
            <ExpenseChart
              data={categories.map(cat => ({
                label: cat.categoryName,
                value: cat.allocatedAmount
              }))}
              type="bar"
            />
          </div>
        )}

        {categories.length === 0 ? (
          <div className="card text-center">
            <div style={{ padding: '3rem 1rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(52, 152, 219, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem'
              }}>
                <Plus size={40} color="#3498db" />
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#333',
                margin: '0 0 1rem 0'
              }}>
                No Categories Yet
              </h3>
              <p style={{
                color: '#666',
                marginBottom: '2rem',
                fontSize: '1.1rem'
              }}>
                Start by creating your first budget category to track your expenses
              </p>
              <button
                onClick={() => setShowAddForm(true)}
                className="btn btn-primary"
              >
                <Plus size={18} />
                Create Your First Category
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
                Budget Categories ({categories.length})
              </h2>
            </div>
            
            <div className="masonry">
              {categories.map((category) => (
                <CategoryCard
                  key={category._id}
                  category={category}
                  onDelete={handleDeleteCategory}
                  onUpdateSpent={handleUpdateSpent}
                />
              ))}
            </div>
          </div>
        )}

        <AddCategoryForm
          isOpen={showAddForm}
          onClose={() => setShowAddForm(false)}
          onAdd={handleAddCategory}
        />
      </div>
    </>
  );
};

export default Dashboard;