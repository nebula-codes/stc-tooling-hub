import { useState, useMemo } from 'react';
import { Card, LoadingSpinner } from '../components/common';
import { useNotificationHistory, useClearNotificationHistory, useNotificationStatistics } from '../hooks';
import { useAppStore } from '../store';

export function NotificationsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [showStats, setShowStats] = useState(false);
  const pageSize = 25;

  const { data, isLoading, refetch } = useNotificationHistory(page, pageSize, search || undefined);
  const { data: stats, isLoading: statsLoading } = useNotificationStatistics();
  const clearHistory = useClearNotificationHistory();
  const { addToast } = useAppStore();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearch('');
    setPage(1);
  };

  const handleClearHistory = async () => {
    if (!confirm('Are you sure you want to clear all notification history?')) {
      return;
    }

    try {
      await clearHistory.mutateAsync();
      addToast({ type: 'success', message: 'Notification history cleared' });
      setPage(1);
    } catch {
      addToast({ type: 'error', message: 'Failed to clear history' });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const notifications = data?.data || [];
  const meta = data?.meta;

  // Simple bar chart component
  const maxCount = useMemo(() => {
    if (!stats?.byDay) return 1;
    return Math.max(...stats.byDay.map(d => d.count), 1);
  }, [stats?.byDay]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          <p className="text-gray-400 mt-1">
            UEX notification history {meta && `(${meta.total} total)`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowStats(!showStats)}
            className={`btn-ghost text-sm ${showStats ? 'text-stc-primary' : ''}`}
          >
            {showStats ? 'Hide Stats' : 'Show Stats'}
          </button>
          <button
            onClick={() => refetch()}
            className="btn-ghost text-sm"
            disabled={isLoading}
          >
            Refresh
          </button>
          {notifications.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="btn-ghost text-sm text-stc-error hover:bg-stc-error/10"
              disabled={clearHistory.isPending}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Statistics Panel */}
      {showStats && (
        <Card className="p-4">
          {statsLoading ? (
            <div className="flex justify-center py-4">
              <LoadingSpinner size="md" />
            </div>
          ) : stats ? (
            <div className="space-y-4">
              {/* Overview Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                <div className="bg-stc-secondary/30 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-white">{stats.total}</p>
                  <p className="text-xs text-gray-400">Total</p>
                </div>
                <div className="bg-stc-secondary/30 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-stc-error">{stats.unread}</p>
                  <p className="text-xs text-gray-400">Unread</p>
                </div>
                <div className="bg-stc-secondary/30 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-green-400">{stats.read}</p>
                  <p className="text-xs text-gray-400">Read</p>
                </div>
                <div className="bg-stc-secondary/30 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-stc-primary">{stats.last24Hours}</p>
                  <p className="text-xs text-gray-400">24h</p>
                </div>
                <div className="bg-stc-secondary/30 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-stc-primary">{stats.last7Days}</p>
                  <p className="text-xs text-gray-400">7 days</p>
                </div>
                <div className="bg-stc-secondary/30 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-stc-primary">{stats.last30Days}</p>
                  <p className="text-xs text-gray-400">30 days</p>
                </div>
                <div className="bg-stc-secondary/30 rounded-lg p-3 text-center">
                  <p className="text-2xl font-bold text-white">{stats.topSenders.length}</p>
                  <p className="text-xs text-gray-400">Senders</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {/* Top Senders */}
                <div>
                  <h3 className="text-sm font-medium text-gray-300 mb-2">Top Senders</h3>
                  <div className="space-y-1">
                    {stats.topSenders.length > 0 ? (
                      stats.topSenders.map((sender, idx) => (
                        <div
                          key={sender.sender}
                          className="flex items-center justify-between bg-stc-secondary/20 rounded px-3 py-1.5"
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500 w-4">{idx + 1}.</span>
                            <span className="text-sm text-white">{sender.sender}</span>
                          </div>
                          <span className="text-sm text-stc-primary font-medium">{sender.count}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">No data</p>
                    )}
                  </div>
                </div>

                {/* Activity Chart (Last 7 Days) */}
                <div>
                  <h3 className="text-sm font-medium text-gray-300 mb-2">Last 7 Days Activity</h3>
                  <div className="flex items-end gap-1 h-24">
                    {stats.byDay.map((day) => (
                      <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full bg-stc-primary/80 rounded-t transition-all"
                          style={{
                            height: `${Math.max((day.count / maxCount) * 100, 4)}%`,
                            minHeight: day.count > 0 ? '8px' : '2px',
                          }}
                          title={`${day.date}: ${day.count} notifications`}
                        />
                        <span className="text-[10px] text-gray-500">
                          {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }).charAt(0)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text-sm text-center py-4">Failed to load statistics</p>
          )}
        </Card>
      )}

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search by sender or message..."
            className="w-full bg-stc-secondary/30 border border-stc-secondary/50 rounded-lg px-4 py-2 pl-10 text-white placeholder-gray-500 focus:outline-none focus:border-stc-primary/50"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <button type="submit" className="btn-primary px-4">
          Search
        </button>
        {search && (
          <button type="button" onClick={handleClearSearch} className="btn-ghost px-3">
            Clear
          </button>
        )}
      </form>

      {search && (
        <p className="text-sm text-gray-400">
          Showing results for: <span className="text-stc-primary">&quot;{search}&quot;</span>
        </p>
      )}

      <Card className="overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : notifications.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-stc-secondary/50 text-left">
                    <th className="px-4 py-3 text-gray-400 font-medium w-8"></th>
                    <th className="px-4 py-3 text-gray-400 font-medium">From</th>
                    <th className="px-4 py-3 text-gray-400 font-medium">Message</th>
                    <th className="px-4 py-3 text-gray-400 font-medium w-36">Date</th>
                    <th className="px-4 py-3 text-gray-400 font-medium w-20"></th>
                  </tr>
                </thead>
                <tbody>
                  {notifications.map((notification) => (
                    <tr
                      key={notification.id}
                      className="border-b border-stc-secondary/30 hover:bg-white/5"
                    >
                      <td className="px-4 py-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            notification.dateRead ? 'bg-gray-600' : 'bg-stc-error'
                          }`}
                          title={notification.dateRead ? 'Read' : 'Unread'}
                        />
                      </td>
                      <td className="px-4 py-2 text-stc-primary font-medium whitespace-nowrap">
                        {notification.sender}
                      </td>
                      <td className="px-4 py-2 text-gray-300 max-w-md truncate">
                        {notification.message}
                      </td>
                      <td className="px-4 py-2 text-gray-500 whitespace-nowrap text-xs">
                        {formatDate(notification.dateAdded)}
                      </td>
                      <td className="px-4 py-2">
                        {notification.redirectUrl && (
                          <a
                            href={notification.redirectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-stc-primary hover:underline text-xs"
                          >
                            View
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {meta && meta.totalPages > 1 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-stc-secondary/50">
                <p className="text-xs text-gray-500">
                  {(page - 1) * pageSize + 1}-{Math.min(page * pageSize, meta.total)} of {meta.total}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPage(1)}
                    disabled={page === 1}
                    className="px-2 py-1 text-xs text-gray-400 hover:text-white disabled:opacity-30"
                  >
                    First
                  </button>
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-2 py-1 text-xs text-gray-400 hover:text-white disabled:opacity-30"
                  >
                    Prev
                  </button>
                  <span className="px-3 py-1 text-xs text-gray-400">
                    {page} / {meta.totalPages}
                  </span>
                  <button
                    onClick={() => setPage(p => Math.min(meta.totalPages, p + 1))}
                    disabled={page === meta.totalPages}
                    className="px-2 py-1 text-xs text-gray-400 hover:text-white disabled:opacity-30"
                  >
                    Next
                  </button>
                  <button
                    onClick={() => setPage(meta.totalPages)}
                    disabled={page === meta.totalPages}
                    className="px-2 py-1 text-xs text-gray-400 hover:text-white disabled:opacity-30"
                  >
                    Last
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <svg
              className="w-12 h-12 text-gray-600 mx-auto mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <p className="text-gray-400 text-sm">
              {search
                ? 'No notifications match your search.'
                : 'No notifications yet. Run a notification webhook to see history.'}
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
