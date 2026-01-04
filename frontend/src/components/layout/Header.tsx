import { useAppStore } from '../../store';

export function Header() {
  const { sidebarCollapsed, setSidebarCollapsed } = useAppStore();

  return (
    <header className="h-16 bg-stc-dark border-b border-stc-secondary/50 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="btn-ghost p-2 rounded-lg"
          aria-label="Toggle sidebar"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-stc-primary to-stc-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">STC</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">Operations Hub</h1>
            <p className="text-xs text-gray-500">Stellar Tech Corporation</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div className="w-2 h-2 bg-stc-success rounded-full animate-pulse" />
          <span>Connected</span>
        </div>
      </div>
    </header>
  );
}
