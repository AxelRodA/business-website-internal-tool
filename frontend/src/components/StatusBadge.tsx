import { statusLabels, statusTone } from '../data';
import type { LeadStatus } from '../types';

export function StatusBadge({ status }: { status: LeadStatus }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ring-1 ${statusTone[status]}`}>
      {statusLabels[status]}
    </span>
  );
}
