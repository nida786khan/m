"use client";

import { useState, type RefObject } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, CornerDownLeft } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (command: string) => void;
  formRef: RefObject<HTMLFormElement>;
}

export function ChatInput({ onSendMessage, formRef }: ChatInputProps) {
  const [command, setCommand] = useState("");
  const { pending } = useFormStatus();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (command.trim() && !pending) {
      onSendMessage(command);
      setCommand("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e as any);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="relative">
      <Textarea
        name="command"
        placeholder="Send 5 USDC to Bob..."
        className="pr-16 resize-none"
        value={command}
        onChange={(e) => setCommand(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={pending}
        rows={1}
      />
      <Button
        type="submit"
        size="icon"
        className="absolute top-1/2 right-3 -translate-y-1/2"
        disabled={pending || !command.trim()}
      >
        <Send className="h-4 w-4" />
        <span className="sr-only">Send</span>
      </Button>
      <div className="absolute bottom-2 right-16 text-xs text-muted-foreground hidden md:flex items-center gap-1">
        <CornerDownLeft size={12}/> Shift+Enter for new line
      </div>
    </form>
  );
}
