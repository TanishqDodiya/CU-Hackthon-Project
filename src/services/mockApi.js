// Mock API service to simulate backend responses
class MockApiService {
  constructor() {
    this.baseAgentData = {
      codStatus: 'Limited',
      dailyLimit: 1000,
      currentExposure: 2500,
      pendingCollections: 800,
      reason: 'Deposit delay detected',
      lastDepositTime: '11:30 PM, 28 Jan 2026' // Fixed: Absolute timestamp
    };

    this.baseWarehouseData = {
      summary: {
        pendingCash: 45000,
        activeCodAgents: 8,
      },
      agents: [
        {
          id: 'AG001',
          name: 'Rajesh Kumar',
          codStatus: 'Allowed',
          exposureAmount: 15000,
          amountDeposited: 12000,
          lastDeposit: '11:30 PM, 28 Jan 2026', // Fixed: Absolute timestamp
          dailyLimit: 5000
        },
        {
          id: 'AG002', 
          name: 'Priya Sharma',
          codStatus: 'Limited',
          exposureAmount: 8000,
          amountDeposited: 6000,
          lastDeposit: '06:15 AM, 28 Jan 2026', // Fixed: Absolute timestamp
          dailyLimit: 2000
        },
        {
          id: 'AG003',
          name: 'Amit Singh',
          codStatus: 'High Risk', // Fixed: No longer "Blocked"
          exposureAmount: 12000,
          amountDeposited: 0,
          lastDeposit: '02:45 PM, 26 Jan 2026', // Fixed: Absolute timestamp
          dailyLimit: 500 // Reduced but not zero
        },
        {
          id: 'AG004',
          name: 'Sunita Devi',
          codStatus: 'Allowed',
          exposureAmount: 10000,
          amountDeposited: 9500,
          lastDeposit: '10:20 AM, 29 Jan 2026', // Fixed: Absolute timestamp
          dailyLimit: 4000
        }
      ],
      recentDeposits: [
        { agentName: 'Rajesh Kumar', amount: 3000, time: '11:30 PM, 28 Jan 2026' },
        { agentName: 'Sunita Devi', amount: 2500, time: '10:20 AM, 29 Jan 2026' },
        { agentName: 'Priya Sharma', amount: 1500, time: '06:15 AM, 28 Jan 2026' },
        { agentName: 'Vikram Patel', amount: 2000, time: '03:45 PM, 28 Jan 2026' }
      ],
      enforcement: {
        allowedAgents: 2,
        limitedAgents: 1,
        highRiskAgents: 1 // Updated: No "blocked" agents
      }
    };

    this.baseCompanyData = {
      summary: {
        totalExposure: 245000,
        highRiskAgents: 3, // Updated count
        totalPendingCash: 45000,
        restrictedAreas: 2
      },
      agents: [
        {
          id: 'AG001',
          name: 'Rajesh Kumar',
          riskScore: 25,
          riskTrend: 'Stable',
          codStatus: 'Allowed', // 0-50: Allowed
          exposureAmount: 15000,
          decisionReason: 'Consistent delivery performance',
          exposureBefore: 15000,
          exposureAfter: 15000
        },
        {
          id: 'AG002', 
          name: 'Priya Sharma',
          riskScore: 58,
          riskTrend: 'Increasing',
          codStatus: 'Limited', // 51-70: Limited
          exposureAmount: 8000,
          decisionReason: 'Recent deposit delays observed',
          exposureBefore: 8000,
          exposureAfter: 6000
        },
        {
          id: 'AG003',
          name: 'Amit Singh',
          riskScore: 78,
          riskTrend: 'Increasing',
          codStatus: 'High Risk', // 71-85: High Risk (NOT Disabled)
          exposureAmount: 12000,
          decisionReason: 'Multiple failed deposits - exposure controlled',
          exposureBefore: 12000,
          exposureAfter: 8000 // Reduced but not zero
        },
        {
          id: 'AG004',
          name: 'Sunita Devi',
          riskScore: 32,
          riskTrend: 'Decreasing',
          codStatus: 'Allowed', // 0-50: Allowed
          exposureAmount: 10000,
          decisionReason: 'Improving deposit consistency',
          exposureBefore: 10000,
          exposureAfter: 10000
        },
        {
          id: 'AG005',
          name: 'Vikram Patel',
          riskScore: 90,
          riskTrend: 'Stable',
          codStatus: 'High Risk (Critical)', // 86-100: High Risk (Critical)
          exposureAmount: 5000, // Heavily reduced but not zero
          decisionReason: 'Critical risk level - maximum exposure control',
          exposureBefore: 15000,
          exposureAfter: 5000
        }
      ],
      areas: [
        {
          pincode: '110001',
          name: 'Connaught Place',
          riskLevel: 'Low',
          codPolicy: 'Standard COD'
        },
        {
          pincode: '110025',
          name: 'Karol Bagh',
          riskLevel: 'Medium',
          codPolicy: 'Limited COD'
        },
        {
          pincode: '110032',
          name: 'Lajpat Nagar',
          riskLevel: 'High',
          codPolicy: 'COD Restricted'
        },
        {
          pincode: '110048',
          name: 'Saket',
          riskLevel: 'Low',
          codPolicy: 'Standard COD'
        },
        {
          pincode: '110065',
          name: 'Rohini',
          riskLevel: 'Medium',
          codPolicy: 'Limited COD'
        }
      ]
    };
  }

