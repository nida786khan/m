import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/use-auth";
import { Bot, User } from "lucide-react";

interface ChatAvatarProps {
  role: "user" | "assistant" | "system";
}

export function ChatAvatar({ role }: ChatAvatarProps) {
  const { user } = useAuth();

  if (role === "user") {
    const getInitials = (name?: string | null) => {
        if (!name) return 'U';
        const names = name.split(' ');
        if (names.length > 1 && names[0] && names[1]) {
            return `${names[0][0]}${names[1][0]}`.toUpperCase();
        }
        return name.substring(0, 2).toUpperCase();
    }

    return (
      <Avatar className="h-9 w-9 border">
        <AvatarImage src={user?.photoURL ?? ""} />
        <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
      </Avatar>
    );
  }

  return (
    <Avatar className="h-9 w-9">
      <AvatarFallback className="bg-primary/10 text-primary">
        <Bot className="h-5 w-5" />
      </AvatarFallback>
    </Avatar>
  );
}
