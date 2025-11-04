"use client";
import { useState } from 'react';
import { WalletBalanceCard } from '@/components/dashboard/wallet-balance-card';
import { TransactionHistoryCard } from '@/components/dashboard/transaction-history-card';
import { ChatInterface } from '@/components/dashboard/chat/chat-interface';
import type { Transaction } from '@/lib/types';

export default function DashboardPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([
        {
            id: "txn_1",
            amount: 5,
            currency: "USDC",
            receiver: "Bob",
            chain: "Arc Testnet",
            memo: "For lunch",
            timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
            status: "completed"
        },
        {
            id: "txn_2",
            amount: 20,
            currency: "USDC",
            receiver: "Charlie",
            chain: "Arc Testnet",
            memo: "Movie tickets",
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
            status: "completed"
        },
        {
            id: "txn_3",
            amount: 2.5,
            currency: "USDC",
            receiver: "David",
            chain: "Ethereum Sepolia",
            memo: "Coffee",
            timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
            status: "completed"
        },
    ]);

    const addTransaction = (newTransaction: Transaction) => {
        setTransactions(prev => [newTransaction, ...prev]);
    };

    return (
        <div className="grid gap-6 md:gap-8 lg:grid-cols-3 xl:grid-cols-5">
            <div className="lg:col-span-1 xl:col-span-2 grid auto-rows-max gap-6 md:gap-8">
                <WalletBalanceCard />
                <TransactionHistoryCard transactions={transactions} />
            </div>
            <div className="lg:col-span-2 xl:col-span-3 lg:row-start-1">
                <ChatInterface onNewTransaction={addTransaction} />
            </div>
        </div>
    );
}
