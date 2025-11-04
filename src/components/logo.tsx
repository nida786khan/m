import { Wallet } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2 text-primary font-semibold text-lg">
      <div className="p-2 bg-primary/10 rounded-lg">
        <Wallet className="h-6 w-6 text-primary" />
      </div>
      <span className="font-headline">ArcPay Agent</span>
    </div>
  );
}
