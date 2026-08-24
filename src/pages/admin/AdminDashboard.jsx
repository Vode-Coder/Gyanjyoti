import { useState, useEffect } from 'react';
import { api } from '../../lib/api';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { PageHeader, Card, Badge, Modal, Field } from '../../components/ui';
import {
  ShieldCheck,
  Users,
  Calendar,
  CheckCircle,
  XCircle,
  MessageSquare,
  FileText,
  Clock,
  Plus,
  Trash2,
  Lock,
  Activity,
  Layers,
} from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { pushToast } = useApp();

  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [applications, setApplications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  // New Notice Modal State
  const [showNoticeModal, setShowNoticeModal] = useState(false);
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeCategory, setNoticeCategory] = useState('Academic');
  const [noticeBody, setNoticeBody] = useState('');
  const [noticePinned, setNoticePinned] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, [activeTab]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'overview') {
        const res = await api.get('/admin/stats');
        setStats(res.data);
      } else if (activeTab === 'users') {
        const res = await api.get('/admin/users');
        setUsersList(res.data);
      } else if (activeTab === 'applications') {
        const res = await api.get('/admin/club-applications');
        setApplications(res.data);
      } else if (activeTab === 'messages') {
        const res = await api.get('/admin/contact-messages');
        setMessages(res.data);
      } else if (activeTab === 'audit') {
        const res = await api.get('/admin/audit-logs');
        setAuditLogs(res.data);
      }
    } catch (err) {
      console.error('Failed to load admin tab data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveApplication = async (id, status) => {
    try {
      await api.patch(`/admin/club-applications/${id}/status`, { status });
      pushToast(`Application ${status.toLowerCase()}!`, 'success');
      setApplications((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status } : app))
      );
    } catch (err) {
      pushToast('Failed to update application status', 'error');
    }
  };

  const handleUpdateRole = async (userId, newRole) => {
    try {
      await api.patch(`/admin/users/${userId}/role`, { role: newRole });
      pushToast('User role updated successfully', 'success');
      setUsersList((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
      );
    } catch (err) {
      pushToast('Failed to update user role', 'error');
    }
  };

  const handleCreateNotice = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/notices', {
        title: noticeTitle,
        category: noticeCategory,
        date: new Date().toISOString().split('T')[0],
        pinned: noticePinned,
        body: noticeBody,
      });
      pushToast('Notice published successfully!', 'success');
      setShowNoticeModal(false);
      setNoticeTitle('');
      setNoticeBody('');
    } catch (err) {
      pushToast('Failed to create notice', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <PageHeader
        badge="Staff Portal"
        title="Admin Control Dashboard"
        description="Full system management, approval queues, user RBAC roles, content moderation, and audit logs."
        actions={
          <button
            onClick={() => setShowNoticeModal(true)}
            className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Publish Notice
          </button>
        }
      />

      {/* Admin Tab Navigation */}
      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-slate-200 dark:border-slate-800 my-6">
        {[
          { id: 'overview', label: 'Overview Analytics', icon: Activity },
          { id: 'applications', label: 'Club Applications Queue', icon: CheckCircle },
          { id: 'users', label: 'User Role Management', icon: Users },
          { id: 'messages', label: 'Contact Messages', icon: MessageSquare },
          { id: 'audit', label: 'Security Audit Log', icon: ShieldCheck },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition flex items-center gap-2 ${
                isActive
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400">Loading admin metrics...</div>
      ) : (
        <>
          {/* TAB 1: OVERVIEW ANALYTICS */}
          {activeTab === 'overview' && stats && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Registered Users</p>
                    <p className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                      {stats.usersCount}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                    <Users className="w-6 h-6" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Pending Applications</p>
                    <p className="text-3xl font-extrabold text-amber-500 mt-1">
                      {stats.pendingClubAppsCount}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500">
                    <FileText className="w-6 h-6" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Active Event Signups</p>
                    <p className="text-3xl font-extrabold text-emerald-500 mt-1">
                      {stats.eventRegsCount}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500">
                    <Calendar className="w-6 h-6" />
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Unread Messages</p>
                    <p className="text-3xl font-extrabold text-indigo-500 mt-1">
                      {stats.unreadMessagesCount}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-500">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* TAB 2: CLUB APPLICATIONS QUEUE */}
          {activeTab === 'applications' && (
            <Card className="overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                <h3 className="font-bold text-slate-900 dark:text-white">Club Membership Requests</h3>
                <Badge>{applications.length} Submissions</Badge>
              </div>

              {applications.length === 0 ? (
                <div className="p-12 text-center text-slate-500">No applications in queue.</div>
              ) : (
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {applications.map((app) => (
                    <div key={app.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-slate-900 dark:text-white text-lg">{app.name}</span>
                          <Badge tone={app.status === 'APPROVED' ? 'emerald' : app.status === 'REJECTED' ? 'rose' : 'amber'}>
                            {app.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-500 mt-1">
                          Applying to: <strong>{app.club?.name}</strong> • {app.branch} ({app.year}) • {app.email}
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 bg-slate-100 dark:bg-slate-900/60 p-3 rounded-xl">
                          "{app.reason}"
                        </p>
                      </div>

                      {app.status === 'PENDING' && (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleApproveApplication(app.id, 'APPROVED')}
                            className="px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold hover:bg-emerald-500 hover:text-white transition flex items-center gap-1.5"
                          >
                            <CheckCircle className="w-4 h-4" />
                            Approve
                          </button>
                          <button
                            onClick={() => handleApproveApplication(app.id, 'REJECTED')}
                            className="px-4 py-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold hover:bg-rose-500 hover:text-white transition flex items-center gap-1.5"
                          >
                            <XCircle className="w-4 h-4" />
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}

          {/* TAB 3: USER ROLE MANAGEMENT */}
          {activeTab === 'users' && (
            <Card className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 uppercase text-xs">
                  <tr>
                    <th className="p-4">User</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Branch / Year</th>
                    <th className="p-4">Current Role</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {usersList.map((u) => (
                    <tr key={u.id}>
                      <td className="p-4 font-semibold text-slate-900 dark:text-white flex items-center gap-3">
                        <img
                          src={u.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                          alt={u.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        {u.name}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400">{u.email}</td>
                      <td className="p-4 text-slate-600 dark:text-slate-400">
                        {u.branch || '—'} {u.year ? `(${u.year})` : ''}
                      </td>
                      <td className="p-4">
                        <Badge tone={u.role === 'ADMIN' ? 'rose' : u.role === 'CLUB_COORDINATOR' ? 'indigo' : 'amber'}>
                          {u.role}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <select
                          value={u.role}
                          onChange={(e) => handleUpdateRole(u.id, e.target.value)}
                          className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                        >
                          <option value="STUDENT">STUDENT</option>
                          <option value="FACULTY">FACULTY</option>
                          <option value="CLUB_COORDINATOR">CLUB_COORDINATOR</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}

          {/* TAB 4: CONTACT MESSAGES */}
          {activeTab === 'messages' && (
            <Card className="divide-y divide-slate-200 dark:divide-slate-800">
              {messages.length === 0 ? (
                <div className="p-12 text-center text-slate-500">No contact messages received.</div>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-base">{m.subject}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">
                          From: <strong>{m.name}</strong> ({m.email}) • {new Date(m.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge tone={m.status === 'UNREAD' ? 'amber' : 'emerald'}>{m.status}</Badge>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mt-3 bg-slate-100 dark:bg-slate-900/60 p-4 rounded-xl">
                      {m.message}
                    </p>
                  </div>
                ))
              )}
            </Card>
          )}

          {/* TAB 5: AUDIT LOGS */}
          {activeTab === 'audit' && (
            <Card className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 uppercase text-xs">
                  <tr>
                    <th className="p-4">Timestamp</th>
                    <th className="p-4">User</th>
                    <th className="p-4">Action</th>
                    <th className="p-4">Target Entity</th>
                    <th className="p-4">Metadata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="p-4 text-xs text-slate-500 whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                      <td className="p-4 font-semibold text-slate-900 dark:text-white">
                        {log.user ? log.user.name : 'System/Visitor'}
                      </td>
                      <td className="p-4">
                        <Badge tone="indigo">{log.action}</Badge>
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400">{log.entity}</td>
                      <td className="p-4 text-xs font-mono text-slate-500 max-w-xs truncate">
                        {log.metadata || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
        </>
      )}

      {/* CREATE NOTICE MODAL */}
      <Modal
        open={showNoticeModal}
        onClose={() => setShowNoticeModal(false)}
        title="Publish Official Campus Notice"
      >
        <form onSubmit={handleCreateNotice} className="space-y-4">
          <Field label="Notice Title">
            <input
              type="text"
              required
              value={noticeTitle}
              onChange={(e) => setNoticeTitle(e.target.value)}
              placeholder="e.g. Mid-Semester Examination Schedule"
              className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            />
          </Field>

          <Field label="Category">
            <select
              value={noticeCategory}
              onChange={(e) => setNoticeCategory(e.target.value)}
              className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            >
              <option value="Academic">Academic</option>
              <option value="Event">Event</option>
              <option value="Placement">Placement</option>
              <option value="General">General</option>
            </select>
          </Field>

          <Field label="Notice Body Content">
            <textarea
              required
              rows={4}
              value={noticeBody}
              onChange={(e) => setNoticeBody(e.target.value)}
              placeholder="Full details of the notice..."
              className="w-full px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            />
          </Field>

          <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={noticePinned}
              onChange={(e) => setNoticePinned(e.target.checked)}
              className="rounded text-amber-500 focus:ring-amber-500"
            />
            Pin to top of Notice Board
          </label>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setShowNoticeModal(false)}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400"
            >
              Publish Notice
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
