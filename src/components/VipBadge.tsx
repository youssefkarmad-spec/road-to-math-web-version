import React from 'react';
import { Crown } from 'lucide-react';

export function VipBadge({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 text-[#2b1600] font-black shadow-xs border border-amber-200/80 ${
        compact ? 'px-1.5 py-0.5 text-[9px]' : 'px-2 py-0.5 text-[10px]'
      } ${className}`}
    >
      <Crown className={compact ? 'h-2.5 w-2.5' : 'h-3 w-3'} />
      <span>VIP</span>
    </span>
  );
}
