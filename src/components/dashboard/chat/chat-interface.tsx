
"use client";

import { useEffect, useState, useRef } from "react";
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
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    if (state.status !== 'idle') {
        const newMessages: Message[] = [...messages];
        // Remove "Thinking..." message
        const thinkingIndex = newMessages.findIndex(m => m.content === 'Thinking...');
        if (thinkingIndex !== -1) {
            newMessages.splice(thinkingIndex, 1);
        }

        if (state.status === "success" && state.transaction) {
            onNewTransaction(state.transaction);
            newMessages.push({
                id: `asst-${Date.now()}`,
                role: "assistant",
                content: state.message!,
                timestamp: new Date(),
            });
        } else if (state.status === "error") {
            newMessages.push({
                id: `sys-${Date.now()}`,
                role: "system",
                content: state.message!,
                timestamp: new Date(),
            });
        }
        setMessages(newMessages);
        setState(initialState); // Reset state
        setIsPending(false);
    }
  }, [state, onNewTransaction, messages]);


  const handleSendMessage = async (command: string) => {
    setIsPending(true);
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

    const formData = new FormData();
    formData.append("command", command);
    const formState = await handlePaymentCommand(initialState, formData);
    setState(formState);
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
