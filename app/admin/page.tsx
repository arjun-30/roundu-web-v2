'use client';

import { useEffect, useState, useMemo } from 'react';
import {
  Loader2, Lock, LogOut, Search, Download, Trash2, Users,
  UserCheck, Briefcase, TrendingUp, MapPin, AlertCircle
} from 'lucide-react';
import { db } from '@/lib/firebase';
import { collection, getDocs, orderBy, query, deleteDoc, doc } from 'firebase/firestore';

// Types
interface WaitlistEntry {
  id: string;
  email: string;
  name: string;
  role: string;
  city: string;
  phone?: string;
  services?: string;
  position: number;
  createdAt: string | null;
}

interface Stats {
  total: number;
  customers: number;
  providers: number;
  last7Days: number;
  topCities: { city: string; count: number }[];
}

// Root: handles login state
export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    const isAuthed = localStorage.getItem('admin_authed');
    setAuthed(isAuthed === 'true');
  }, []);

  if (authed === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper">
        <Loader2 className="w-6 h-6 animate-spin text-muted" />
      </div>
    );
  }

  if (!authed) return <LoginGate onSuccess={() => { localStorage.setItem('admin_authed', 'true'); setAuthed(true); }} />;
  return <Dashboard onLogout={() => { localStorage.removeItem('admin_authed'); setAuthed(false); }} />;
}

// Login gate
function LoginGate({ onSuccess }: { onSuccess: () => void }) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const adminPass = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || '0911';
      if (password === adminPass) {
        onSuccess();
      } else {
        setError('Wrong password. Try again.');
      }
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white rounded-2xl p-8 border border-line"
      >
        <div className="w-11 h-11 rounded-xl bg-sand flex items-center justify-center mb-6">
          <Lock className="w-5 h-5 text-ink" />
        </div>

        <h1 className="text-2xl font-semibold text-ink mb-1">RoundU admin</h1>
        <p className="text-muted mb-6 text-sm">Enter your password to continue.</p>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoFocus
          className="w-full px-4 py-3 rounded-xl bg-white text-ink placeholder:text-muted border border-line focus:border-ink focus:outline-none transition-colors mb-4"
        />

        {error && (
          <div className="mb-4 flex items-center gap-2 text-[#DC2626] text-sm">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading || !password}
          className="w-full py-3 rounded-xl bg-jet text-white font-semibold text-sm hover:bg-ink transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Sign in</span>}
        </button>
      </form>
    </div>
  );
}

