import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const AddCategoryForm = ({ onAdd, isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    categoryName: '',
    allocatedAmount: '',
    description: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.categoryName || !formData.allocatedAmount) {
      return;
    }

    await onAdd({
      ...formData,
      allocatedAmount: parseFloat(formData.allocatedAmount)
    });

    setFormData({
      categoryName: '',
      allocatedAmount: '',
      description: ''
    });
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="card" style={{
        width: '100%',
        maxWidth: '500px',
        position: 'relative'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#333',
            margin: 0
          }}>
            Add New Category
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={24} color="#666" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Category Name *</label>
            <input
              type="text"
              name="categoryName"
              className="form-input"
              value={formData.categoryName}
              onChange={handleChange}
              placeholder="e.g., Food, Rent, Entertainment"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Allocated Amount (₹) *</label>
            <input
              type="number"
              name="allocatedAmount"
              className="form-input"
              value={formData.allocatedAmount}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              className="form-input"
              value={formData.description}
              onChange={handleChange}
              placeholder="Optional description for this category"
              rows="3"
              style={{ resize: 'vertical' }}
            />
          </div>

          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'flex-end'
          }}>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!formData.categoryName || !formData.allocatedAmount}
            >
              <Plus size={18} />
              Add Category
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategoryForm;