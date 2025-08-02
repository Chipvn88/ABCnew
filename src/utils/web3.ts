import { TokenPhase, WalletConnection } from '../types';

// Mock wallet connection for demonstration
export const connectWallet = async (walletType: 'metamask' | 'okx'): Promise<WalletConnection> => {
  // Simulate wallet connection delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Mock wallet data
  return {
    address: '0x1234567890123456789012345678901234567890',
    isConnected: true,
    balance: {
      bnb: 2.5,
      usdt: 1500.0
    }
  };
};

export const disconnectWallet = (): WalletConnection => {
  return {
    address: null,
    isConnected: false,
    balance: {
      bnb: 0,
      usdt: 0
    }
  };
};

export const getTokenPhases = (): TokenPhase[] => {
  return [
    {
      phase: 1,
      price: 0.10,
      isCompleted: true,
      isCurrent: false,
      tokensAllocated: 666667,
      tokensSold: 666667
    },
    {
      phase: 2,
      price: 0.20,
      isCompleted: false,
      isCurrent: true,
      tokensAllocated: 666667,
      tokensSold: 420000
    },
    {
      phase: 3,
      price: 0.40,
      isCompleted: false,
      isCurrent: false,
      tokensAllocated: 666667,
      tokensSold: 0
    },
    {
      phase: 4,
      price: 0.60,
      isCompleted: false,
      isCurrent: false,
      tokensAllocated: 666667,
      tokensSold: 0
    },
    {
      phase: 5,
      price: 0.80,
      isCompleted: false,
      isCurrent: false,
      tokensAllocated: 666667,
      tokensSold: 0
    },
    {
      phase: 6,
      price: 1.00,
      isCompleted: false,
      isCurrent: false,
      tokensAllocated: 666667,
      tokensSold: 0
    }
  ];
};

export const processPurchase = async (purchaseData: any): Promise<{ success: boolean; txHash?: string; error?: string }> => {
  // Simulate transaction processing
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock success response
  return {
    success: true,
    txHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890'
  };
};