// Dashboard
function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [entries, setEntries] = useState<WaitlistEntry[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'customer' | 'provider'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'position'>('newest');

  async function fetchData() {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, 'waitlist'), orderBy('position', 'desc')));
      const newEntries = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          email: data.email || '',
          name: data.name || '',
          role: data.role || 'customer',
          city: data.city || '',
          phone: data.phone || '',
          services: data.services || '',
          position: data.position || 0,
          createdAt: data.createdAt?.toDate?.()?.toISOString() || null,
        };
      });

      const total = newEntries.length;
      const customers = newEntries.filter((e) => e.role === 'customer').length;
      const providers = newEntries.filter((e) => e.role === 'provider').length;

      const cityMap: Record<string, number> = {};
      newEntries.forEach((e) => {
        const city = (e.city || 'Unknown').trim() || 'Unknown';
        cityMap[city] = (cityMap[city] || 0) + 1;
      });
      const topCities = Object.entries(cityMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([city, count]) => ({ city, count }));

      const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
      const last7Days = newEntries.filter((e) => {
        if (!e.createdAt) return false;
        return new Date(e.createdAt).getTime() > sevenDaysAgo;
      }).length;

      setEntries(newEntries);
      setStats({ total, customers, providers, last7Days, topCities });
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  async function handleLogout() {
    onLogout();
  }

  async function handleDelete(id: string, email: string) {
    if (!confirm(`Delete ${email} from waitlist? This cannot be undone.`)) return;
    try {
      await deleteDoc(doc(db, 'waitlist', id));
      fetchData();
    } catch (err) {
      console.error('Delete error:', err);
    }
  }

  function exportCSV() {
    const headers = ['Position', 'Email', 'Name', 'Phone', 'Role', 'City', 'Services', 'Joined At'];
    const rows = filtered.map((e) => [
      e.position,
      e.email,
      e.name,
      e.phone || '',
      e.role,
      e.city,
      e.services || '',
      e.createdAt ? new Date(e.createdAt).toLocaleString() : '',
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `roundu-waitlist-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Filter + sort
  const filtered = useMemo(() => {
    let list = [...entries];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (e) =>
          e.email.toLowerCase().includes(q) ||
          e.name.toLowerCase().includes(q) ||
          e.city.toLowerCase().includes(q),
      );
    }

    if (roleFilter !== 'all') {
      list = list.filter((e) => e.role === roleFilter);
    }

    if (sortBy === 'newest') {
      list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
    } else if (sortBy === 'oldest') {
      list.sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || ''));
    } else {
      list.sort((a, b) => a.position - b.position);
    }

    return list;
  }, [entries, search, roleFilter, sortBy]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Header */}
      <header className="bg-white border-b border-line">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-navy-700 flex items-center justify-center font-semibold text-white">
              R
            </div>
            <div>
              <div className="text-base font-semibold text-ink leading-tight">RoundU admin</div>
              <div className="text-xs text-muted">Waitlist</div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-line text-ink hover:bg-sand transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Log out</span>
          </button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-32">
            <Loader2 className="w-6 h-6 animate-spin text-muted" />
          </div>
        ) : (
          <>
            {/* Stats */}
            {stats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <StatCard icon={Users} label="Total signups" value={stats.total.toLocaleString()} />
                <StatCard icon={UserCheck} label="Customers" value={stats.customers.toLocaleString()} />
                <StatCard icon={Briefcase} label="Providers" value={stats.providers.toLocaleString()} />
                <StatCard icon={TrendingUp} label="Last 7 days" value={`+${stats.last7Days}`} />
              </div>
            )}

            {/* Top cities */}
            {stats && stats.topCities.length > 0 && (
              <div className="bg-white rounded-2xl p-6 mb-6 border border-line">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-4 h-4 text-muted" />
                  <h2 className="text-base font-semibold text-ink">Top cities</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {stats.topCities.map((c, i) => (
                    <div key={i} className="px-3 py-2 rounded-xl bg-paper border border-line text-sm">
                      <span className="text-ink">{c.city}</span>
                      <span className="text-muted ml-2 tabular-nums">{c.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Controls */}
            <div className="bg-white rounded-2xl p-6 mb-6 border border-line">
              <div className="flex flex-col lg:flex-row gap-3">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by email, name or city"
                    className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white text-ink placeholder:text-muted border border-line focus:border-ink focus:outline-none transition-colors text-sm"
                  />
                </div>

                {/* Role filter */}
                <div className="flex gap-1 p-1 rounded-xl bg-paper border border-line">
                  {(['all', 'customer', 'provider'] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRoleFilter(r)}
                      className={`px-4 py-1.5 rounded-lg font-medium text-sm transition-colors ${
                        roleFilter === r ? 'bg-white text-ink border border-line' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {r === 'all' ? 'All' : r === 'customer' ? 'Customers' : 'Providers'}
                    </button>
                  ))}
                </div>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-4 py-2.5 rounded-xl bg-white text-ink border border-line focus:border-ink focus:outline-none text-sm"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="position">By position</option>
                </select>

                {/* Export */}
                <button
                  onClick={exportCSV}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-jet text-white hover:bg-ink transition-colors font-semibold text-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>Export CSV</span>
                </button>
              </div>
              <div className="mt-3 text-sm text-muted">
                Showing {filtered.length} of {entries.length} entries
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-line overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-paper border-b border-line">
                    <tr>
                      <Th>#</Th>
                      <Th>Email</Th>
                      <Th>Name</Th>
                      <Th>Phone</Th>
                      <Th>Role</Th>
                      <Th>City</Th>
                      <Th>Services</Th>
                      <Th>Joined</Th>
                      <Th> </Th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="text-center py-16 text-muted text-sm">
                          No entries found
                        </td>
                      </tr>
                    ) : (
                      filtered.map((entry) => (
                        <tr key={entry.id} className="border-b border-line last:border-0 hover:bg-paper transition-colors">
                          <Td>
                            <span className="text-muted tabular-nums">{entry.position}</span>
                          </Td>
                          <Td>
                            <span className="text-ink">{entry.email}</span>
                          </Td>
                          <Td>
                            <span className="text-ink">{entry.name || '-'}</span>
                          </Td>
                          <Td>
                            <span className="text-ink whitespace-nowrap tabular-nums">{entry.phone || '-'}</span>
                          </Td>
                          <Td>
                            <span className={`font-medium capitalize ${entry.role === 'provider' ? 'text-navy-700' : 'text-[#15803D]'}`}>
                              {entry.role}
                            </span>
                          </Td>
                          <Td>
                            <span className="text-ink">{entry.city || '-'}</span>
                          </Td>
                          <Td>
                            <div className="max-w-[150px] truncate text-ink" title={entry.services || ''}>
                              {entry.services || '-'}
                            </div>
                          </Td>
                          <Td>
                            <span className="text-muted whitespace-nowrap">
                              {entry.createdAt
                                ? new Date(entry.createdAt).toLocaleDateString('en-IN', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                  })
                                : '-'}
                            </span>
                          </Td>
                          <Td>
                            <button
                              onClick={() => handleDelete(entry.id, entry.email)}
                              className="p-2 rounded-lg text-muted hover:text-[#DC2626] hover:bg-danger-soft transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

// Small components
function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-line">
      <div className="flex items-center gap-2 text-sm text-muted">
        <Icon className="w-4 h-4" />
        <span>{label}</span>
      </div>
      <div className="mt-2 text-3xl font-semibold text-ink tabular-nums">{value}</div>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-4 py-3 text-left text-xs font-medium text-muted">
      {children}
    </th>
  );
}

function Td({ children }: { children: React.ReactNode }) {
  return <td className="px-4 py-3 text-sm">{children}</td>;
}
