"use client";
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet2 } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

export function WalletBalanceCard() {
    const [balance, setBalance] = useState<number | null>(null);

    useEffect(() => {
        // In a real app, you would fetch this from the Arc Gateway API
        // Here we simulate a fetch with a random balance
        const timer = setTimeout(() => {
            const mockBalance = parseFloat((Math.random() * (2500 - 100) + 100).toFixed(2));
            setBalance(mockBalance);
        }, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">USDC Balance</CardTitle>
                <Wallet2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                {balance === null ? (
                     <Skeleton className="h-8 w-3/4" />
                ) : (
                    <div className="text-2xl font-bold">${balance.toLocaleString()}</div>
                )}
                <p className="text-xs text-muted-foreground pt-1">Unified across all supported chains</p>
            </CardContent>
        </Card>
    );
}
