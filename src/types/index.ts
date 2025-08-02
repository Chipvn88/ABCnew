export interface TokenPhase {
  phase: number;
  price: number;
  isCompleted: boolean;
  isCurrent: boolean;
  tokensAllocated: number;
  tokensSold: number;
}

export interface WalletConnection {
  address: string | null;
  isConnected: boolean;
  balance: {
    bnb: number;
    usdt: number;
  };
}

export interface PurchaseData {
  amount: number;
  paymentMethod: 'USDT' | 'BNB';
  referralCode?: string;
}

export interface TokenSaleStats {
  totalSupply: number;
  privateSupply: number;
  airdropTokens: number;
  currentPhase: number;
  totalRaised: number;
  daysRemaining: number;
}