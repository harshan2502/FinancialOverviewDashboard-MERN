import React, { useState, useEffect } from 'react';
import { ArrowLeft, RefreshCw, ArrowUp, Target, Calendar, Banknote, Filter, PieChart, TrendingUp, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import ExpenseChart from '../components/ExpenseChart';
import { expenseAPI } from '../utils/api';

const ExpenseSummary = () => {
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('totalAmount');
  const [sortOrder, setSortOrder] = useState('desc');
  const [chartType, setChartType] = useState('pie');

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      setIsLoading(true);
      const response = await expenseAPI.getSummary();
      setSummary(response.data);
    } catch (error) {
      toast.error('Failed to fetch expense summary');
    } finally {
      setIsLoading(false);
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

  const summaryCards = [
    {
      title: 'Total Expenses',
      value: `₹${summary?.totalExpenses?.toLocaleString() || 0}`,
      icon: Banknote,
      color: '#e67e22',
      bgColor: 'rgba(230, 126, 34, 0.1)'
    },
    {
      title: 'Total Transactions',
      value: summary?.expenseCount || 0,
      icon: ArrowUp,
      color: '#27ae60',
      bgColor: 'rgba(39, 174, 96, 0.1)'
    },
    {
      title: 'Categories Used',
      value: summary?.categorySummary?.length || 0,
      icon: Target,
      color: '#9b59b6',
      bgColor: 'rgba(155, 89, 182, 0.1)'
    },
    {
      title: 'Average per Category',
      value: summary?.categorySummary?.length > 0 
        ? `₹${Math.round(summary.totalExpenses / summary.categorySummary.length).toLocaleString()}`
        : '₹0',
      icon: Calendar,
      color: '#3498db',
      bgColor: 'rgba(52, 152, 219, 0.1)'
    }
  ];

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
              Expense Summary
            </h1>
            <p style={{
              color: '#000000',
              margin: 0,
              fontSize: '1.1rem'
            }}>
              Overview of your spending patterns and trends
            </p>
          </div>
          
          <button
            onClick={fetchSummary}
            className="btn btn-secondary"
            style={{ color: 'white' }}
          >
            <RefreshCw size={18} />
            Refresh
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-2 mb-4">
          {summaryCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div key={index} className="card fade-in" style={{
                background: card.bgColor,
                border: `2px solid ${card.color}20`
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <p style={{
                      fontSize: '0.9rem',
                      color: '#666',
                      margin: '0 0 8px 0',
                      fontWeight: '500'
                    }}>
                      {card.title}
                    </p>
                    <p style={{
                      fontSize: '2rem',
                      fontWeight: '700',
                      color: card.color,
                      margin: 0
                    }}>
                      {card.value}
                    </p>
                  </div>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: card.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <IconComponent size={28} color="white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Section */}
        {summary?.categorySummary?.length > 0 && (
          <div className="card">
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#333',
                margin: 0
              }}>
                Expense Visualization
              </h2>
              
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setChartType('pie')}
                  className={`btn ${chartType === 'pie' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <PieChart size={16} />
                  Pie
                </button>
                <button
                  onClick={() => setChartType('bar')}
                  className={`btn ${chartType === 'bar' ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <BarChart3 size={16} />
                  Bar
                </button>
              </div>
            </div>
            
            <ExpenseChart
              data={summary.categorySummary.map(cat => ({
                label: cat.categoryName,
                value: cat.totalAmount
              }))}
              type={chartType}
            />
          </div>
        )}

        {/* Category Breakdown */}
        {summary?.categorySummary?.length > 0 ? (
          <div className="card">
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '2rem'
            }}>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#333',
                margin: 0
              }}>
                Spending by Category
              </h2>
              
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Filter size={16} color="#666" />
                <select
                  className="form-input"
                  value={`${sortBy}-${sortOrder}`}
                  onChange={(e) => {
                    const [field, order] = e.target.value.split('-');
                    setSortBy(field);
                    setSortOrder(order);
                  }}
                  style={{ width: 'auto', minWidth: '150px' }}
                >
                  <option value="totalAmount-desc">Amount (High to Low)</option>
                  <option value="totalAmount-asc">Amount (Low to High)</option>
                  <option value="expenseCount-desc">Transactions (Most)</option>
                  <option value="expenseCount-asc">Transactions (Least)</option>
                  <option value="categoryName-asc">Name (A-Z)</option>
                  <option value="categoryName-desc">Name (Z-A)</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-2">
              {summary.categorySummary
                .sort((a, b) => {
                  let aValue = a[sortBy];
                  let bValue = b[sortBy];
                  
                  if (sortBy === 'categoryName') {
                    aValue = aValue.toLowerCase();
                    bValue = bValue.toLowerCase();
                  }
                  
                  if (sortOrder === 'asc') {
                    return aValue > bValue ? 1 : -1;
                  } else {
                    return aValue < bValue ? 1 : -1;
                  }
                })
                .map((category, index) => {
                const percentage = ((category.totalAmount / summary.totalExpenses) * 100).toFixed(1);
                return (
                  <div key={index} style={{
                    padding: '1.5rem',
                    background: 'rgba(102, 126, 234, 0.05)',
                    borderRadius: '12px',
                    border: '1px solid rgba(102, 126, 234, 0.1)'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1rem'
                    }}>
                      <h3 style={{
                        fontSize: '1.1rem',
                        fontWeight: '600',
                        color: '#333',
                        margin: 0
                      }}>
                        {category.categoryName}
                      </h3>
                      <span style={{
                        fontSize: '0.9rem',
                        color: '#667eea',
                        fontWeight: '600'
                      }}>
                        {percentage}%
                      </span>
                    </div>
                    
                    <div style={{
                      width: '100%',
                      height: '8px',
                      backgroundColor: 'rgba(102, 126, 234, 0.2)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      marginBottom: '1rem'
                    }}>
                      <div style={{
                        width: `${percentage}%`,
                        height: '100%',
                        backgroundColor: '#667eea',
                        transition: 'width 0.3s ease'
                      }} />
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div>
                        <div style={{
                          fontSize: '1.3rem',
                          fontWeight: '700',
                          color: '#667eea'
                        }}>
                          ₹{category.totalAmount.toLocaleString()}
                        </div>
                        <div style={{
                          fontSize: '0.9rem',
                          color: '#666'
                        }}>
                          {category.expenseCount} transaction{category.expenseCount !== 1 ? 's' : ''}
                        </div>
                      </div>
                      <div style={{
                        fontSize: '0.9rem',
                        color: '#666'
                      }}>
                        Avg: ₹{Math.round(category.totalAmount / category.expenseCount).toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="card text-center">
            <div style={{ padding: '3rem 1rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(245, 158, 11, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem'
              }}>
                <PieChart size={40} color="#f59e0b" />
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '600',
                color: '#333',
                margin: '0 0 1rem 0'
              }}>
                No Expense Data
              </h3>
              <p style={{
                color: '#666',
                marginBottom: '2rem',
                fontSize: '1.1rem'
              }}>
                Add some expenses to see your spending summary
              </p>
              <Link to="/expenses" className="btn btn-primary">
                <TrendingUp size={18} />
                View Expenses
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ExpenseSummary;