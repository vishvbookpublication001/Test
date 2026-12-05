const APP_CONFIG = {
  minDeposit: 300,
  maxDeposit: 100000,
  minWithdraw: 180,
  defaultInviteCode: "DEMO123",
  quickAmounts: [300, 800, 1000, 2000, 2700, 5000],
  plans: {
    normal: [
      {
        id: "n1",
        title: "Celebration Offer Pack - 1 Days",
        badge: "Limit 0/10",
        price: 800,
        daily: 3693,
        total: 3693,
        days: "1 day"
      },
      {
        id: "n2",
        title: "Mini Celebration Offer Pack - 3 Days",
        badge: "Limit 0/10",
        price: 300,
        daily: 265,
        total: 795,
        days: "3 day"
      }
    ],
    vip: [
      {
        id: "v1",
        title: "True Celebration Offer Pack - 1 Days",
        badge: "Limit 0/10",
        price: 5000,
        daily: 22000,
        total: 22000,
        days: "1 day"
      }
    ]
  },
  recentDeposits: [
    {
      id: "ORD-20261204133651-CE3514",
      amount: 800,
      date: "12/4/2026",
      gateway: "Gateway Order",
      status: "PENDING"
    },
    {
      id: "ORD-20261126221306-C3C4F3",
      amount: 300,
      date: "11/26/2026",
      gateway: "Gateway Order",
      status: "PENDING"
    }
  ],
  incomeSummary: {
    activeBalance: 0,
    rechargeBalance: 0,
    totalIncome: 0,
    activePackages: 0,
    dailyReturn: 0,
    totalInvested: 0,
    dailyYield: 0,
    rechargeTotal: 0,
    rebatesTotal: 0
  },
  incomeLedger: [
    {
      id: 1,
      category: "recharge",
      title: "Gateway order #ORD-20261204...",
      amount: 800,
      positive: true,
      time: "4 Dec, 01:36 pm",
      status: "Credited"
    },
    {
      id: 2,
      category: "yields",
      title: "Daily Plan Yield #YD-20261204...",
      amount: 265,
      positive: true,
      time: "4 Dec, 09:00 am",
      status: "Credited"
    },
    {
      id: 3,
      category: "rebates",
      title: "Level 1 Team Rebate #RB-20261126...",
      amount: 300,
      positive: true,
      time: "26 Nov, 05:15 pm",
      status: "Credited"
    }
  ],
  profileData: {
    phoneMasked: "787***0798",
    vipBadge: "VIP0",
    availableBalance: 0,
    rechargeBalance: 0,
    totalIncome: 0,
    supportHandle: "@aditya_kumar_60"
  }
};

const PORTAL_STORAGE_KEY = "member_portal_demo_v1";

function getPortalState() {
  const baseState = {
    phone: APP_CONFIG.profileData.phoneMasked,
    vipBadge: APP_CONFIG.profileData.vipBadge,
    availableBalance: Number(APP_CONFIG.profileData.availableBalance) || 0,
    rechargeBalance: Number(APP_CONFIG.profileData.rechargeBalance) || 0,
    totalIncome: Number(APP_CONFIG.profileData.totalIncome) || 0,
    activePackages: Number(APP_CONFIG.incomeSummary.activePackages) || 0,
    dailyReturn: Number(APP_CONFIG.incomeSummary.dailyReturn) || 0,
    totalInvested: Number(APP_CONFIG.incomeSummary.totalInvested) || 0,
    isNewUser: false,
    telegramPromptShown: false,
    bankDetails: {
      method: "upi",
      realName: "",
      upiId: "",
      ifsc: "",
      accountNumber: ""
    },
    deposits: [...APP_CONFIG.recentDeposits]
  };

  try {
    const saved = JSON.parse(localStorage.getItem(PORTAL_STORAGE_KEY) || "null");
    if (!saved) return baseState;
    return {
      ...baseState,
      ...saved,
      bankDetails: { ...baseState.bankDetails, ...(saved.bankDetails || {}) },
      deposits: Array.isArray(saved.deposits) ? saved.deposits : baseState.deposits
    };
  } catch (_) {
    return baseState;
  }
}

function savePortalState(nextState) {
  localStorage.setItem(PORTAL_STORAGE_KEY, JSON.stringify(nextState));
}

function resetPortalState() {
  localStorage.removeItem(PORTAL_STORAGE_KEY);
  window.location.reload();
}
