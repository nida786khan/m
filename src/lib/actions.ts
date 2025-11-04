
"use server";

import { parsePaymentIntent } from "@/ai/flows/parse-payment-intent";
import { summarizeTransactions } from "@/ai/flows/summarize-transactions";
import type { Transaction } from "./types";
import { z } from "zod";

const paymentCommandSchema = z.string().min(1, "Command cannot be empty.");

export type ActionState = {
  status: "idle" | "success" | "error";
  message: string | null;
  transaction?: Transaction;
};

export async function handlePaymentCommand(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const command = formData.get("command");

  const validation = paymentCommandSchema.safeParse(command);
  if (!validation.success) {
    return { status: "error", message: "Invalid command.", transaction: undefined };
  }
  
  try {
    // 1. Parse intent using Genkit AI flow
    const parsedIntent = await parsePaymentIntent({ command: validation.data });
    
    // 2. Mock payment execution
    // In a real app, this would call Circle/Arc APIs
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
    const shouldFail = Math.random() < 0.1; // 10% chance of failure

    if (shouldFail) {
      throw new Error("Payment provider failed to process the transaction.");
    }
    
    // 3. Create transaction log
    const newTransaction: Transaction = {
      id: `txn_${Date.now()}_${Math.random()}`,
      status: 'completed',
      timestamp: new Date().toISOString(),
      ...parsedIntent,
    };
    
    return {
      status: "success",
      message: `Successfully sent ${newTransaction.amount} ${newTransaction.currency} to ${newTransaction.receiver}.`,
      transaction: newTransaction,
    };

  } catch (error: any) {
    console.error("Payment failed:", error);
    const message = error.message.includes('JSON') ? "Sorry, I couldn't understand that command. Please try again." : error.message;
    return {
      status: "error",
      message: message || "Failed to process payment command.",
      transaction: undefined,
    };
  }
}


export type SummaryState = {
    status: "idle" | "success" | "error";
    summary: string | null;
}

export async function getTransactionSummary(transactions: Transaction[]): Promise<SummaryState> {
    if (transactions.length === 0) {
        return { status: "error", summary: "No transactions to summarize." };
    }

    try {
        const result = await summarizeTransactions({ transactions });
        return { status: "success", summary: result.summary };
    } catch (error: any) {
        console.error("Summary failed:", error);
        return { status: "error", summary: "Failed to generate summary." };
    }
}
