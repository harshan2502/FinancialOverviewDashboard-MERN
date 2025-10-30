import React from 'react';

const ExpenseChart = ({ data, type = 'pie' }) => {
  if (!data || data.length === 0) return null;

  const total = data.reduce((sum, item) => sum + item.value, 0);

  if (type === 'pie') {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <div style={{
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: `conic-gradient(${data.map((item, index) => {
            const colors = ['#e74c3c', '#3498db', '#27ae60', '#f39c12', '#9b59b6', '#e67e22'];
            const percentage = (item.value / total) * 100;
            return `${colors[index % colors.length]} ${percentage}%`;
          }).join(', ')})`,
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column'
          }}>
            <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#333' }}>
              ₹{total.toLocaleString()}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#666' }}>Total</div>
          </div>
        </div>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          {data.map((item, index) => {
            const colors = ['#e74c3c', '#3498db', '#27ae60', '#f39c12', '#9b59b6', '#e67e22'];
            return (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: colors[index % colors.length]
                }} />
                <span style={{ fontSize: '0.9rem', color: '#333' }}>
                  {item.label}: ₹{item.value.toLocaleString()}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === 'bar') {
    const maxValue = Math.max(...data.map(item => item.value));
    
    return (
      <div style={{ width: '100%' }}>
        {data.map((item, index) => {
          const colors = ['#e74c3c', '#3498db', '#27ae60', '#f39c12', '#9b59b6', '#e67e22'];
          const percentage = (item.value / maxValue) * 100;
          
          return (
            <div key={index} style={{ marginBottom: '1rem' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '4px'
              }}>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#333' }}>
                  {item.label}
                </span>
                <span style={{ fontSize: '0.9rem', color: '#666' }}>
                  ₹{item.value.toLocaleString()}
                </span>
              </div>
              <div style={{
                width: '100%',
                height: '20px',
                background: 'rgba(0, 0, 0, 0.1)',
                borderRadius: '10px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${percentage}%`,
                  height: '100%',
                  background: colors[index % colors.length],
                  borderRadius: '10px',
                  transition: 'width 0.5s ease'
                }} />
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return null;
};

export default ExpenseChart;