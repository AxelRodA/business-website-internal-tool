import { Menu } from 'lucide-react';
import { navItems } from '../data';

export function PublicNav({ onAdminClick }: { onAdminClick: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink/95 text-white backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md bg-copper font-black">N</span>
          <span className="leading-tight">
            <span className="block text-sm font-bold">Northstar</span>
            <span className="block text-xs text-slate-300">Operations Group</span>
          </span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-slate-200 hover:text-white">
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onAdminClick}
            className="rounded-md bg-white px-4 py-2 text-sm font-bold text-ink transition hover:bg-mist"
          >
            Admin
          </button>
        </div>
        <button
          type="button"
          onClick={onAdminClick}
          className="grid h-10 w-10 place-items-center rounded-md bg-white/10 text-white md:hidden"
          aria-label="Open admin dashboard"
          title="Open admin dashboard"
        >
          <Menu size={20} />
        </button>
      </nav>
    </header>
  );
}
