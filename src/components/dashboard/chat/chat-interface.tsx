
"use client";

import { useEffect, useState, useRef, useTransition } from "react";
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
  const [state, setState] = useState<ActionState>(initialState);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    if (state.status === "success" && state.transaction) {
      onNewTransaction(state.transaction);
      // Add the success message to the chat
      setMessages(prev => [
        ...prev.filter(m => m.content !== 'Thinking...'),
        {
          id: `asst-${Date.now()}`,
          role: "assistant",
          content: state.message!,
          timestamp: new Date(),
        },
      ]);
    } else if (state.status === "error") {
      // Add the error message to the chat
      setMessages(prev => [
        ...prev.filter(m => m.content !== 'Thinking...'),
        {
          id: `sys-${Date.now()}`,
          role: "system",
          content: state.message!,
          timestamp: new Date(),
        },
      ]);
    }
  }, [state, onNewTransaction]);

  const handleSendMessage = (command: string) => {
    const newMessages: Message[] = [
        ...messages,
        {
            id: `user-${Date.now()}`,
            role: 'user',
            content: command,
            timestamp: new Date(),
        },
        {
            id: `asst-thinking-${Date.now()}`,
            role: 'assistant',
            content: 'Thinking...',
            timestamp: new Date(),
        },
    ];
    setMessages(newMessages);

    startTransition(async () => {
        const formData = new FormData();
        formData.append("command", command);
        const formState = await handlePaymentCommand(initialState, formData);
        setState(formState);
    });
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
