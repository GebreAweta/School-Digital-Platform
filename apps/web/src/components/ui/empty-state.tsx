import React from "react";
import Link from "next/link";
import { LucideIcon, FolderSearch, Plus } from "lucide-react";

interface EmptyStateProps {
  icon?: LucideIcon;
  titleEn: string;
  titleAm?: string;
  descriptionEn: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon: Icon = FolderSearch,
  titleEn,
  titleAm,
  descriptionEn,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center max-w-md mx-auto my-6 space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center mx-auto shadow-sm">
        <Icon className="w-7 h-7" />
      </div>

      <div className="space-y-1">
        <h3 className="text-base font-extrabold text-slate-900">{titleEn}</h3>
        {titleAm && <p className="text-xs text-slate-500 font-medium">{titleAm}</p>}
        <p className="text-xs text-slate-500 leading-relaxed pt-1">{descriptionEn}</p>
      </div>

      {(actionLabel && (actionHref || onAction)) && (
        <div className="pt-2">
          {actionHref ? (
            <Link
              href={actionHref}
              className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              {actionLabel}
            </Link>
          ) : (
            <button
              onClick={onAction}
              className="px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#0037B0] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              {actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
