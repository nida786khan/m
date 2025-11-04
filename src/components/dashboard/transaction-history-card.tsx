"use client";

import { useState } from 'react';
import { format, formatDistanceToNow } from 'date-fns';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import type { Transaction } from '@/lib/types';
import { Button } from '../ui/button';
import { Loader2, Sparkles } from 'lucide-react';
import { getTransactionSummary } from '@/lib/actions';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction } from '../ui/alert-dialog';
import { ScrollArea } from '../ui/scroll-area';

interface TransactionHistoryCardProps {
    transactions: Transaction[];
}

export function TransactionHistoryCard({ transactions }: TransactionHistoryCardProps) {
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [summary, setSummary] = useState<string | null>(null);
    const [showSummary, setShowSummary] = useState(false);

    const handleSummarize = async () => {
        setIsSummarizing(true);
        const result = await getTransactionSummary(transactions);
        if (result.status === 'success') {
            setSummary(result.summary);
            setShowSummary(true);
        } else {
            setSummary(result.summary || "Could not generate summary.");
            setShowSummary(true);
        }
        setIsSummarizing(false);
    };

    return (
        <>
            <Card className="shadow-sm">
                <CardHeader>
                    <CardTitle>Transaction History</CardTitle>
                    <CardDescription>Your recent USDC payments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[300px]">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Recipient</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.length > 0 ? (
                                    transactions.map(tx => (
                                        <TableRow key={tx.id}>
                                            <TableCell>
                                                <div className="font-medium">{tx.receiver}</div>
                                                <div className="text-xs text-muted-foreground">
                                                    {formatDistanceToNow(new Date(tx.timestamp), { addSuffix: true })}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="font-medium">${tx.amount.toFixed(2)}</div>
                                                <Badge variant="outline" className="text-xs">{tx.chain}</Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={2} className="text-center text-muted-foreground">
                                            No transactions yet.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </CardContent>
                {transactions.length > 0 && (
                    <CardFooter>
                         <Button
                            onClick={handleSummarize}
                            disabled={isSummarizing}
                            variant="outline"
                            size="sm"
                            className="w-full"
                        >
                            {isSummarizing ? (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Sparkles className="mr-2 h-4 w-4 text-amber-500" />
                            )}
                            Get AI Summary
                        </Button>
                    </CardFooter>
                )}
            </Card>

            <AlertDialog open={showSummary} onOpenChange={setShowSummary}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Transaction Summary</AlertDialogTitle>
                        <AlertDialogDescription>
                            {summary}
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogAction onClick={() => setShowSummary(false)}>Close</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
