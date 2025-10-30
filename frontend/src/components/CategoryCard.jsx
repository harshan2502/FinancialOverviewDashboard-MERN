import React, { useState } from 'react';
import { Trash2, Edit3, Banknote, TrendingUp, TrendingDown, MoreVertical } from 'lucide-react';

const CategoryCard = ({ category, onDelete, onUpdateSpent }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [spentAmount, setSpentAmount] = useState(category.spentAmount);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleUpdateSpent = async () => {
    await onUpdateSpent(category._id, parseFloat(spentAmount));
    setIsEditing(false);
  };

  const progressPercentage = (category.spentAmount / category.allocatedAmount) * 100;
  const isOverBudget = category.spentAmount > category.allocatedAmount;

  const getProgressColor = () => {
    if (isOverBudget) return 'linear-gradient(135deg, #ff6b6b, #ee5a52)';
    if (progressPercentage > 80) return 'linear-gradient(135deg, #ffa726, #ff9800)';
    if (progressPercentage > 60) return 'linear-gradient(135deg, #ffeb3b, #ffc107)';
    return 'linear-gradient(135deg, #4caf50, #45a049)';
  };

  return (
    <div className="card fade-in" style={{
      background: `linear-gradient(135deg, 
        ${isOverBudget ? 'rgba(255, 107, 107, 0.05)' : 'rgba(76, 175, 80, 0.05)'}, 
        rgba(255, 255, 255, 0.95))`
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '1.5rem'
      }}>
        <div>
          <h3 style={{
            fontSize: '1.4rem',
            fontWeight: '700',
            color: '#1a202c',
            margin: '0 0 8px 0',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            {category.categoryName}
          </h3>
          {category.description && (
            <p style={{
              color: '#718096',
              fontSize: '0.9rem',
              margin: 0,
              fontStyle: 'italic'
            }}>
              {category.description}
            </p>
          )}
        </div>
        
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="btn btn-secondary"
            style={{ padding: '10px', minWidth: 'auto' }}
          >
            <MoreVertical size={16} />
          </button>
          
          {showDropdown && (
            <div style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '8px',
              background: 'white',
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
              border: '1px solid rgba(0, 0, 0, 0.1)',
              minWidth: '150px',
              zIndex: 10
            }}>
              <button
                onClick={() => {
                  setIsEditing(!isEditing);
                  setShowDropdown(false);
                }}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: 'none',
                  background: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#374151',
                  fontSize: '14px',
                  borderRadius: '12px 12px 0 0'
                }}
                onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
                onMouseLeave={(e) => e.target.style.background = 'none'}
              >
                <Edit3 size={16} />
                Edit Amount
              </button>
              <button
                onClick={() => {
                  onDelete(category._id);
                  setShowDropdown(false);
                }}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: 'none',
                  background: 'none',
                  textAlign: 'left',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#dc2626',
                  fontSize: '14px',
                  borderRadius: '0 0 12px 12px'
                }}
                onMouseEnter={(e) => e.target.style.background = '#fef2f2'}
                onMouseLeave={(e) => e.target.style.background = 'none'}
              >
                <Trash2 size={16} />
                Delete Category
              </button>
            </div>
          )}
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px'
        }}>
          <span style={{ 
            fontSize: '0.9rem', 
            color: '#4a5568', 
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Budget Progress
          </span>
          <div style={{
            padding: '4px 12px',
            borderRadius: '20px',
            background: isOverBudget 
              ? 'linear-gradient(135deg, #ff6b6b, #ee5a52)' 
              : 'linear-gradient(135deg, #4caf50, #45a049)',
            color: 'white',
            fontSize: '0.8rem',
            fontWeight: '700'
          }}>
            {progressPercentage.toFixed(1)}%
          </div>
        </div>
        
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{
              width: `${Math.min(progressPercentage, 100)}%`,
              background: getProgressColor()
            }}
          />
        </div>
      </div>

      <div className="grid grid-3" style={{ gap: '1rem', marginBottom: '1.5rem' }}>
        <div className="stat-card">
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
          }}>
            <Banknote size={20} color="white" />
          </div>
          <div style={{ fontSize: '0.75rem', color: '#718096', fontWeight: '600', marginBottom: '4px' }}>
            ALLOCATED
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#2d3748' }}>
            ₹{category.allocatedAmount.toLocaleString()}
          </div>
        </div>

        <div className="stat-card">
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ffa726, #ff9800)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            boxShadow: '0 4px 15px rgba(255, 167, 38, 0.3)'
          }}>
            <TrendingUp size={20} color="white" />
          </div>
          <div style={{ fontSize: '0.75rem', color: '#718096', fontWeight: '600', marginBottom: '4px' }}>
            SPENT
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#2d3748' }}>
            ₹{category.spentAmount.toLocaleString()}
          </div>
        </div>

        <div className="stat-card">
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: isOverBudget 
              ? 'linear-gradient(135deg, #ff6b6b, #ee5a52)' 
              : 'linear-gradient(135deg, #4caf50, #45a049)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            boxShadow: `0 4px 15px ${isOverBudget ? 'rgba(255, 107, 107, 0.3)' : 'rgba(76, 175, 80, 0.3)'}`
          }}>
            <TrendingDown size={20} color="white" />
          </div>
          <div style={{ fontSize: '0.75rem', color: '#718096', fontWeight: '600', marginBottom: '4px' }}>
            REMAINING
          </div>
          <div style={{
            fontSize: '1.2rem',
            fontWeight: '700',
            color: isOverBudget ? '#e53e3e' : '#38a169'
          }}>
            ₹{category.remainingAmount.toLocaleString()}
          </div>
        </div>
      </div>

      {showDropdown && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 5
          }}
          onClick={() => setShowDropdown(false)}
        />
      )}
      
      {isEditing && (
        <div style={{
          padding: '1.5rem',
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(255, 255, 255, 0.8))',
          borderRadius: '20px',
          marginTop: '1rem',
          border: '1px solid rgba(102, 126, 234, 0.2)',
          backdropFilter: 'blur(10px)'
        }}>
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">Update Spent Amount</label>
            <input
              type="number"
              className="form-input"
              value={spentAmount}
              onChange={(e) => setSpentAmount(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={handleUpdateSpent} className="btn btn-primary">
              Update Amount
            </button>
            <button onClick={() => setIsEditing(false)} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryCard;