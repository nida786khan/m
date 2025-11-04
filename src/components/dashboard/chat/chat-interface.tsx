"use client";

import { useEffect, useState, useRef } from "react";
import { useFormState } from "react-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChatMessages } from "./chat-messages";
import { ChatInput } from "./chat-input";
import { type Message, type Transaction } from "@/lib/types";
import { handlePaymentCommand, type ActionState } from "@/lib/actions";

const initialState: ActionState = {
  status: "idle",
  message: null,
};

interface ChatInterfaceProps {
    onNewTransaction: (transaction: Transaction) => void;
}

export function ChatInterface({ onNewTransaction }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "assistant",
      content: "Hello! How can I help you with your payments today? You can say things like 'Send 10 USDC to Alice on Arc Testnet for coffee.'",
      timestamp: new Date(),
    },
  ]);

  const [formState, formAction] = useFormState(handlePaymentCommand, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    if (formState.status === "success" && formState.message) {
      setMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          role: "assistant",
          content: formState.message,
          timestamp: new Date(),
        },
      ]);
      if(formState.transaction) {
          onNewTransaction(formState.transaction);
      }
    } else if (formState.status === "error" && formState.message) {
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          role: "system",
          content: formState.message,
          timestamp: new Date(),
        },
      ]);
    }
  }, [formState, onNewTransaction]);

  const handleSendMessage = (command: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        role: "user",
        content: command,
        timestamp: new Date(),
      },
      {
        id: `asst-thinking-${Date.now()}`,
        role: 'assistant',
        content: 'Thinking...',
        timestamp: new Date(),
      }
    ]);

    const formData = new FormData();
    formData.append("command", command);
    formAction(formData);

    // Remove "Thinking..." message after action completes
    setMessages(prev => prev.filter(m => m.content !== 'Thinking...'));
  };

  return (
    <Card className="shadow-lg h-[70vh] flex flex-col">
      <CardHeader>
        <CardTitle>AI Payment Assistant</CardTitle>
        <CardDescription>Use natural language to send USDC.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow overflow-hidden flex flex-col p-0">
        <ChatMessages messages={messages} />
      </CardContent>
      <div className="p-4 border-t">
        <ChatInput 
          onSendMessage={handleSendMessage} 
          formRef={formRef}
        />
      </div>
    </Card>
  );
}
