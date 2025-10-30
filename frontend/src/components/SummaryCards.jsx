import React from 'react';
import { Banknote, TrendingUp, TrendingDown, Target } from 'lucide-react';

const SummaryCards = ({ summary }) => {
  if (!summary) return null;

  const { totals } = summary;
  const savingsRate = totals.totalAllocated > 0 
    ? ((totals.totalRemaining / totals.totalAllocated) * 100).toFixed(1)
    : 0;

  const summaryCards = [
    {
      title: 'Total Allocated',
      value: `₹${totals.totalAllocated.toLocaleString()}`,
      icon: Banknote,
      gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
      bgGradient: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.05))',
      shadowColor: 'rgba(102, 126, 234, 0.3)'
    },
    {
      title: 'Total Spent',
      value: `₹${totals.totalSpent.toLocaleString()}`,
      icon: TrendingUp,
      gradient: 'linear-gradient(135deg, #ffa726, #ff9800)',
      bgGradient: 'linear-gradient(135deg, rgba(255, 167, 38, 0.1), rgba(255, 152, 0, 0.05))',
      shadowColor: 'rgba(255, 167, 38, 0.3)'
    },
    {
      title: 'Remaining Balance',
      value: `₹${totals.totalRemaining.toLocaleString()}`,
      icon: TrendingDown,
      gradient: totals.totalRemaining >= 0 
        ? 'linear-gradient(135deg, #4caf50, #45a049)'
        : 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
      bgGradient: totals.totalRemaining >= 0
        ? 'linear-gradient(135deg, rgba(76, 175, 80, 0.1), rgba(69, 160, 73, 0.05))'
        : 'linear-gradient(135deg, rgba(255, 107, 107, 0.1), rgba(238, 90, 82, 0.05))',
      shadowColor: totals.totalRemaining >= 0 
        ? 'rgba(76, 175, 80, 0.3)'
        : 'rgba(255, 107, 107, 0.3)'
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate}%`,
      icon: Target,
      gradient: 'linear-gradient(135deg, #9c27b0, #673ab7)',
      bgGradient: 'linear-gradient(135deg, rgba(156, 39, 176, 0.1), rgba(103, 58, 183, 0.05))',
      shadowColor: 'rgba(156, 39, 176, 0.3)'
    }
  ];

  return (
    <div className="grid grid-2 mb-4">
      {summaryCards.map((card, index) => {
        const IconComponent = card.icon;
        return (
          <div key={index} className="card fade-in" style={{
            background: card.bgGradient,
            border: 'none',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute',
              top: '-50%',
              right: '-50%',
              width: '200%',
              height: '200%',
              background: `radial-gradient(circle, ${card.shadowColor} 0%, transparent 70%)`,
              opacity: 0.3,
              animation: 'pulse 4s ease-in-out infinite'
            }} />
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              position: 'relative',
              zIndex: 2
            }}>
              <div style={{ flex: 1 }}>
                <p style={{
                  fontSize: '0.9rem',
                  color: '#718096',
                  margin: '0 0 12px 0',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {card.title}
                </p>
                <p style={{
                  fontSize: '2.5rem',
                  fontWeight: '800',
                  margin: 0,
                  background: card.gradient,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: 1
                }}>
                  {card.value}
                </p>
              </div>
              
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: card.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 8px 32px ${card.shadowColor}`,
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  inset: '4px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <IconComponent size={32} color="white" />
                </div>
              </div>
            </div>
            
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: card.gradient,
              opacity: 0.6
            }} />
          </div>
        );
      })}
    </div>
  );
};

export default SummaryCards;