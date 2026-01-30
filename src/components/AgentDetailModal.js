import React from 'react';

const AgentDetailModal = ({ agent, onClose }) => {
  if (!agent) return null;

  // Helper function to safely format numbers
  const formatCurrency = (value) => {
    if (value === null || value === undefined || isNaN(value)) return '0';
    return Number(value).toLocaleString();
  };

  // Helper function to safely get numeric value
  const getNumericValue = (value) => {
    if (value === null || value === undefined || isNaN(value)) return 0;
    return Number(value);
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ color: '#2c3e50' }}>Agent Details - {agent.name}</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Agent ID</span>
          <span className="detail-value">{agent.id}</span>
        </div>
        
        {agent.riskScore !== undefined && (
          <div className="detail-row">
            <span className="detail-label">Risk Score</span>
            <span className="detail-value">{agent.riskScore}/100</span>
          </div>
        )}
        
        {agent.riskTrend && (
          <div className="detail-row">
            <span className="detail-label">Risk Trend</span>
            <span className={`detail-value trend ${
              agent.riskTrend === 'Increasing' ? 'trend-increasing' :
              agent.riskTrend === 'Decreasing' ? 'trend-decreasing' : 'trend-stable'
            }`}>
              {agent.riskTrend}
            </span>
          </div>
        )}
        
        <div className="detail-row">
          <span className="detail-label">COD Status</span>
          <span className="detail-value">{agent.codStatus || 'Unknown'}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Current Exposure</span>
          <span className="detail-value">₹{formatCurrency(agent.exposureAmount)}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Amount Deposited</span>
          <span className="detail-value">₹{formatCurrency(agent.amountDeposited)}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Last Deposit</span>
          <span className="detail-value">{agent.lastDeposit || 'No recent deposit'}</span>
        </div>
        
        <div className="detail-row">
          <span className="detail-label">Daily COD Limit</span>
          <span className="detail-value">₹{formatCurrency(agent.dailyLimit)}</span>
        </div>

        {agent.decisionReason && (
          <div className="detail-row">
            <span className="detail-label">Decision Reason</span>
            <span className="detail-value">{agent.decisionReason}</span>
          </div>
        )}

        {(agent.exposureBefore !== undefined && agent.exposureAfter !== undefined) && (
          <>
            <div className="detail-row">
              <span className="detail-label">Exposure Before Decision</span>
              <span className="detail-value">₹{formatCurrency(agent.exposureBefore)}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Exposure After Decision</span>
              <span className="detail-value">₹{formatCurrency(agent.exposureAfter)}</span>
            </div>
            
            <div className="detail-row">
              <span className="detail-label">Risk Reduction</span>
              <span className="detail-value" style={{ 
                color: getNumericValue(agent.exposureBefore) > getNumericValue(agent.exposureAfter) ? '#27ae60' : '#e74c3c' 
              }}>
                ₹{formatCurrency(getNumericValue(agent.exposureBefore) - getNumericValue(agent.exposureAfter))}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AgentDetailModal;