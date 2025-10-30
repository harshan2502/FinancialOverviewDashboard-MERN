import React from 'react';
import { Trash2, Calendar, Tag, Banknote } from 'lucide-react';

const ExpenseCard = ({ expense, onDelete }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="card fade-in" style={{ 
      position: 'relative',
      padding: '1.5rem',
      minHeight: 'auto'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '1rem'
      }}>
        <div style={{ flex: 1 }}>
          <h3 style={{
            fontSize: '1rem',
            fontWeight: '600',
            color: '#333',
            margin: '0 0 6px 0',
            lineHeight: '1.2'
          }}>
            {expense.title}
          </h3>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: '#3498db',
            marginBottom: '6px'
          }}>
            <Tag size={12} />
            <span style={{ fontSize: '0.8rem', fontWeight: '500' }}>
              {expense.categoryId?.categoryName || 'Unknown Category'}
            </span>
          </div>
        </div>
        
        <button
          onClick={() => onDelete(expense._id)}
          className="btn btn-danger"
          style={{ padding: '6px', minWidth: 'auto' }}
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '0.8rem'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #e67e22 0%, #d35400 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Banknote size={16} color="white" />
          </div>
          <div>
            <div style={{
              fontSize: '1.2rem',
              fontWeight: '700',
              color: '#e67e22'
            }}>
              ₹{expense.amount.toLocaleString()}
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          color: '#666',
          fontSize: '0.9rem'
        }}>
          <Calendar size={12} />
          <span>{formatDate(expense.date)}</span>
        </div>
      </div>

      {expense.description && (
        <div style={{
          padding: '8px 12px',
          background: 'rgba(52, 152, 219, 0.1)',
          borderRadius: '6px',
          fontSize: '0.8rem',
          color: '#666',
          marginTop: '0.5rem'
        }}>
          {expense.description}
        </div>
      )}
    </div>
  );
};

export default ExpenseCard;