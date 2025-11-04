export type Transaction = {
  id: string;
  amount: number;
  currency: string;
  receiver: string;
  chain: string;
  memo?: string;
  timestamp: string;
  status: 'pending' | 'completed' | 'failed';
};

export type Message = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: React.ReactNode;
  timestamp: Date;
};

export type ParsedIntent = {
  action: string;
  amount: number;
  currency: string;
  receiver: string;
  chain: string;
  memo?: string;
};
