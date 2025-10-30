import React from 'react';
import { LogOut, User, Wallet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav style={{
      background: 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(15px)',
      padding: '1rem 0',
      borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          fontSize: '1.8rem',
          fontWeight: '800'
        }}>
          <Wallet size={32} />
          <span style={{
            background: 'linear-gradient(135deg, #4a90e2, #357abd)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            FinanceHub
          </span>
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            color: '#2d3748',
            background: 'rgba(255, 255, 255, 0.8)',
            padding: '12px 20px',
            borderRadius: '20px',
            border: '1px solid rgba(0, 0, 0, 0.1)'
          }}>
            <User size={20} />
            <span>{user?.name}</span>
          </div>
          
          <button
            onClick={handleLogout}
            className="btn btn-secondary"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: '#4a5568'
            }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;