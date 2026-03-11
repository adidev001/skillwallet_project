import { useState, useEffect } from 'react';
import { formatRupee, formatDate, getRelativeTime } from '../utils/formatCurrency';
import { FaUserShield, FaUsers, FaChartBar, FaStore, FaExchangeAlt, FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import Loader from '../components/Loader';

function AdminPanelPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [userPage, setUserPage] = useState(1);
  const [userTotalPages, setUserTotalPages] = useState(1);

  useEffect(() => {
    if (activeTab === 'dashboard') {
      fetchStats();
    } else if (activeTab === 'users') {
      fetchUsers();
    }
  }, [activeTab, userPage, userSearch]);

  const fetchStats = async () => {
    setIsLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.stats);
      } else {
        setError(data.message || 'Failed to load stats');
      }
    } catch (err) {
      setError('Failed to load admin dashboard');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUsers = async () => {
    setIsLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      let url = `http://localhost:5000/api/admin/users?page=${userPage}&limit=10`;
      if (userSearch) url += `&search=${encodeURIComponent(userSearch)}`;
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (data.success) {
        setUsers(data.users || []);
        setUserTotalPages(data.pages || 1);
      } else {
        setError(data.message || 'Failed to load users');
      }
    } catch (err) {
      setError('Failed to load users');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const updateUserRole = async (userId, newRole) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/users/${userId}/role`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ role: newRole }),
      });
      const data = await response.json();
      if (data.success) {
        setUsers(prev => prev.map(u => u._id === userId ? { ...u, role: newRole } : u));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: FaChartBar },
    { id: 'users', label: 'Users', icon: FaUsers },
  ];

  if (isLoading && !stats && users.length === 0) {
    return <Loader.FullScreenLoader />;
  }

  return (
    <div className="pt-20 p-4 md:p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <FaUserShield className="text-blue-600" /> Admin Panel
        </h1>
        <p className="text-gray-600 mt-1">Manage users and monitor platform activity</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 border-b border-gray-200 pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg font-medium text-sm transition ${
              activeTab === tab.id
                ? 'bg-white text-blue-600 border border-gray-200 border-b-white -mb-[3px]'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <tab.icon />
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
          {error}
        </div>
      )}

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && stats && (
        <div>
          {/* Overview Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon={FaUsers}
              label="Total Users"
              value={stats.overview?.totalUsers || 0}
              color="blue"
            />
            <StatCard
              icon={FaStore}
              label="Total Stocks"
              value={stats.overview?.totalStocks || 0}
              color="green"
            />
            <StatCard
              icon={FaExchangeAlt}
              label="Total Transactions"
              value={stats.overview?.totalTransactions || 0}
              color="purple"
            />
            <StatCard
              icon={FaUsers}
              label="Active Users (30d)"
              value={stats.overview?.activeUsers || 0}
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Traded Stocks */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Top Traded Stocks</h3>
              {stats.topStocks?.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No trading data yet</p>
              ) : (
                <div className="space-y-3">
                  {stats.topStocks?.map((stock, idx) => (
                    <div key={stock._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                          idx === 0 ? 'bg-yellow-500' : idx === 1 ? 'bg-gray-400' : idx === 2 ? 'bg-orange-400' : 'bg-blue-400'
                        }`}>
                          {idx + 1}
                        </span>
                        <div>
                          <p className="font-medium text-gray-900">{stock.name}</p>
                          <p className="text-xs text-gray-500">{stock.symbol} · {stock.transactionCount} trades</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{formatRupee(stock.totalValue)}</p>
                        <p className="text-xs text-gray-500">{stock.totalVolume} shares</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
              {stats.recentActivity?.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No activity yet</p>
              ) : (
                <div className="space-y-3">
                  {stats.recentActivity?.map((activity) => (
                    <div key={activity._id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          activity.type === 'buy' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {activity.type === 'buy' ? 'BUY' : 'SELL'}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {activity.user} → {activity.stock?.symbol}
                          </p>
                          <p className="text-xs text-gray-500">
                            {activity.quantity} shares · {getRelativeTime(activity.createdAt)}
                          </p>
                        </div>
                      </div>
                      <p className="font-medium text-gray-900 text-sm">{formatRupee(activity.totalAmount)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div>
          {/* Search */}
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <div className="relative max-w-md">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={userSearch}
                onChange={(e) => { setUserSearch(e.target.value); setUserPage(1); }}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            {users.length === 0 ? (
              <div className="p-12 text-center">
                <FaUsers className="text-6xl text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No users found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr className="text-left text-gray-600 font-medium">
                      <th className="px-6 py-3">User</th>
                      <th className="px-6 py-3">Role</th>
                      <th className="px-6 py-3">Balance</th>
                      <th className="px-6 py-3">Trades</th>
                      <th className="px-6 py-3">Holdings</th>
                      <th className="px-6 py-3">Joined</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-semibold text-gray-900">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-medium">{formatRupee(user.balance)}</td>
                        <td className="px-6 py-4">{user.stats?.transactionCount || 0}</td>
                        <td className="px-6 py-4">{user.stats?.portfolioCount || 0}</td>
                        <td className="px-6 py-4 text-gray-600">{formatDate(user.createdAt)}</td>
                        <td className="px-6 py-4 text-right">
                          <select
                            value={user.role}
                            onChange={(e) => updateUserRole(user._id, e.target.value)}
                            className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Pagination */}
          {userTotalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                onClick={() => setUserPage(Math.max(1, userPage - 1))}
                disabled={userPage === 1}
                className="p-2 rounded-lg bg-white shadow border border-gray-200 disabled:opacity-50"
              >
                <FaChevronLeft />
              </button>
              <span className="text-sm text-gray-600">
                Page {userPage} of {userTotalPages}
              </span>
              <button
                onClick={() => setUserPage(Math.min(userTotalPages, userPage + 1))}
                disabled={userPage === userTotalPages}
                className="p-2 rounded-lg bg-white shadow border border-gray-200 disabled:opacity-50"
              >
                <FaChevronRight />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  const colorMap = {
    blue: 'border-blue-500 text-blue-600',
    green: 'border-green-500 text-green-600',
    purple: 'border-purple-500 text-purple-600',
    orange: 'border-orange-500 text-orange-600',
  };
  return (
    <div className={`bg-white rounded-lg shadow p-5 border-l-4 ${colorMap[color] || colorMap.blue}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
        </div>
        <Icon className="text-3xl opacity-30" />
      </div>
    </div>
  );
}

export default AdminPanelPage;
