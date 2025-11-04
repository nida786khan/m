"use client";
import { useState } from 'react';
import { WalletBalanceCard } from '@/components/dashboard/wallet-balance-card';
import { TransactionHistoryCard } from '@/components/dashboard/transaction-history-card';
import { ChatInterface } from '@/components/dashboard/chat/chat-interface';
import type { Transaction } from '@/lib/types';

export default function DashboardPage() {
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    const addTransaction = (newTransaction: Transaction) => {
        setTransactions(prev => {
            // Prevent adding duplicates
            if (prev.find(tx => tx.id === newTransaction.id)) {
                return prev;
            }
            return [newTransaction, ...prev];
        });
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
