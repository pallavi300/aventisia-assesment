import { FiBell, FiChevronDown, FiMenu, FiSearch } from 'react-icons/fi'

export default function TopBar({ onOpenSidebar }) {
  return (
    <header className="flex h-[50px] items-center justify-between bg-secondary px-4 text-white">
      <div className="flex items-center gap-4">
        <button
          className="inline-flex items-center justify-center md:hidden"
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
          type="button"
        >
          <FiMenu className="text-[18px]" />
        </button>
        <div className="text-[19px] font-semibold tracking-tight">Workspace</div>
        <button className="flex items-center gap-1 rounded bg-white/10 px-2 py-1 text-[11px]">
          Workspace 1
          <FiChevronDown className="text-[10px]" />
        </button>
      </div>

      <div className="relative hidden w-full max-w-[360px] px-4 sm:block">
        <FiSearch className="pointer-events-none absolute left-7 top-1/2 -translate-y-1/2 text-[12px] text-white/70" />
        <input
          placeholder="Search..."
          className="h-[26px] w-full rounded border border-[#5f5ab1] bg-[#4a4596] pl-8 pr-3 text-[11px] text-[#dfddff] placeholder:text-[#c2bff2] focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <button className="text-[13px] text-white/85">
          <FiBell />
        </button>
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-[10px] font-semibold">
          GK
        </div>
      </div>
    </header>
  )
}