  // Simulate API delay
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async getAgentData() {
    await this.delay(500);
    return { ...this.baseAgentData };
  }

  async getWarehouseData() {
    await this.delay(800);
    return JSON.parse(JSON.stringify(this.baseWarehouseData));
  }

  async getCompanyData() {
    await this.delay(800);
    return JSON.parse(JSON.stringify(this.baseCompanyData));
  }

  async simulateLateDeposit() {
    await this.delay(1500);
    
    // Create updated data simulating the impact of late deposits
    const updatedData = JSON.parse(JSON.stringify(this.baseCompanyData));
    
    // Update summary
    updatedData.summary.totalExposure = 198000; // Reduced due to restrictions
    updatedData.summary.highRiskAgents = 4; // One more agent became high risk
    updatedData.summary.restrictedAreas = 3; // One more area restricted
    
    // Update specific agents with new COD status rules
    updatedData.agents[0].riskScore = 55; // Rajesh Kumar - increased risk
    updatedData.agents[0].riskTrend = 'Increasing';
    updatedData.agents[0].codStatus = 'Limited'; // 51-70: Limited
    updatedData.agents[0].exposureAmount = 7500;
    updatedData.agents[0].decisionReason = 'Late deposit detected in simulation';
    updatedData.agents[0].exposureAfter = 7500;
    
    updatedData.agents[1].riskScore = 68; // Priya Sharma - further increased
    updatedData.agents[1].codStatus = 'Limited'; // Still Limited (51-70)
    updatedData.agents[1].exposureAmount = 3000;
    updatedData.agents[1].decisionReason = 'Multiple deposit delays in simulation';
    updatedData.agents[1].exposureAfter = 3000;
    
    updatedData.agents[2].riskScore = 85; // Amit Singh - high risk
    updatedData.agents[2].codStatus = 'High Risk'; // 71-85: High Risk (NOT Disabled)
    updatedData.agents[2].exposureAmount = 6000; // Reduced but not zero
    updatedData.agents[2].decisionReason = 'Risk threshold reached - exposure controlled';
    updatedData.agents[2].exposureAfter = 6000;
    
    updatedData.agents[3].riskScore = 48; // Sunita Devi - increased risk
    updatedData.agents[3].riskTrend = 'Increasing';
    updatedData.agents[3].codStatus = 'Allowed'; // Still Allowed (0-50)
    updatedData.agents[3].exposureAmount = 8000;
    updatedData.agents[3].decisionReason = 'Risk increase due to area conditions';
    updatedData.agents[3].exposureAfter = 8000;
    
    updatedData.agents[4].riskScore = 95; // Vikram Patel - critical risk
    updatedData.agents[4].riskTrend = 'Increasing';
    updatedData.agents[4].codStatus = 'High Risk (Critical)'; // 86-100: High Risk (Critical)
    updatedData.agents[4].exposureAmount = 2000; // Heavily reduced but not zero
    updatedData.agents[4].decisionReason = 'Critical risk level - maximum control applied';
    updatedData.agents[4].exposureAfter = 2000;
    
    // Update area risk
    updatedData.areas[0].riskLevel = 'Medium'; // Connaught Place
    updatedData.areas[0].codPolicy = 'Limited COD';
    
    updatedData.areas[3].riskLevel = 'Medium'; // Saket
    updatedData.areas[3].codPolicy = 'Limited COD';
    
    return updatedData;
  }

  async simulateAreaRisk() {
    await this.delay(1500);
    
    // Create updated data simulating increased area risk
    const updatedData = JSON.parse(JSON.stringify(this.baseCompanyData));
    
    // Update summary
    updatedData.summary.restrictedAreas = 4; // More areas restricted
    updatedData.summary.totalExposure = 220000; // Slightly reduced
    updatedData.summary.highRiskAgents = 4; // More high risk agents
    
    // Update area risks
    updatedData.areas[0].riskLevel = 'High'; // Connaught Place
    updatedData.areas[0].codPolicy = 'COD Restricted';
    
    updatedData.areas[3].riskLevel = 'High'; // Saket
    updatedData.areas[3].codPolicy = 'COD Restricted';
    
    updatedData.areas[4].riskLevel = 'High'; // Rohini
    updatedData.areas[4].codPolicy = 'COD Restricted';
    
    // Update agents in affected areas with new COD status rules
    updatedData.agents[0].riskScore = 72;
    updatedData.agents[0].riskTrend = 'Increasing';
    updatedData.agents[0].codStatus = 'High Risk'; // 71-85: High Risk
    updatedData.agents[0].exposureAmount = 8000;
    updatedData.agents[0].decisionReason = 'Area risk increase - exposure controlled';
    
    updatedData.agents[1].riskScore = 75;
    updatedData.agents[1].riskTrend = 'Increasing';
    updatedData.agents[1].codStatus = 'High Risk'; // 71-85: High Risk
    updatedData.agents[1].exposureAmount = 4000;
    updatedData.agents[1].decisionReason = 'High area risk - reduced exposure';
    
    updatedData.agents[3].riskScore = 88;
    updatedData.agents[3].riskTrend = 'Increasing';
    updatedData.agents[3].codStatus = 'High Risk (Critical)'; // 86-100: High Risk (Critical)
    updatedData.agents[3].exposureAmount = 3000;
    updatedData.agents[3].decisionReason = 'Critical area risk - maximum control';
    
    return updatedData;
  }
}

export const mockApiService = new MockApiService();