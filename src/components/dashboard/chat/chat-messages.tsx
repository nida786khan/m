"use client";

import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { type Message } from "@/lib/types";
import { ChatAvatar } from "./chat-avatar";
import { cn } from "@/lib/utils";
import { useFormStatus } from "react-dom";

export function ChatMessages({ messages }: { messages: Message[] }) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { pending } = useFormStatus();

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages]);

  return (
    <ScrollArea className="h-full" ref={scrollAreaRef}>
      <div className="p-4 md:p-6 space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex items-start gap-4",
              message.role === "user" && "justify-end"
            )}
          >
            {message.role !== "user" && <ChatAvatar role={message.role} />}
            <div
              className={cn(
                "max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-lg shadow-sm",
                message.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : message.role === "system"
                  ? "bg-destructive/10 text-destructive-foreground border border-destructive/20"
                  : "bg-card border"
              )}
            >
              {message.content === "Thinking..." && pending ? (
                <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="h-2 w-2 bg-muted-foreground rounded-full animate-bounce"></div>
                </div>
              ) : (
                <p className="text-sm">{message.content}</p>
              )}
            </div>
            {message.role === "user" && <ChatAvatar role={message.role} />}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
