import { useState, useEffect } from 'react'
import api, { API_ORIGIN } from '../../api/client'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'  // ← ADD THIS
import { useAuth } from '../../context/AuthContext'  // ← ADD THIS


// ── Design tokens (matching student UI) ─────────────────────────────────────────────
const T = {
  navy: '#0f1b2d',
  navyMid: '#1a2e4a',
  navyLight: '#243b55',
  amber: '#f4a940',
  amberLight: '#fcd17a',
  teal: '#2ec4b6',
  rose: '#e84855',
  sage: '#4caf81',
  slate: '#8099b3',
  slateLight: '#b8ccdf',
  white: '#f8fafc',
  border: 'rgba(15,27,45,0.08)',
  shadow: '0 4px 24px rgba(15,27,45,0.10)',
  shadowMd: '0 8px 40px rgba(15,27,45,0.14)',
}

// ── Global Styles (matching student UI) ─────────────────────────────────────────────
export function AdminStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

      .admin-root {
        font-family: 'DM Sans', sans-serif;
        color: ${T.navy};
      }
      .admin-root h1, .admin-root h2, .admin-root h3, 
      .admin-root h4, .admin-root h5 {
        font-family: 'Playfair Display', serif;
      }

      .admin-card {
        background: #fff;
        border-radius: 16px;
        box-shadow: ${T.shadow};
        border: 1px solid ${T.border};
        overflow: hidden;
        margin-bottom: 24px;
        transition: box-shadow .25s, transform .25s;
      }
      .admin-card:hover {
        box-shadow: ${T.shadowMd};
      }

      .admin-card-header {
        padding: 16px 22px;
        border-bottom: 1px solid ${T.border};
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }
      .admin-card-header h5 {
        margin: 0;
        font-family: 'Playfair Display';
        font-size: 17px;
        font-weight: 600;
      }

      .admin-page-header {
        margin-bottom: 24px;
        padding-bottom: 18px;
        border-bottom: 2px solid ${T.border};
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
      }
      .admin-page-header h3 {
        margin: 0 0 4px;
        font-size: 24px;
        background: linear-gradient(135deg, ${T.navy}, ${T.navyLight});
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .admin-page-header p {
        margin: 0;
        color: ${T.slate};
        font-size: 13.5px;
      }

      .admin-table {
        width: 100%;
        border-collapse: collapse;
      }
      .admin-table th {
        background: linear-gradient(135deg, ${T.navy}, ${T.navyMid});
        color: white;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: .7px;
        text-transform: uppercase;
        padding: 13px 14px;
        text-align: left;
        white-space: nowrap;
      }
      .admin-table td {
        padding: 12px 14px;
        border-bottom: 1px solid ${T.border};
        font-size: 13.5px;
        color: ${T.navy};
      }
      .admin-table tr:last-child td {
        border-bottom: none;
      }
      .admin-table tr:hover td {
        background: rgba(244,169,64,.04);
      }

      .admin-btn {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 9px 18px;
        border-radius: 10px;
        border: none;
        font-family: 'DM Sans';
        font-weight: 600;
        font-size: 13px;
        cursor: pointer;
        transition: all .18s;
        white-space: nowrap;
        text-decoration: none;
      }
      .admin-btn-primary {
        background: ${T.amber};
        color: ${T.navy};
      }
      .admin-btn-primary:hover {
        background: ${T.amberLight};
        transform: translateY(-1px);
        box-shadow: 0 4px 14px rgba(244,169,64,.35);
      }
      .admin-btn-ghost {
        background: transparent;
        color: ${T.slate};
        border: 1.5px solid ${T.border};
      }
      .admin-btn-ghost:hover {
        background: ${T.white};
        color: ${T.navy};
        border-color: ${T.slateLight};
      }
      .admin-btn-danger {
        background: ${T.rose};
        color: white;
      }
      .admin-btn-success {
        background: ${T.sage};
        color: white;
      }
      .admin-btn-sm {
        padding: 5px 12px;
        font-size: 12px;
        border-radius: 8px;
      }

      .admin-input {
        padding: 9px 13px;
        border: 1.5px solid ${T.border};
        border-radius: 10px;
        font-family: 'DM Sans';
        font-size: 13px;
        outline: none;
        background: ${T.white};
        width: 100%;
        box-sizing: border-box;
        color: ${T.navy};
      }
      .admin-input:focus {
        border-color: ${T.amber};
        box-shadow: 0 0 0 3px rgba(244,169,64,.15);
      }
      .admin-select {
        padding: 9px 13px;
        border: 1.5px solid ${T.border};
        border-radius: 10px;
        font-family: 'DM Sans';
        font-size: 13px;
        outline: none;
        background: ${T.white};
        width: 100%;
        box-sizing: border-box;
        color: ${T.navy};
      }

      .admin-stat-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 20px;
        margin-bottom: 28px;
      }
      .admin-stat-card {
        background: #fff;
        border-radius: 20px;
        padding: 20px;
        display: flex;
        align-items: center;
        gap: 16px;
        border: 1px solid ${T.border};
        box-shadow: ${T.shadow};
        transition: transform .2s;
      }
      .admin-stat-card:hover {
        transform: translateY(-2px);
      }
      .admin-stat-icon {
        width: 56px;
        height: 56px;
        border-radius: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
      }
      .admin-stat-value {
        font-size: 28px;
        font-weight: 700;
        color: ${T.navy};
        line-height: 1.2;
      }
      .admin-stat-label {
        font-size: 13px;
        color: ${T.slate};
        font-weight: 500;
      }

      .admin-badge {
        display: inline-flex;
        align-items: center;
        padding: 3px 10px;
        border-radius: 20px;
        font-size: 11.5px;
        font-weight: 600;
        white-space: nowrap;
      }

      .admin-empty {
        padding: 60px;
        text-align: center;
        color: ${T.slate};
      }
      .admin-empty-icon {
        font-size: 48px;
        opacity: 0.2;
        margin-bottom: 16px;
      }

      .admin-tab {
        padding: 9px 20px;
        border: none;
        background: transparent;
        font-family: 'DM Sans', sans-serif;
        font-size: 13px;
        font-weight: 500;
        color: ${T.slate};
        cursor: pointer;
        border-bottom: 2.5px solid transparent;
        transition: all .18s;
      }
      .admin-tab.active {
        color: ${T.amber};
        border-bottom-color: ${T.amber};
        font-weight: 600;
      }
      .admin-tab:hover:not(.active) {
        color: ${T.navy};
        background: rgba(244,169,64,.06);
      }

      .admin-person-cell {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .admin-avatar {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 14px;
        color: white;
        flex-shrink: 0;
      }

      .admin-spin {
        width: 40px;
        height: 40px;
        border: 3px solid ${T.border};
        border-top-color: ${T.amber};
        border-radius: 50%;
        animation: adminSpin 1s linear infinite;
        margin: 40px auto;
      }

      @keyframes adminSpin {
        to { transform: rotate(360deg); }
      }

      .admin-fade {
        animation: adminFadeUp .35s ease both;
      }

      @keyframes adminFadeUp {
        from { opacity: 0; transform: translateY(12px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .admin-crumb {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 20px;
        font-size: 13px;
      }
      .admin-crumb-btn {
        background: none;
        border: none;
        color: ${T.amber};
        cursor: pointer;
        font-weight: 600;
        font-family: 'DM Sans';
        font-size: 13px;
        padding: 0;
      }
      .admin-crumb-sep {
        color: ${T.slateLight};
      }

      .admin-row-grid-2 {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
      }
      @media (max-width: 640px) {
        .admin-row-grid-2 {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
  )
}

// ── Shared Components ──────────────────────────────────────────────────────
export function AdminSpin() {
  return (
    <div style={{ padding: 56, textAlign: 'center' }}>
      <div className="admin-spin" />
    </div>
  )
}

export function AdminEmpty({ msg = 'No data found.', icon = 'fa-inbox' }) {
  return (
    <div className="admin-empty">
      <div className="admin-empty-icon"><i className={`fas ${icon}`} /></div>
      <p style={{ margin: 0, fontFamily: "'Playfair Display'", fontSize: 16 }}>{msg}</p>
    </div>
  )
}

export function AdminBadge({ text, variant = 'default' }) {
  const variants = {
    success: { bg: '#e8f8f0', color: '#1a6b3e' },
    danger: { bg: '#fdeaec', color: '#9b1c27' },
    warning: { bg: '#fef5e4', color: '#8a5a00' },
    info: { bg: '#e4f2fd', color: '#1260a0' },
    teal: { bg: '#e0f7f5', color: '#1a7a72' },
    pending: { bg: '#fff3cd', color: '#664d03' },
    default: { bg: '#f0f3f7', color: T.slate },
  }
  const s = variants[variant] || variants.default
  return <span className="admin-badge" style={{ background: s.bg, color: s.color }}>{text}</span>
}

export function AdminPageHeader({ title, sub, btn }) {
  return (
    <div className="admin-page-header">
      <div><h3>{title}</h3>{sub && <p>{sub}</p>}</div>
      {btn}
    </div>
  )
}

export function AdminSectionHeader({ title, count, actions }) {
  return (
    <div className="admin-card-header">
      <h5>{title}{count != null && <span style={{ color: T.slate, fontWeight: 400, fontSize: 14, marginLeft: 8 }}>({count})</span>}</h5>
      {actions}
    </div>
  )
}

const avatarGradients = [
  'linear-gradient(135deg,#f4a940,#e8843a)',
  'linear-gradient(135deg,#2ec4b6,#1a9e93)',
  'linear-gradient(135deg,#e84855,#c62d39)',
  'linear-gradient(135deg,#4caf81,#2d8a5e)',
  'linear-gradient(135deg,#667eea,#764ba2)',
]

function AdminAvatar({ name = '', size = 36 }) {
  const grad = avatarGradients[(name?.charCodeAt(0) || 0) % avatarGradients.length]
  return (
    <div className="admin-avatar" style={{ width: size, height: size, background: grad }}>
      {name?.[0]?.toUpperCase() || '?'}
    </div>
  )
}

function ReasonModal({ reason, name, onClose }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,27,45,.6)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="admin-card" style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ background: `linear-gradient(135deg, ${T.navy}, ${T.navyLight})`, padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '16px 16px 0 0' }}>
          <h6 style={{ margin: 0, color: 'white', fontFamily: "'Playfair Display'", fontSize: 16 }}>Leave Reason — {name}</h6>
          <button onClick={onClose} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: 'white', width: 28, height: 28, borderRadius: 8, cursor: 'pointer', fontSize: 14 }}>✕</button>
        </div>
        <div style={{ padding: '20px 22px' }}>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: T.navy }}>{reason}</p>
        </div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════
export function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()  // ← ADD THIS

  useEffect(() => {
    api.get('/dashboard/admin/').then(r => setStats(r.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="admin-root"><AdminStyles /><AdminSpin /></div>

  const statCards = [
    { label: 'Active Students', value: stats?.student_count ?? 0, icon: 'fa-user-graduate', color: T.amber, bgColor: 'rgba(244,169,64,0.1)', to: '/admin/students' },
    { label: 'Trainers', value: (stats?.mentor_count || 0) + (stats?.trainer_count || 0), icon: 'fa-chalkboard-teacher', color: T.teal, bgColor: 'rgba(46,196,182,0.1)', to: '/admin/employees' },
    { label: 'Courses', value: stats?.course_count ?? 0, icon: 'fa-book-open', color: T.sage, bgColor: 'rgba(76,175,129,0.1)', to: '/admin/courses' },
    { label: 'Batches', value: stats?.batch_count ?? 0, icon: 'fa-layer-group', color: T.navy, bgColor: 'rgba(15,27,45,0.1)', to: '/admin/batches' },
    { label: 'Completed', value: stats?.completed_count ?? 0, icon: 'fa-graduation-cap', color: T.rose, bgColor: 'rgba(232,72,85,0.1)', to: '/admin/completed' },
    { label: 'Counselors', value: stats?.counselor_count ?? 0, icon: 'fa-user-tie', color: T.amber, bgColor: 'rgba(244,169,64,0.1)', to: '/admin/mentors' },
    { label: 'Fee Management', value: 'View', icon: 'fa-rupee-sign', color: T.sage, bgColor: 'rgba(76,175,129,0.1)', to: '/admin/fees' },]

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <AdminPageHeader
        title="Administrator Portal"
        sub="Indra Institute of Education — Management Dashboard"
      />
      <div className="admin-stat-grid">
        {statCards.map((stat, idx) => (
          <div
            key={idx}
            className="admin-stat-card"
            onClick={() => stat.to && navigate(stat.to)}
            style={{
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              border: '1px solid transparent',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-4px)'
              e.currentTarget.style.boxShadow = `0 8px 24px ${stat.color}33`
              e.currentTarget.style.borderColor = stat.color
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = ''
              e.currentTarget.style.borderColor = 'transparent'
            }}
          >
            <div className="admin-stat-icon" style={{ background: stat.bgColor, color: stat.color }}>
              <i className={`fas ${stat.icon}`} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="admin-stat-value">{stat.value}</div>
              <div className="admin-stat-label">{stat.label}</div>
            </div>
            <i className="fas fa-arrow-right" style={{ color: stat.color, opacity: 0.4, fontSize: 12 }} />
          </div>
        ))}
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// LEAVE TABLE (Reusable component)
// ══════════════════════════════════════════════════════════════════════════════
function LeaveTable({ title, fetchUrl, processUrl, isHistory }) {
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)
  const [reasonModal, setReasonModal] = useState(null)

  const load = () => {
    setLoading(true)
    api.get(`${fetchUrl}?history=${isHistory ? 'true' : 'false'}`).then(r => setLeaves(r.data)).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [isHistory, fetchUrl])

  const process = async (id, action) => {
    if (!window.confirm(`${action === 'Accept' ? 'Approve' : 'Reject'} this leave request?`)) return
    try {
      await api.patch(`${processUrl}${id}/process/`, { action })
      toast.success(`Leave ${action === 'Accept' ? 'approved' : 'rejected'}`)
      load()
    } catch { toast.error('Failed to update') }
  }

  const pending = leaves.filter(l => l.status === 'Pending').length
  const approved = leaves.filter(l => l.status === 'Approved').length
  const rejected = leaves.filter(l => l.status === 'Rejected').length

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <AdminPageHeader
        title={`🗓️ ${title}`}
        sub={isHistory ? 'Processed leave requests history' : 'Pending leave requests awaiting approval'}
      />
      <div className="admin-stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="admin-stat-card" style={{ background: '#fef5e4', border: 'none' }}>
          <div className="admin-stat-icon" style={{ background: 'rgba(244,169,64,0.1)', color: T.amber }}><i className="fas fa-clock" /></div>
          <div><div className="admin-stat-value">{pending}</div><div className="admin-stat-label">Pending</div></div>
        </div>
        <div className="admin-stat-card" style={{ background: '#e8f8f0', border: 'none' }}>
          <div className="admin-stat-icon" style={{ background: 'rgba(76,175,129,0.1)', color: T.sage }}><i className="fas fa-check-circle" /></div>
          <div><div className="admin-stat-value">{approved}</div><div className="admin-stat-label">Approved</div></div>
        </div>
        <div className="admin-stat-card" style={{ background: '#fdeaec', border: 'none' }}>
          <div className="admin-stat-icon" style={{ background: 'rgba(232,72,85,0.1)', color: T.rose }}><i className="fas fa-times-circle" /></div>
          <div><div className="admin-stat-value">{rejected}</div><div className="admin-stat-label">Rejected</div></div>
        </div>
      </div>
      <div className="admin-card">
        <AdminSectionHeader title={isHistory ? '📋 Leave History' : '⏳ Pending Leave Requests'} count={leaves.length} />
        {loading ? <AdminSpin /> : leaves.length === 0 ? (
          <AdminEmpty msg="No leave requests found" icon="fa-calendar-times" />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th><th>Staff Member</th><th>Type</th><th>Dates</th>
                  <th>Duration</th><th>Contact</th>
                  <th>Applied</th><th>Status</th>
                  {!isHistory && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {leaves.map((l, i) => (
                  <tr key={l.id}>
                    <td style={{ color: T.slate, fontSize: 12 }}>{i + 1}</td>
                    <td>
                      <div className="admin-person-cell">
                        <AdminAvatar name={l.staff_name} size={34} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{l.staff_name}</div>
                          <div style={{ fontSize: 11, color: T.slate }}>{l.staff_designation}</div>
                        </div>
                      </div>
                    </td>
                    <td><AdminBadge text={l.leave_type} variant="info" /></td>
                    <td style={{ fontSize: 12 }}>
                      <div style={{ fontWeight: 500 }}>{l.start_date}</div>
                      <div style={{ color: T.slate }}>→ {l.end_date}</div>
                    </td>
                    <td><AdminBadge text={`${l.no_of_days}d`} variant="warning" /></td>
                    <td style={{ fontSize: 12, color: T.slate }}>{l.contact_info || '—'}</td>
                    {/* <td>
                      <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => setReasonModal({ reason: l.reason, name: l.staff_name })}>
                        <i className="fas fa-eye" /> View
                      </button>
                    </td> */}
                    <td style={{ fontSize: 11, color: T.slate }}>{l.applied_at}</td>
                    <td><AdminBadge text={l.status} variant={l.status === 'Approved' ? 'success' : l.status === 'Rejected' ? 'danger' : 'pending'} /></td>
                    {!isHistory && (
                      <td>
                        {l.status === 'Pending' ? (
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button className="admin-btn admin-btn-success admin-btn-sm" onClick={() => process(l.id, 'Accept')}>
                              <i className="fas fa-check" />
                            </button>
                            <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => process(l.id, 'Reject')}>
                              <i className="fas fa-times" />
                            </button>
                          </div>
                        ) : <AdminBadge text={l.status} variant={l.status === 'Approved' ? 'success' : 'danger'} />}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {reasonModal && <ReasonModal reason={reasonModal.reason} name={reasonModal.name} onClose={() => setReasonModal(null)} />}
    </div>
  )
}

export function AdminMentorLeaveRequest() { return <LeaveTable title="Mentor Leave Requests" fetchUrl="/admin/staff-leave/" processUrl="/admin/staff-leave/" isHistory={false} /> }
export function AdminMentorLeaveHistory() { return <LeaveTable title="Mentor Leave History" fetchUrl="/admin/staff-leave/" processUrl="/admin/staff-leave/" isHistory={true} /> }
export function AdminCounselorLeaveRequest() { return <LeaveTable title="Counselor Leave Requests" fetchUrl="/admin/counselor-leave/" processUrl="/admin/counselor-leave/" isHistory={false} /> }
export function AdminCounselorLeaveHistory() { return <LeaveTable title="Counselor Leave History" fetchUrl="/admin/counselor-leave/" processUrl="/admin/counselor-leave/" isHistory={true} /> }

// ══════════════════════════════════════════════════════════════════════════════
// SUPPORT TABLE (Reusable component)
// ══════════════════════════════════════════════════════════════════════════════
function SupportTable({ title, endpoint, historyEndpoint, historyOnly, nameKey = 'staff_name' }) {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')

  const load = () => {
    setLoading(true)
    api.get(historyOnly ? historyEndpoint : endpoint).then(r => {
      let data = r.data.results || r.data
      if (filter && !historyOnly) data = data.filter(req => req.status === filter)
      setRequests(data)
    }).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [filter, historyOnly])

  const update = async (id, status) => {
    try {
      const updateUrl = endpoint.replace('/admin/', '/admin/').replace(/\/$/, '') + `/${id}/update/`
      await api.patch(updateUrl, { status })
      toast.success('Status updated')
      load()
    } catch { toast.error('Failed') }
  }

  const pending = requests.filter(r => r.status === 'pending').length
  const inProgress = requests.filter(r => r.status === 'in_progress').length
  const resolved = requests.filter(r => r.status === 'resolved').length

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <AdminPageHeader
        title={`💬 ${title}`}
        sub={historyOnly ? 'Processed support requests' : 'Manage and respond to support requests'}
      />
      <div className="admin-stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="admin-stat-card" style={{ background: '#fef5e4', border: 'none' }}>
          <div className="admin-stat-icon" style={{ background: 'rgba(244,169,64,0.1)', color: T.amber }}><i className="fas fa-clock" /></div>
          <div><div className="admin-stat-value">{pending}</div><div className="admin-stat-label">Pending</div></div>
        </div>
        <div className="admin-stat-card" style={{ background: '#e4f2fd', border: 'none' }}>
          <div className="admin-stat-icon" style={{ background: 'rgba(18,96,160,0.1)', color: '#1260a0' }}><i className="fas fa-spinner" /></div>
          <div><div className="admin-stat-value">{inProgress}</div><div className="admin-stat-label">In Progress</div></div>
        </div>
        <div className="admin-stat-card" style={{ background: '#e8f8f0', border: 'none' }}>
          <div className="admin-stat-icon" style={{ background: 'rgba(76,175,129,0.1)', color: T.sage }}><i className="fas fa-check-circle" /></div>
          <div><div className="admin-stat-value">{resolved}</div><div className="admin-stat-label">Resolved</div></div>
        </div>
      </div>

      {!historyOnly && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {[['', 'All'], ['pending', 'Pending'], ['in_progress', 'In Progress'], ['resolved', 'Resolved']].map(([val, label]) => (
            <button key={val} onClick={() => setFilter(val)}
              className="admin-btn admin-btn-sm"
              style={{ background: filter === val ? T.amber : 'white', color: filter === val ? T.navy : T.slate, border: `1.5px solid ${filter === val ? T.amber : T.border}` }}>
              {label}
            </button>
          ))}
        </div>
      )}

      <div className="admin-card">
        <AdminSectionHeader title={`All ${title}`} count={requests.length} />
        {loading ? <AdminSpin /> : requests.length === 0 ? (
          <AdminEmpty msg="No requests found" icon="fa-headset" />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Person</th><th>Message</th><th>Status</th>
                  <th>Date</th>{!historyOnly && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {requests.map(req => (
                  <tr key={req.id}>
                    <td>
                      <div className="admin-person-cell">
                        <AdminAvatar name={req[nameKey]} size={34} />
                        <span style={{ fontWeight: 600, fontSize: 13 }}>{req[nameKey] || '—'}</span>
                      </div>
                    </td>
                    <td style={{ maxWidth: 280 }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 13, color: T.slate }}>{req.message}</div>
                    </td>
                    <td><AdminBadge text={req.status} variant={req.status === 'resolved' ? 'success' : req.status === 'in_progress' ? 'info' : 'pending'} /></td>
                    <td style={{ fontSize: 12, color: T.slate }}>{req.created_at ? new Date(req.created_at).toLocaleDateString('en-IN') : '—'}</td>
                    {!historyOnly && (
                      <td>
                        <div style={{ display: 'flex', gap: 5 }}>
                          {req.status !== 'resolved' && <button className="admin-btn admin-btn-success admin-btn-sm" onClick={() => update(req.id, 'resolved')}><i className="fas fa-check" /></button>}
                          {req.status !== 'in_progress' && <button className="admin-btn" style={{ padding: '5px 10px', border: 'none', borderRadius: 8, background: '#e4f2fd', color: '#1260a0', cursor: 'pointer', fontSize: 12 }} onClick={() => update(req.id, 'in_progress')}><i className="fas fa-spinner" /></button>}
                          {req.status !== 'pending' && <button className="admin-btn" style={{ padding: '5px 10px', border: 'none', borderRadius: 8, background: '#fef5e4', color: '#8a5a00', cursor: 'pointer', fontSize: 12 }} onClick={() => update(req.id, 'pending')}><i className="fas fa-clock" /></button>}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export function AdminMentorSupportRequest() { return <SupportTable title="Mentor Support Requests" endpoint="/admin/staff-support/" historyEndpoint="/admin/staff-support/history/" historyOnly={false} nameKey="staff_name" /> }
export function AdminMentorSupportHistory() { return <SupportTable title="Mentor Support History" endpoint="/admin/staff-support/" historyEndpoint="/admin/staff-support/history/" historyOnly={true} nameKey="staff_name" /> }
export function AdminCounselorSupportRequest() { return <SupportTable title="Counselor Support Requests" endpoint="/admin/counselor-support/" historyEndpoint="/admin/counselor-support/history/" historyOnly={false} nameKey="counselor_name" /> }
export function AdminCounselorSupportHistory() { return <SupportTable title="Counselor Support History" endpoint="/admin/counselor-support/" historyEndpoint="/admin/counselor-support/history/" historyOnly={true} nameKey="counselor_name" /> }
export function AdminStudentSupportRequest() { return <SupportTable title="Student Support Requests" endpoint="/admin/student-support/" historyEndpoint="/admin/student-support/history/" historyOnly={false} nameKey="student_name" /> }
export function AdminStudentSupportHistory() { return <SupportTable title="Student Support History" endpoint="/admin/student-support/" historyEndpoint="/admin/student-support/history/" historyOnly={true} nameKey="student_name" /> }

// ══════════════════════════════════════════════════════════════════════════════
// BRANCH ATTENDANCE — 3-level drill
// ══════════════════════════════════════════════════════════════════════════════
export function AdminBranchAttendance() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = (params = '') => { setLoading(true); api.get(`/admin/branch-attendance/${params}`).then(r => setData(r.data)).finally(() => setLoading(false)) }
  useEffect(() => { load() }, [])

  if (loading) return <div className="admin-root"><AdminStyles /><AdminSpin /></div>
  if (!data) return <div className="admin-root"><AdminStyles /><AdminSpin /></div>

  const { view_mode } = data

  const Crumb = () => (
    <div className="admin-crumb">
      <button className="admin-crumb-btn" onClick={() => load()}>
        <i className="fas fa-sitemap" style={{ marginRight: 5 }} />All Branches
      </button>
      {(view_mode === 'branch_staff' || view_mode === 'staff_details') && <>
        <span className="admin-crumb-sep">/</span>
        <button className="admin-crumb-btn" onClick={() => load(`?branch=${data.branch_name}`)}>
          <i className="fas fa-building" style={{ marginRight: 5 }} />{data.branch_name}
        </button>
      </>}
      {view_mode === 'staff_details' && <>
        <span className="admin-crumb-sep">/</span>
        <span style={{ color: T.navy, fontWeight: 600 }}>{data.staff?.first_name} {data.staff?.last_name}</span>
      </>}
    </div>
  )

  if (view_mode === 'branches') return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <AdminPageHeader title="🏢 Branch Overview" sub="Select a branch to view staff and student details" />
      <div className="admin-stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          ['Branches', data.total_branches, 'fa-sitemap', T.teal],
          ['Total Staff', data.total_staff, 'fa-user-tie', T.amber],
          ['Active Staff', data.staff_with_batches, 'fa-users', T.sage],
          ['Students', data.total_students, 'fa-user-graduate', T.rose],
        ].map(([l, v, ic, col]) => (
          <div key={l} className="admin-stat-card">
            <div className="admin-stat-icon" style={{ background: `rgba(${col === T.teal ? '46,196,182' : col === T.amber ? '244,169,64' : col === T.sage ? '76,175,129' : '232,72,85'},0.1)`, color: col }}>
              <i className={`fas ${ic}`} />
            </div>
            <div>
              <div className="admin-stat-value">{v ?? 0}</div>
              <div className="admin-stat-label">{l}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="admin-row-grid-2">
        {(data.branches || []).map(branch => {
          const s = data.branch_stats?.[branch] || {}
          return (
            <div key={branch} className="admin-card" onClick={() => load(`?branch=${branch}`)} style={{ cursor: 'pointer', padding: 20, transition: 'all .2s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 48, height: 48, borderRadius: 13, background: `linear-gradient(135deg, ${T.navyMid}, ${T.navyLight})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                  <i className="fas fa-building" style={{ color: T.amber }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, textTransform: 'capitalize', marginBottom: 6 }}>{branch}</div>
                  <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                    <AdminBadge text={`${s.staff_count || 0} staff`} variant="info" />
                    <AdminBadge text={`${s.staff_with_batches || 0} active`} variant="teal" />
                  </div>
                </div>
                <i className="fas fa-chevron-right" style={{ color: T.slateLight, fontSize: 12 }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )

  if (view_mode === 'branch_staff') return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <Crumb />
      <AdminPageHeader title={`🏢 ${data.branch_name} — Staff`} sub="Click a staff member to view their students' details" />
      <div className="admin-row-grid-2">
        {(data.attendance_data || []).map(d => (
          <div key={d.staff.id} className="admin-card" onClick={() => load(`?branch=${data.branch_name}&staff_id=${d.staff.id}`)} style={{ cursor: 'pointer', padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <AdminAvatar name={d.staff.first_name} size={44} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14 }}>{d.staff.first_name} {d.staff.last_name}</div>
                <div style={{ fontSize: 12, color: T.slate }}>{d.staff.designation}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700, fontSize: 18, fontFamily: "'Playfair Display'" }}>{d.batch_count || 0}</div>
                <div style={{ fontSize: 11, color: T.slate }}>batches</div>
              </div>
            </div>
          </div>
        ))}
        {(data.attendance_data || []).length === 0 && <AdminEmpty msg="No active staff found" icon="fa-user-slash" />}
      </div>
    </div>
  )

  if (view_mode === 'staff_details') {
    return <StaffDetailsView staff={data.staff || {}} students={data.student_details || []} data={data} onBack={() => load(`?branch=${data.branch_name}`)} />
  }

  return <div className="admin-root"><AdminStyles /><AdminSpin /></div>
}

function StaffDetailsView({ staff, students, data, onBack }) {
  const [tab, setTab] = useState('students')
  const tabs = [
    { id: 'students', label: 'Students', icon: 'fa-users' },
    { id: 'attendance', label: 'Attendance', icon: 'fa-calendar-check' },
    { id: 'tests', label: 'Test Results', icon: 'fa-file-alt' },
    { id: 'progress', label: 'Session Progress', icon: 'fa-chart-line' },
    { id: 'leaves', label: 'Leave', icon: 'fa-calendar-minus' },
    { id: 'support', label: 'Support', icon: 'fa-headset' },
  ]

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <div className="admin-crumb">
        <button className="admin-crumb-btn" onClick={() => window.location.reload()}><i className="fas fa-sitemap" style={{ marginRight: 5 }} />All Branches</button>
        <span className="admin-crumb-sep">/</span>
        <button className="admin-crumb-btn" onClick={onBack}><i className="fas fa-building" style={{ marginRight: 5 }} />{staff.branch}</button>
        <span className="admin-crumb-sep">/</span>
        <span style={{ color: T.navy, fontWeight: 600 }}>{staff.first_name} {staff.last_name}</span>
      </div>

      {/* Staff card */}
      <div className="admin-card" style={{ padding: '20px 24px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <AdminAvatar name={staff.first_name} size={56} />
        <div style={{ flex: 1 }}>
          <h4 style={{ margin: '0 0 6px', fontFamily: "'Playfair Display'" }}>{staff.first_name} {staff.last_name}</h4>
          <div style={{ display: 'flex', gap: 16, fontSize: 13, color: T.slate, flexWrap: 'wrap' }}>
            <span><i className="fas fa-id-card" style={{ marginRight: 6 }} />{staff.staff_id}</span>
            <span><i className="fas fa-building" style={{ marginRight: 6 }} />{staff.branch}</span>
            <span><i className="fas fa-briefcase" style={{ marginRight: 6 }} />{staff.designation}</span>
            <span><i className="fas fa-envelope" style={{ marginRight: 6 }} />{staff.email}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {[['Batches', data.total_batches], ['Students', data.total_students], ['Sessions', data.total_sessions]].map(([l, v]) => (
            <div key={l} style={{ textAlign: 'center', background: T.white, borderRadius: 10, padding: '10px 18px', border: `1px solid ${T.border}` }}>
              <div style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Playfair Display'" }}>{v || 0}</div>
              <div style={{ fontSize: 11, color: T.slate }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: `2px solid ${T.border}`, marginBottom: 20, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {tabs.map(t => (
          <button key={t.id} className={`admin-tab ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            <i className={`fas ${t.icon}`} style={{ marginRight: 6 }} />{t.label}
          </button>
        ))}
      </div>

      {/* Students Tab */}
      {tab === 'students' && (
        <div className="admin-row-grid-2">
          {students.length === 0 ? <AdminEmpty msg="No students found" icon="fa-user-slash" /> : students.map(si => (
            <div key={si.student.id} className="admin-card" style={{ padding: 18 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <AdminAvatar name={si.student.first_name} size={44} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{si.student.first_name} {si.student.last_name}</div>
                  <div style={{ fontSize: 12, color: T.slate, marginBottom: 10 }}>{si.student.student_id} · {si.student.course}</div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <AdminBadge text={`${si.attendance_present}/${si.attendance_total} Present`} variant="teal" />
                    <AdminBadge text={`${si.test_count} Tests`} variant="info" />
                    <AdminBadge text={`${si.average_score || 0}% Avg`} variant="warning" />
                    <AdminBadge text={`${si.progress_percentage || 0}% Progress`} variant="primary" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Attendance Tab */}
      {tab === 'attendance' && (
        <div className="admin-card">
          <AdminSectionHeader title="Attendance Records" />
          {students.map(si => (
            <div key={si.student.id} style={{ padding: '16px 22px', borderBottom: `1px solid ${T.border}` }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>
                {si.student.first_name} {si.student.last_name} <span style={{ color: T.slate, fontWeight: 400, fontSize: 12 }}>({si.student.student_id})</span>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead><tr><th>Date</th><th>Status</th><th>Batch</th><th>Marked By</th></tr></thead>
                  <tbody>
                    {si.attendance_records?.length === 0
                      ? <tr><td colSpan={4} style={{ textAlign: 'center', color: T.slate }}>No records</td></tr>
                      : si.attendance_records?.map((a, i) => (
                        <tr key={i}>
                          <td style={{ fontSize: 12 }}>{a.date}</td>
                          <td><AdminBadge text={a.status} variant={a.status === 'Present' ? 'success' : 'danger'} /></td>
                          <td style={{ fontSize: 12 }}>{a.batch_number}</td>
                          <td style={{ fontSize: 12, color: T.slate }}>{a.marked_by}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Test Results Tab */}
      {tab === 'tests' && (
        <div className="admin-card">
          <AdminSectionHeader title="Test Results" />
          {students.every(si => !si.test_results?.length)
            ? <AdminEmpty msg="No test results found" icon="fa-file-alt" />
            : students.map(si => si.test_results?.length > 0 && (
              <div key={si.student.id} style={{ padding: '16px 22px', borderBottom: `1px solid ${T.border}` }}>
                <div style={{ fontWeight: 600, marginBottom: 10 }}>{si.student.first_name} {si.student.last_name}</div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="admin-table">
                    <thead><tr><th>Test</th><th>Date</th><th>Score</th><th>Percentage</th><th>Result</th></tr></thead>
                    <tbody>
                      {si.test_results.map((t, i) => (
                        <tr key={i}>
                          <td style={{ fontWeight: 500 }}>{t.test_name}</td>
                          <td style={{ fontSize: 12 }}>{t.submitted_at}</td>
                          <td>{t.score}</td>
                          <td>{t.percentage?.toFixed(1)}%</td>
                          <td><AdminBadge text={t.percentage >= 50 ? 'Pass' : 'Fail'} variant={t.percentage >= 50 ? 'success' : 'danger'} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Session Progress Tab */}
      {tab === 'progress' && (
        <div className="admin-card">
          <AdminSectionHeader title="Session Progress" />
          {students.length === 0 ? (
            <AdminEmpty msg="No session progress data found" icon="fa-chart-line" />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Completed</th>
                    <th>Total</th>
                    <th>Progress</th>
                    <th>Doubts</th>
                    <th>Resolved</th>
                    <th>Last Activity</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((si, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: 600 }}>{si.student.first_name} {si.student.last_name}</td>
                      <td style={{ fontSize: 12 }}>{si.sessions_completed || 0}</td>
                      <td style={{ fontSize: 12 }}>{si.total_sessions || 0}</td>
                      <td style={{ minWidth: 120 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ flex: 1, background: '#e9ecef', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${si.progress_percentage || 0}%`, background: T.sage, borderRadius: 4 }} />
                          </div>
                          <span style={{ fontSize: 12, fontWeight: 600 }}>{si.progress_percentage || 0}%</span>
                        </div>
                      </td>
                      <td><AdminBadge text={si.doubts_count || 0} variant="warning" /></td>
                      <td><AdminBadge text={si.resolved_doubts || 0} variant="success" /></td>
                      <td style={{ fontSize: 11, color: T.slate }}>{si.last_activity ? new Date(si.last_activity).toLocaleDateString() : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Leave Tab */}
      {tab === 'leaves' && (
        <div className="admin-card">
          <AdminSectionHeader title="Leave Requests" />
          {students.every(si => !si.leave_requests?.length)
            ? <AdminEmpty msg="No leave requests found" icon="fa-calendar-times" />
            : students.map(si => si.leave_requests?.length > 0 && (
              <div key={si.student.id} style={{ padding: '16px 22px', borderBottom: `1px solid ${T.border}` }}>
                <div style={{ fontWeight: 600, marginBottom: 10 }}>{si.student.first_name} {si.student.last_name}</div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="admin-table">
                    <thead><tr><th>Type</th><th>From</th><th>To</th><th>Status</th><th>Reason</th></tr></thead>
                    <tbody>
                      {si.leave_requests.map((l, i) => (
                        <tr key={i}>
                          <td>{l.leave_type}</td>
                          <td style={{ fontSize: 12 }}>{l.start_date}</td>
                          <td style={{ fontSize: 12 }}>{l.end_date}</td>
                          <td><AdminBadge text={l.status} variant={l.status === 'approved' ? 'success' : l.status === 'rejected' ? 'danger' : 'pending'} /></td>
                          <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 12, color: T.slate }}>{l.reason}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Support Tab */}
      {tab === 'support' && (
        <div className="admin-card">
          <AdminSectionHeader title="Support Requests" />
          {students.every(si => !si.support_requests?.length)
            ? <AdminEmpty msg="No support requests found" icon="fa-headset" />
            : students.map(si => si.support_requests?.length > 0 && (
              <div key={si.student.id} style={{ padding: '16px 22px', borderBottom: `1px solid ${T.border}` }}>
                <div style={{ fontWeight: 600, marginBottom: 10 }}>{si.student.first_name} {si.student.last_name}</div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="admin-table">
                    <thead><tr><th>Message</th><th>Status</th><th>Date</th></tr></thead>
                    <tbody>
                      {si.support_requests.map((s, i) => (
                        <tr key={i}>
                          <td style={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: 13 }}>{s.message}</td>
                          <td><AdminBadge text={s.status} variant={s.status === 'resolved' ? 'success' : s.status === 'in_progress' ? 'info' : 'pending'} /></td>
                          <td style={{ fontSize: 12, color: T.slate }}>{s.created_at}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}



// ══════════════════════════════════════════════════════════════════════════════
// MATERIALS OVERVIEW - 3-level drill (Branch → Staff → Materials)
// ══════════════════════════════════════════════════════════════════════════════
export function AdminMaterialsOverview() {
  const [branches, setBranches] = useState([])
  const [selectedBranch, setSelectedBranch] = useState('')
  const [staffMembers, setStaffMembers] = useState([])
  const [selectedStaff, setSelectedStaff] = useState(null)
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState('branches') // branches, staff, materials

  useEffect(() => {
    api.get('/admin/materials-overview/').then(r => setBranches(r.data.branches || []))
  }, [])

  const selectBranch = async (branch) => {
    setSelectedBranch(branch)
    setViewMode('staff')
    setLoading(true)
    try {
      const r = await api.get(`/admin/materials-overview/?branch=${branch}`)
      setStaffMembers(r.data.staff_members || [])
    } catch {
      toast.error("Failed to load staff data")
    } finally {
      setLoading(false)
    }
  }

  const selectStaff = async (staff) => {
    setSelectedStaff(staff)
    setViewMode('materials')
    setLoading(true)
    try {
      const r = await api.get(`/admin/materials-overview/?branch=${selectedBranch}&staff_id=${staff.id}`)
      setMaterials(r.data.materials || [])
    } catch {
      toast.error("Failed to load materials")
    } finally {
      setLoading(false)
    }
  }

  const goBackToStaff = () => {
    setViewMode('staff')
    setSelectedStaff(null)
    setMaterials([])
  }

  const goBackToBranches = () => {
    setViewMode('branches')
    setSelectedBranch('')
    setSelectedStaff(null)
    setStaffMembers([])
    setMaterials([])
  }

  const fileIcon = url => {
    if (!url) return 'fa-file-alt'
    if (url.includes('.pdf')) return 'fa-file-pdf'
    if (url.includes('.doc')) return 'fa-file-word'
    if (url.includes('.ppt')) return 'fa-file-powerpoint'
    if (url.includes('.xls')) return 'fa-file-excel'
    return 'fa-file-alt'
  }

  // Breadcrumb navigation
  const Crumb = () => (
    <div className="admin-crumb">
      <button className="admin-crumb-btn" onClick={goBackToBranches}>
        <i className="fas fa-sitemap" style={{ marginRight: 5 }} />All Branches
      </button>
      {viewMode !== 'branches' && (
        <>
          <span className="admin-crumb-sep">/</span>
          <button className="admin-crumb-btn" onClick={goBackToStaff}>
            <i className="fas fa-building" style={{ marginRight: 5 }} />{selectedBranch}
          </button>
        </>
      )}
      {viewMode === 'materials' && selectedStaff && (
        <>
          <span className="admin-crumb-sep">/</span>
          <span style={{ color: T.navy, fontWeight: 600 }}>
            {selectedStaff.first_name} {selectedStaff.last_name || ''}
          </span>
        </>
      )}
    </div>
  )

  // LEVEL 1: Branches View
  if (viewMode === 'branches') {
    return (
      <div className="admin-root admin-fade">
        <AdminStyles />
        <AdminPageHeader title="🏢 Study Materials" sub="Select a branch to view staff and materials" />

        <div className="admin-card" style={{ padding: '20px 22px' }}>
          <p style={{ color: T.slate, fontSize: 13, marginBottom: 14, fontWeight: 500 }}>Select a branch:</p>
          <div className="admin-row-grid-2">
            {branches.map(branch => (
              <div
                key={branch}
                onClick={() => selectBranch(branch)}
                className="admin-card"
                style={{
                  cursor: 'pointer',
                  padding: 20,
                  transition: 'all 0.2s ease',
                  border: `1px solid ${T.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = T.amber}
                onMouseLeave={e => e.currentTarget.style.borderColor = T.border}
              >
                <div style={{ width: 48, height: 48, borderRadius: 13, background: `linear-gradient(135deg, ${T.navyMid}, ${T.navyLight})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
                  <i className="fas fa-building" style={{ color: T.amber }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, textTransform: 'capitalize', marginBottom: 6 }}>{branch}</div>
                  <AdminBadge text="Click to view staff" variant="info" />
                </div>
                <i className="fas fa-chevron-right" style={{ color: T.slateLight, fontSize: 12 }} />
              </div>
            ))}
          </div>
          {branches.length === 0 && <AdminEmpty msg="No branches found" icon="fa-building" />}
        </div>
      </div>
    )
  }

  // LEVEL 2: Staff View
  if (viewMode === 'staff') {
    return (
      <div className="admin-root admin-fade">
        <AdminStyles />
        <Crumb />
        <AdminPageHeader title={`👨‍🏫 Staff - ${selectedBranch} Branch`} sub="Click on a staff member to view their uploaded materials" />

        <div className="admin-row-grid-2">
          {loading ? (
            <AdminSpin />
          ) : staffMembers.length === 0 ? (
            <div className="admin-card" style={{ padding: 40, textAlign: 'center', gridColumn: '1/-1' }}>
              <AdminEmpty msg="No staff members found in this branch" icon="fa-user-slash" />
            </div>
          ) : (
            staffMembers.map(staff => (
              <div
                key={staff.id}
                onClick={() => selectStaff(staff)}
                className="admin-card"
                style={{
                  cursor: 'pointer',
                  padding: 20,
                  transition: 'all 0.2s ease',
                  border: `1px solid ${T.border}`,
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = T.amber}
                onMouseLeave={e => e.currentTarget.style.borderColor = T.border}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <AdminAvatar name={staff.first_name} size={50} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{staff.first_name} {staff.last_name || ''}</div>
                    <div style={{ fontSize: 12, color: T.slate, marginTop: 4 }}>{staff.designation}</div>
                    <div style={{ fontSize: 11, color: T.slateLight, marginTop: 2 }}>{staff.email}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <AdminBadge text={`${staff.material_count || 0} Materials`} variant={staff.material_count ? 'teal' : 'default'} />
                    <i className="fas fa-chevron-right" style={{ color: T.slateLight, marginTop: 8, display: 'block' }} />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    )
  }

  // LEVEL 3: Materials View
  if (viewMode === 'materials') {
    return (
      <div className="admin-root admin-fade">
        <AdminStyles />
        <Crumb />

        {/* Staff Header */}
        <div className="admin-card" style={{ marginBottom: 20, padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <AdminAvatar name={selectedStaff?.first_name} size={56} />
            <div>
              <h4 style={{ margin: 0, fontFamily: "'Playfair Display'" }}>
                {selectedStaff?.first_name} {selectedStaff?.last_name || ''}
              </h4>
              <div style={{ fontSize: 13, color: T.slate, marginTop: 4 }}>
                {selectedStaff?.designation} • {selectedStaff?.email}
              </div>
            </div>
          </div>
        </div>

        <AdminPageHeader
          title={`📚 Materials by ${selectedStaff?.first_name} ${selectedStaff?.last_name || ''}`}
          sub={`Branch: ${selectedBranch}`}
        />

        <div className="admin-card">
          <AdminSectionHeader title="Uploaded Materials" count={materials.length} />
          {loading ? (
            <AdminSpin />
          ) : materials.length === 0 ? (
            <AdminEmpty msg="No materials uploaded by this staff member" icon="fa-folder-open" />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Batch</th>
                    <th>Description</th>
                    <th>Uploaded Date</th>
                    <th>Download</th>
                  </tr>
                </thead>
                <tbody>
                  {materials.map((m, i) => (
                    <tr key={m.id || i}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 34, height: 34, borderRadius: 8, background: `linear-gradient(135deg, ${T.rose}, ${T.rose}cc)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <i className={`fas ${fileIcon(m.file)}`} style={{ color: 'white', fontSize: 13 }} />
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13 }}>{m.title}</div>
                          </div>
                        </div>
                      </td>
                      <td><AdminBadge text={m.batch_number || '—'} variant="info" /></td>
                      <td style={{ fontSize: 12, color: T.slate, maxWidth: 250 }}>{m.description || '—'}</td>
                      <td style={{ fontSize: 12, color: T.slate }}>{m.uploaded_at ? new Date(m.uploaded_at).toLocaleDateString('en-IN') : '—'}</td>
                      <td>
                        {m.file
                          ? <a href={m.file} target="_blank" rel="noreferrer" className="admin-btn admin-btn-ghost admin-btn-sm"><i className="fas fa-download" /> Download</a>
                          : <span style={{ color: T.slateLight, fontSize: 12 }}>—</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    )
  }

  return null
}

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN COMPLETED STUDENTS - All branches (Using Admin Components)
// ══════════════════════════════════════════════════════════════════════════════
export function CompletedStudents() {
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Filter states
  const [filters, setFilters] = useState({
    branch: '',
    batch: '',
    course: '',
    dateFrom: '',
    dateTo: '',
    search: ''
  })

  // Statistics
  const [stats, setStats] = useState({
    totalGraduates: 0,
    totalSessions: 0,
    totalBatches: 0,
    totalBranches: 0
  })

  // Available filter options
  const [branches, setBranches] = useState([])
  const [batches, setBatches] = useState([])
  const [courses, setCourses] = useState([])

  useEffect(() => {
    loadCompletedStudents()
  }, [])

  // Function to fetch attendance for a single student
  const fetchStudentAttendance = async (studentId) => {
    try {
      const response = await api.get(`/attendance/?student=${studentId}`)
      const records = response.data.results || response.data || []
      const present = records.filter(r => r.status === 'Present' || r.status === 'present').length
      const total = records.length
      const percentage = total > 0 ? Math.round((present / total) * 100) : 0
      return { attendance_percentage: percentage, present_count: present, total_attendance: total }
    } catch (err) {
      console.error(`Error fetching attendance for student ${studentId}:`, err)
      return { attendance_percentage: 0, present_count: 0, total_attendance: 0 }
    }
  }

  // Function to fetch test scores for a student
  const fetchStudentTestScores = async (studentId) => {
    try {
      const response = await api.get(`/test-results/?student=${studentId}`)
      const results = response.data.results || response.data || []
      if (results.length === 0) return 0
      const totalPercentage = results.reduce((sum, t) => sum + (t.percentage || 0), 0)
      return Math.round(totalPercentage / results.length)
    } catch (err) {
      console.error(`Error fetching test scores for student ${studentId}:`, err)
      return 0
    }
  }

  const loadCompletedStudents = async () => {
    setLoading(true)
    try {
      const response = await api.get(`/completed-students/`)
      let data = response.data.results || response.data || []

      // Fetch attendance and test scores for each student
      const studentsWithData = await Promise.all(
        data.map(async (student) => {
          const [attendance, avgScore] = await Promise.all([
            fetchStudentAttendance(student.id),
            fetchStudentTestScores(student.id)
          ])

          return {
            ...student,
            attendance_percentage: attendance.attendance_percentage,
            present_count: attendance.present_count,
            total_attendance: attendance.total_attendance,
            average_test_score: avgScore
          }
        })
      )

      setStudents(studentsWithData)

      const uniqueBranches = [...new Set(studentsWithData.map(s => s.branch).filter(Boolean))]
      const uniqueBatches = [...new Set(studentsWithData.map(s => s.batch_number).filter(Boolean))]
      const uniqueCourses = [...new Set(studentsWithData.map(s => s.course_name || s.course).filter(Boolean))]

      setBranches(uniqueBranches)
      setBatches(uniqueBatches)
      setCourses(uniqueCourses)

      const totalSessions = studentsWithData.reduce((sum, s) => sum + (s.completed_sessions_count || s.total_sessions || 0), 0)
      setStats({
        totalGraduates: studentsWithData.length,
        totalSessions: totalSessions,
        totalBatches: uniqueBatches.length,
        totalBranches: uniqueBranches.length
      })

      applyFilters(studentsWithData, filters)
    } catch (err) {
      console.error("Error loading completed students:", err)
      toast.error("Failed to load completed students")
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = (data, currentFilters) => {
    let filtered = [...data]

    if (currentFilters.branch) {
      filtered = filtered.filter(s => s.branch === currentFilters.branch)
    }
    if (currentFilters.batch) {
      filtered = filtered.filter(s => s.batch_number === currentFilters.batch)
    }
    if (currentFilters.course) {
      filtered = filtered.filter(s => (s.course_name || s.course) === currentFilters.course)
    }
    if (currentFilters.dateFrom) {
      filtered = filtered.filter(s => new Date(s.completion_date) >= new Date(currentFilters.dateFrom))
    }
    if (currentFilters.dateTo) {
      filtered = filtered.filter(s => new Date(s.completion_date) <= new Date(currentFilters.dateTo))
    }
    if (currentFilters.search) {
      const searchLower = currentFilters.search.toLowerCase()
      filtered = filtered.filter(s =>
        `${s.first_name} ${s.last_name}`.toLowerCase().includes(searchLower) ||
        s.student_id?.toLowerCase().includes(searchLower) ||
        (s.course_name || s.course)?.toLowerCase().includes(searchLower) ||
        s.batch_number?.toLowerCase().includes(searchLower) ||
        s.branch?.toLowerCase().includes(searchLower) ||
        s.faculty_name?.toLowerCase().includes(searchLower)
      )
    }

    setFilteredStudents(filtered)
    setCurrentPage(1)
  }

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    applyFilters(students, newFilters)
  }

  const clearFilters = () => {
    const resetFilters = { branch: '', batch: '', course: '', dateFrom: '', dateTo: '', search: '' }
    setFilters(resetFilters)
    applyFilters(students, resetFilters)
  }

  const downloadReport = async (studentId, studentName) => {
    try {
      toast.loading(`Downloading report for ${studentName}…`, { id: 'dl' })

      const token = localStorage.getItem('access')
        || localStorage.getItem('token')
        || localStorage.getItem('accessToken')
        || ''

      const res = await fetch(`${API_ORIGIN}/api/completed-students/${studentId}/report/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })

      if (!res.ok) throw new Error(`Server error ${res.status}`)

      const blob = await res.blob()
      const disposition = res.headers.get('Content-Disposition') || ''
      const match = disposition.match(/filename="?([^";\n]+)"?/)
      const filename = match ? match[1] : `${studentName.replace(/\s+/g, '_')}_Report.pdf`

      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)

      toast.success('Report downloaded!', { id: 'dl' })
    } catch (err) {
      console.error('Download error:', err)
      toast.error('Failed to download report.', { id: 'dl' })
    }
  }

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage)
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page)
    }
  }

  const calculateDuration = (startDate, endDate) => {
    if (!startDate || !endDate) return '—'
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end - start)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return `${diffDays}d`
  }

  const getSessionPercentage = (completed, total) => {
    if (!total || total === 0) return 0
    return Math.round((completed / total) * 100)
  }

  if (loading) {
    return (
      <div className="admin-root admin-fade">
        <AdminStyles />
        <AdminSpin />
      </div>
    )
  }

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />

      <AdminPageHeader
        title="🎓 Completed Students - All Branches"
        sub="Students who have successfully completed their courses across all branches"
      />

      {/* Statistics Cards */}
      <div className="admin-stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: 'rgba(76,175,129,0.1)', color: T.sage }}>
            <i className="fas fa-graduation-cap" />
          </div>
          <div>
            <div className="admin-stat-value">{stats.totalGraduates}</div>
            <div className="admin-stat-label">Total Graduates</div>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: 'rgba(244,169,64,0.1)', color: T.amber }}>
            <i className="fas fa-layer-group" />
          </div>
          <div>
            <div className="admin-stat-value">{stats.totalBatches}</div>
            <div className="admin-stat-label">Batches</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: 'rgba(15,27,45,0.1)', color: T.navy }}>
            <i className="fas fa-building" />
          </div>
          <div>
            <div className="admin-stat-value">{stats.totalBranches}</div>
            <div className="admin-stat-label">Branches</div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="admin-card" style={{ marginBottom: 20 }}>
        <div style={{ padding: '12px 16px', background: '#f8fafc', borderBottom: `1px solid ${T.border}`, display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <input
            className="admin-input"
            style={{ padding: '6px 10px', fontSize: '12px', width: '200px' }}
            placeholder="🔍 Search by name, ID, staff..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
          <select
            className="admin-select"
            style={{ padding: '6px 10px', fontSize: '12px', width: '130px' }}
            value={filters.branch}
            onChange={(e) => handleFilterChange('branch', e.target.value)}
          >
            <option value="">All Branches</option>
            {branches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <select
            className="admin-select"
            style={{ padding: '6px 10px', fontSize: '12px', width: '130px' }}
            value={filters.batch}
            onChange={(e) => handleFilterChange('batch', e.target.value)}
          >
            <option value="">All Batches</option>
            {batches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <select
            className="admin-select"
            style={{ padding: '6px 10px', fontSize: '12px', width: '130px' }}
            value={filters.course}
            onChange={(e) => handleFilterChange('course', e.target.value)}
          >
            <option value="">All Courses</option>
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input
            type="date"
            className="admin-input"
            style={{ padding: '6px 10px', fontSize: '12px', width: '130px' }}
            value={filters.dateFrom}
            onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
          />
          <span style={{ fontSize: '12px', color: T.slate }}>to</span>
          <input
            type="date"
            className="admin-input"
            style={{ padding: '6px 10px', fontSize: '12px', width: '130px' }}
            value={filters.dateTo}
            onChange={(e) => handleFilterChange('dateTo', e.target.value)}
          />
          <button
            className="admin-btn admin-btn-sm admin-btn-ghost"
            onClick={clearFilters}
            style={{ padding: '6px 12px', fontSize: '12px' }}
          >
            <i className="fas fa-times" /> Clear
          </button>
        </div>
      </div>

      {/* Completed Students Table */}
      <div className="admin-card">
        <div className="admin-card-header" style={{ background: `linear-gradient(135deg, ${T.sage}, ${T.sage}cc)`, color: 'white' }}>
          <h5 style={{ color: 'white', margin: 0 }}>
            <i className="fas fa-graduation-cap" style={{ marginRight: 8 }} /> Graduated Students - All Branches
          </h5>
          <AdminBadge text={`${filteredStudents.length} Records`} variant="success" />
        </div>

        {filteredStudents.length === 0 ? (
          <div style={{ padding: 60, textAlign: 'center' }}>
            <i className="fas fa-graduation-cap" style={{ fontSize: 48, color: T.slate, marginBottom: 16, opacity: 0.3 }} />
            <h4 style={{ color: T.slate }}>No completed students found</h4>
            <p style={{ color: T.slateLight }}>Try adjusting your filters or check back later.</p>
          </div>
        ) : (
          <>
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr style={{ background: `linear-gradient(135deg, ${T.navy}, ${T.navyMid})`, color: 'white' }}>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '40px' }}>#</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'left', width: '130px' }}>Student</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '90px' }}>Student ID</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '100px' }}>Staff Name</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '80px' }}>Batch</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'left', width: '100px' }}>Course</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '80px' }}>Sessions</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '70px' }}>Duration</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '85px' }}>Completed</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '100px' }}>Attendance</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '70px' }}>Avg Score</th>
                    <th style={{ padding: '10px 8px', color: 'white', fontSize: '11px', fontWeight: 600, textAlign: 'center', width: '70px' }}>Report</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedStudents.map((x, idx) => {
                    const globalIndex = (currentPage - 1) * itemsPerPage + idx + 1
                    const attendancePercentage = x.attendance_percentage || 0
                    const avgScore = x.average_test_score || 0
                    const completedSessions = x.completed_sessions_count || x.sessions_completed || 0
                    const totalSessions = x.total_sessions_count || x.total_sessions || 0
                    const sessionPercentage = getSessionPercentage(completedSessions, totalSessions)
                    const staffName = x.faculty_name || x.graduated_from_trainer_name || x.trainer_name || '—'

                    return (
                      <tr key={x.id} style={{ borderBottom: `1px solid ${T.border}` }}>
                        <td style={{ padding: '10px 8px', fontSize: '12px', color: T.slate, textAlign: 'center' }}>{globalIndex}</td>
                        <td style={{ padding: '10px 8px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <AdminAvatar name={x.first_name} size={28} />
                            <div>
                              <div style={{ fontWeight: 600, fontSize: '12px' }}>{x.first_name} {x.last_name || ''}</div>
                              <div style={{ fontSize: '9px', color: T.slate }}>{x.email?.split('@')[0] || '—'}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}><AdminBadge text={x.student_id} variant="info" /></td>
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}>
                          <AdminBadge text={staffName} variant="primary" />
                        </td>
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}><AdminBadge text={x.batch_number} variant="default" /></td>
                        <td style={{ padding: '10px 8px', fontSize: '11px' }}>
                          <div><strong>{x.course_name || x.course || '—'}</strong></div>
                          <div style={{ fontSize: '9px', color: T.slate, marginTop: 2 }}>{x.branch || '—'}</div>
                        </td>
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <div style={{ width: '50px', background: '#e9ecef', borderRadius: '4px', height: '4px' }}>
                              <div style={{ height: '100%', width: `${sessionPercentage}%`, background: T.sage, borderRadius: '4px' }} />
                            </div>
                            <span style={{ fontSize: '10px' }}>{completedSessions}/{totalSessions}</span>
                          </div>
                        </td>
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}>{calculateDuration(x.batch_start_date, x.batch_end_date)}</td>
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}>
                          <AdminBadge text={new Date(x.completion_date).toLocaleDateString('en-IN')} variant="success" />
                        </td>

                        {/* UPDATED ATTENDANCE COLUMN - Shows detailed attendance */}
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}>
                          {attendancePercentage > 0 ? (
                            <div>
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                                <div style={{ width: '60px', background: '#e9ecef', borderRadius: '4px', height: '6px' }}>
                                  <div style={{
                                    height: '100%',
                                    width: `${attendancePercentage}%`,
                                    background: attendancePercentage >= 75 ? T.sage : attendancePercentage >= 60 ? T.amber : T.rose,
                                    borderRadius: '4px'
                                  }} />
                                </div>
                                <span style={{ fontSize: '11px', fontWeight: 600 }}>{attendancePercentage}%</span>
                              </div>
                              <div style={{ fontSize: '9px', color: T.slate }}>
                                ({x.present_count || 0}/{x.total_attendance || 0} days)
                              </div>
                            </div>
                          ) : (
                            <AdminBadge text="Not Marked" variant="warning" />
                          )}
                        </td>

                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}>
                          <AdminBadge
                            text={`${avgScore}%`}
                            variant={avgScore >= 70 ? 'success' : avgScore >= 50 ? 'warning' : 'danger'}
                          />
                        </td>
                        <td style={{ padding: '10px 8px', textAlign: 'center' }}>
                          <button
                            className="admin-btn admin-btn-success admin-btn-sm"
                            onClick={() => downloadReport(x.id, `${x.first_name} ${x.last_name || ''}`)}
                            title="Download Completion Report"
                            style={{ padding: '4px 8px', fontSize: '10px' }}
                          >
                            <i className="fas fa-download" /> Report
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '12px', gap: '4px', flexWrap: 'wrap' }}>
                <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => goToPage(1)} disabled={currentPage === 1} style={{ padding: '4px 8px' }}>
                  <i className="fas fa-angle-double-left" />
                </button>
                <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} style={{ padding: '4px 8px' }}>
                  <i className="fas fa-angle-left" />
                </button>

                {[...Array(Math.min(5, totalPages))].map((_, i) => {
                  let pageNum
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }
                  return (
                    <button
                      key={pageNum}
                      className={`admin-btn ${currentPage === pageNum ? 'admin-btn-primary' : 'admin-btn-ghost'} admin-btn-sm`}
                      onClick={() => goToPage(pageNum)}
                      style={{ padding: '4px 8px', minWidth: '28px' }}
                    >
                      {pageNum}
                    </button>
                  )
                })}

                <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: '4px 8px' }}>
                  <i className="fas fa-angle-right" />
                </button>
                <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => goToPage(totalPages)} disabled={currentPage === totalPages} style={{ padding: '4px 8px' }}>
                  <i className="fas fa-angle-double-right" />
                </button>
              </div>
            )}

            <div style={{ padding: '8px 16px', borderTop: `1px solid ${T.border}`, fontSize: '11px', color: T.slate, textAlign: 'center' }}>
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredStudents.length)} of {filteredStudents.length} entries
            </div>
          </>
        )}
      </div>
    </div>
  )
}


export function AssignedStudents() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [feeModal, setFeeModal] = useState(null)
  const [feeData, setFeeData] = useState(null)
  const [payForm, setPayForm] = useState({ amount: '', payment_mode: 'cash', transaction_id: '' })
  const [screenshot, setScreenshot] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api.get('/students/').then(r => setStudents((r.data.results || r.data).filter(x => x.assigned_staff))).finally(() => setLoading(false))
  }, [])

  const filtered = students.filter(x => `${x.first_name} ${x.last_name} ${x.student_id}`.toLowerCase().includes(search.toLowerCase()))

  const openFeeModal = async (student) => {
    try {
      const r = await api.get('/fees/')
      const fees = r.data.results || r.data || []
      const fee = fees.find(f => f.student_id === student.student_id)
      if (!fee) return toast.error('No fee record found for this student')
      setFeeData(fee)
      setFeeModal(student)
      setPayForm({ amount: '', payment_mode: 'cash', transaction_id: '' })
      setScreenshot(null)
    } catch { toast.error('Failed to load fee data') }
  }

  const handlePay = async () => {
    if (!payForm.amount || parseFloat(payForm.amount) <= 0) return toast.error('Enter valid amount')
    if (parseFloat(payForm.amount) > parseFloat(feeData.balance)) return toast.error(`Amount exceeds balance of ₹${feeData.balance}`)
    if (payForm.payment_mode !== 'cash' && !payForm.transaction_id.trim()) return toast.error('Transaction ID is required')
    if (payForm.payment_mode !== 'cash' && !screenshot) return toast.error('Payment screenshot is required')

    setSaving(true)
    try {
      const fd = new FormData()
      fd.append('amount', payForm.amount)
      fd.append('payment_mode', payForm.payment_mode)
      fd.append('notes', payForm.transaction_id)
      if (screenshot) fd.append('screenshot', screenshot)

      await api.post(`/fees/${feeData.id}/request/`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      toast.success('Payment request sent to admin for approval!')
      setFeeModal(null)
      setFeeData(null)
      setScreenshot(null)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Request failed')
    } finally { setSaving(false) }
  }

  const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <AdminPageHeader title="👤 Assigned Students" sub="Students currently assigned to trainers" />
      <div className="admin-card">
        <div className="admin-card-header" style={{ justifyContent: 'space-between' }}>
          <h5>Assigned ({filtered.length})</h5>
          <input className="admin-input" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 220 }} />
        </div>
        {loading ? <AdminSpin /> : filtered.length === 0 ? (
          <AdminEmpty msg="No assigned students" icon="fa-user-slash" />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Course</th>
                  <th>Branch</th>
                  <th>Trainer</th>
                  <th>Batch</th>
                  <th>Fee Payment</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((x, i) => (
                  <tr key={x.id}>
                    <td style={{ color: T.slate, fontSize: 12 }}>{i + 1}</td>
                    <td>
                      <div className="admin-person-cell">
                        <AdminAvatar name={x.first_name} size={34} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{x.first_name} {x.last_name}</div>
                          <div style={{ fontSize: 11, color: T.slate }}>{x.student_id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: 13 }}>{x.course}</td>
                    <td><AdminBadge text={x.branch} variant="info" /></td>
                    <td><AdminBadge text={x.assigned_staff_name || '—'} variant="teal" /></td>
                    <td style={{ fontSize: 12 }}>{x.assigned_batch_number || '—'}</td>
                    <td>
                      <button
                        className="admin-btn admin-btn-primary admin-btn-sm"
                        onClick={() => openFeeModal(x)}
                      >
                        <i className="fas fa-rupee-sign" /> Pay Fee
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Fee Payment Modal */}
      {feeModal && feeData && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
          onClick={e => e.target === e.currentTarget && setFeeModal(null)}>
          <div className="admin-card" style={{ width: '100%', maxWidth: 480, marginTop: 280 }}>
            <div style={{ background: `linear-gradient(135deg, ${T.navy}, ${T.navyLight})`, padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '16px 16px 0 0' }}>
              <h6 style={{ margin: 0, color: 'white', fontFamily: "'Playfair Display'", fontSize: 16 }}>
                <i className="fas fa-rupee-sign" style={{ marginRight: 8, color: T.amber }} />
                Fee Payment — {feeModal.first_name} {feeModal.last_name}
              </h6>
              <button onClick={() => setFeeModal(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: 'white', width: 28, height: 28, borderRadius: 8, cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ padding: '20px 22px', maxHeight: '80vh', overflowY: 'auto' }}>
              {/* Fee Summary */}
              <div style={{ background: T.white, borderRadius: 12, padding: '14px 16px', marginBottom: 20, border: `1px solid ${T.border}` }}>
                <div style={{ fontSize: 12, color: T.slate, marginBottom: 8 }}>
                  <i className="fas fa-layer-group" style={{ marginRight: 6 }} />{feeData.batch_number}
                  <span style={{ marginLeft: 12 }}><i className="fas fa-book" style={{ marginRight: 6 }} />{feeData.course_name}</span>
                </div>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {[
                    ['Total', fmt(feeData.total_fee), T.navy],
                    ['Paid', fmt(feeData.amount_paid), T.sage],
                    ['Balance', fmt(feeData.balance), T.rose],
                  ].map(([l, v, c]) => (
                    <div key={l} style={{ textAlign: 'center', flex: 1, background: 'white', borderRadius: 8, padding: '8px 12px', border: `1px solid ${T.border}` }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: c }}>{v}</div>
                      <div style={{ fontSize: 11, color: T.slate }}>{l}</div>
                    </div>
                  ))}
                </div>
                {feeData.is_fully_paid && (
                  <div style={{ marginTop: 10, textAlign: 'center', color: T.sage, fontWeight: 600, fontSize: 13 }}>
                    <i className="fas fa-check-circle" style={{ marginRight: 6 }} />Fully Paid
                  </div>
                )}
              </div>

              {feeData.is_fully_paid ? (
                <div style={{ textAlign: 'center', padding: '20px 0', color: T.sage, fontWeight: 600 }}>
                  <i className="fas fa-check-circle" style={{ fontSize: 32, marginBottom: 8, display: 'block' }} />
                  This student has fully paid their fees!
                </div>
              ) : (
                <>
                  {/* Info banner */}
                  <div style={{ background: '#e4f2fd', borderRadius: 10, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: '#1260a0' }}>
                    <i className="fas fa-info-circle" style={{ marginRight: 8 }} />
                    Payment request will be sent to admin for approval before recording.
                  </div>

                  {/* Amount */}
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>
                      Amount (₹) <span style={{ color: T.rose }}>*</span>
                    </label>
                    <input
                      className="admin-input"
                      type="number"
                      placeholder={`Max: ${feeData.balance}`}
                      value={payForm.amount}
                      onChange={e => setPayForm(p => ({ ...p, amount: e.target.value }))}
                      max={feeData.balance}
                      min={1}
                    />
                  </div>

                  {/* Payment Mode */}
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>
                      Payment Mode <span style={{ color: T.rose }}>*</span>
                    </label>
                    <select
                      className="admin-select"
                      value={payForm.payment_mode}
                      onChange={e => {
                        setPayForm(p => ({ ...p, payment_mode: e.target.value, transaction_id: '' }))
                        setScreenshot(null)
                      }}
                    >
                      <option value="cash">💵 Cash</option>
                      <option value="upi">📱 UPI</option>
                      <option value="bank_transfer">🏦 Bank Transfer</option>
                      <option value="cheque">📝 Cheque</option>
                    </select>
                  </div>

                  {/* Transaction ID — hidden for cash */}
                  {payForm.payment_mode !== 'cash' && (
                    <div style={{ marginBottom: 14 }}>
                      <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>
                        Transaction ID <span style={{ color: T.rose }}>*</span>
                      </label>
                      <input
                        className="admin-input"
                        placeholder="e.g. TXN123456789"
                        value={payForm.transaction_id}
                        onChange={e => setPayForm(p => ({ ...p, transaction_id: e.target.value }))}
                      />
                    </div>
                  )}

                  {/* Screenshot — hidden for cash */}
                  {payForm.payment_mode !== 'cash' && (
                    <div style={{ marginBottom: 16 }}>
                      <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>
                        Payment Screenshot <span style={{ color: T.rose }}>*</span>
                      </label>
                      {screenshot ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#e8f8f0', borderRadius: 10, padding: '10px 14px', border: `1px solid ${T.border}` }}>
                          <i className="fas fa-image" style={{ color: T.sage, fontSize: 16 }} />
                          <span style={{ flex: 1, fontSize: 13, color: '#1a6b3e', fontWeight: 600 }}>{screenshot.name}</span>
                          <button
                            type="button"
                            onClick={() => setScreenshot(null)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: T.rose, fontSize: 16 }}
                          >
                            <i className="fas fa-times" />
                          </button>
                        </div>
                      ) : (
                        <input
                          className="admin-input"
                          type="file"
                          accept="image/*,.pdf"
                          onChange={e => setScreenshot(e.target.files[0] || null)}
                        />
                      )}
                    </div>
                  )}

                  {/* Cash info */}
                  {payForm.payment_mode === 'cash' && (
                    <div style={{ marginBottom: 16, background: '#fef5e4', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#8a5a00' }}>
                      <i className="fas fa-info-circle" style={{ marginRight: 8 }} />
                      Cash payment — no transaction ID or screenshot required.
                    </div>
                  )}

                  {/* Buttons */}
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button className="admin-btn admin-btn-ghost" style={{ flex: 1 }} onClick={() => { setFeeModal(null); setScreenshot(null) }}>Cancel</button>
                    <button className="admin-btn admin-btn-primary" style={{ flex: 1 }} onClick={handlePay} disabled={saving}>
                      <i className={`fas ${saving ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`} />
                      {saving ? 'Submitting...' : 'Submit to Admin'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// VIEW MENTORS
// ══════════════════════════════════════════════════════════════════════════════
export function ViewMentors() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [branch, setBranch] = useState('')

  useEffect(() => {
    setLoading(true)
    api.get(`/employees/${branch ? `?branch=${branch}` : ''}`).then(r => setEmployees(r.data.results || r.data)).finally(() => setLoading(false))
  }, [branch])

  const filtered = employees.filter(e => `${e.first_name} ${e.last_name} ${e.staff_id} ${e.designation} ${e.email}`.toLowerCase().includes(search.toLowerCase()))
  const desigVariant = { counselor: 'info', trainer: 'teal', mentor: 'warning', hr: 'default' }

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <AdminPageHeader title="👨‍🏫 Mentors & Staff" sub="All employees across branches" />
      <div className="admin-card">
        <div className="admin-card-header" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <h5>All Employees ({filtered.length})</h5>
          <div style={{ display: 'flex', gap: 10 }}>
            <input className="admin-input" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: 200 }} />
            <select className="admin-select" value={branch} onChange={e => setBranch(e.target.value)} style={{ width: 150 }}>
              <option value="">All Branches</option>
              <option value="100ft">100ft</option>
              <option value="hopes">Hopes</option>
              <option value="kuniyamuthur">Kuniyamuthur</option>
            </select>
          </div>
        </div>
        {loading ? <AdminSpin /> : filtered.length === 0 ? (
          <AdminEmpty msg="No employees found" icon="fa-user-slash" />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead><tr><th>#</th><th>Employee</th><th>Email</th><th>Mobile</th><th>Designation</th><th>Branch</th><th>Gender</th></tr></thead>
              <tbody>
                {filtered.map((m, i) => (
                  <tr key={m.id}>
                    <td style={{ color: T.slate, fontSize: 12 }}>{i + 1}</td>
                    <td>
                      <div className="admin-person-cell">
                        <AdminAvatar name={m.first_name} size={34} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{m.first_name} {m.last_name || ''}</div>
                          <div style={{ fontSize: 11, color: T.slate }}>{m.staff_id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: 12, color: T.slate }}>{m.email}</td>
                    <td style={{ fontSize: 13 }}>{m.mobile_no}</td>
                    <td><AdminBadge text={m.designation} variant={desigVariant[m.designation] || 'default'} /></td>
                    <td style={{ fontSize: 13 }}>{m.branch}</td>
                    <td style={{ fontSize: 13 }}>{m.gender}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// QUIZ / TEST RESULTS
// ══════════════════════════════════════════════════════════════════════════════
export function QuizResults() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/quiz/staff-results/').then(x => setResults(x.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <AdminPageHeader title="📊 Quiz Results" sub="All student quiz attempts and scores" />
      <div className="admin-card">
        <AdminSectionHeader title="All Quiz Results" count={results.length} />
        {loading ? <AdminSpin /> : results.length === 0 ? (
          <AdminEmpty msg="No quiz results yet" icon="fa-chart-bar" />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead><tr><th>Student</th><th>Quiz</th><th>Score</th><th>Percentage</th><th>Result</th><th>Submitted</th></tr></thead>
              <tbody>
                {results.map(x => (
                  <tr key={x.id}>
                    <td style={{ fontWeight: 600, fontSize: 13 }}>{x.student_name}</td>
                    <td style={{ fontSize: 13 }}>{x.quiz_title}</td>
                    <td style={{ fontWeight: 600 }}>{x.score}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ flex: 1, height: 6, background: T.border, borderRadius: 3, minWidth: 60 }}>
                          <div style={{ height: '100%', width: `${x.percentage || 0}%`, background: x.is_passed ? T.sage : T.rose, borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 600 }}>{x.percentage?.toFixed(1)}%</span>
                      </div>
                    </td>
                    <td><AdminBadge text={x.is_passed ? 'Passed' : 'Failed'} variant={x.is_passed ? 'success' : 'danger'} /></td>
                    <td style={{ fontSize: 12, color: T.slate }}>{x.submitted_at ? new Date(x.submitted_at).toLocaleDateString('en-IN') : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export function AdminTestResults() { return <QuizResults /> }

// ══════════════════════════════════════════════════════════════════════════════
// STAFF DOUBTS
// ══════════════════════════════════════════════════════════════════════════════
export function StaffDoubts() {
  const [doubts, setDoubts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/sessions/staff-doubts/').then(r => setDoubts(r.data)).finally(() => setLoading(false))
  }, [])

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <AdminPageHeader title="❓ Student Doubts" sub="Doubts raised by students on sessions" />
      <div className="admin-card">
        <AdminSectionHeader title="All Doubts" count={doubts.length} />
        {loading ? <AdminSpin /> : doubts.length === 0 ? (
          <AdminEmpty msg="No doubts raised" icon="fa-question-circle" />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead><tr><th>Student</th><th>ID</th><th>Session</th><th>Status</th></tr></thead>
              <tbody>
                {doubts.map(x => (
                  <tr key={x.id}>
                    <td style={{ fontWeight: 600, fontSize: 13 }}>{x.student_name}</td>
                    <td><AdminBadge text={x.student_id} variant="info" /></td>
                    <td style={{ fontSize: 13 }}>Session {x.session_number}: {x.session_title}</td>
                    <td><AdminBadge text="Doubt Raised" variant="warning" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export function AdminSupportRequests() { return <AdminMentorSupportRequest /> }

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN ANNOUNCEMENTS - Complete with Checkboxes (Multiple Audience Selection)
// ══════════════════════════════════════════════════════════════════════════════

// Modal Component - No Background Overlay
function AdminModal({ open, onClose, title, children, size = 'sm' }) {
  if (!open) return null

  const maxW = { sm: 460, md: 600, lg: 820, xl: 960 }[size] || 460

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',

      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '16px',
          width: '100%',
          maxWidth: maxW,
          maxHeight: '90vh',
          margin: '300px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
          pointerEvents: 'auto',
          marginTop: '450px'
        }}
      >
        <div
          style={{
            padding: '10px 16px',
            borderBottom: '1px solid #e9ecef',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <h5 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: '#1a2e4a' }}>
            {title}
          </h5>
          <button
            onClick={onClose}
            style={{
              background: '#f1f5f9',
              border: 'none',
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#666',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#e2e8f0'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#f1f5f9'}
          >
            ✕
          </button>
        </div>
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  )
}

export function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(null)
  const [showViewModal, setShowViewModal] = useState(null)
  const [showDeleteModal, setShowDeleteModal] = useState(null)
  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState({
    title: '',
    message: '',
    announcement_type: 'general',
    recipient_type: 'all',
    is_published: true
  })

  // Audience selection (multiple checkboxes)
  const [audience, setAudience] = useState({
    students: true,
    mentors: true,
    counselors: true
  })

  useEffect(() => {
    loadAnnouncements()
  }, [])

  const loadAnnouncements = async () => {
    setLoading(true)
    try {
      const response = await api.get('/announcements/')
      const data = response.data.results || response.data || []
      setAnnouncements(data)
    } catch (err) {
      console.error("Error loading announcements:", err)
      toast.error("Failed to load announcements")
    } finally {
      setLoading(false)
    }
  }

  const handleAudienceChange = (type, checked) => {
    const newAudience = { ...audience, [type]: checked }
    setAudience(newAudience)

    // Determine recipient_type based on selections
    const students = newAudience.students
    const mentors = newAudience.mentors
    const counselors = newAudience.counselors

    if (students && mentors && counselors) {
      setForm(prev => ({ ...prev, recipient_type: 'all' }))
    } else if (students && !mentors && !counselors) {
      setForm(prev => ({ ...prev, recipient_type: 'students' }))
    } else if (!students && mentors && !counselors) {
      setForm(prev => ({ ...prev, recipient_type: 'mentors' }))
    } else if (!students && !mentors && counselors) {
      setForm(prev => ({ ...prev, recipient_type: 'counselors' }))
    } else if (!students && mentors && counselors) {
      setForm(prev => ({ ...prev, recipient_type: 'staff' }))
    } else {
      setForm(prev => ({ ...prev, recipient_type: 'specific' }))
    }
  }

  const handleSelectAll = () => {
    setAudience({
      students: true,
      mentors: true,
      counselors: true
    })
    setForm(prev => ({ ...prev, recipient_type: 'all' }))
  }

  const resetForm = () => {
    setForm({
      title: '',
      message: '',
      announcement_type: 'general',
      recipient_type: 'all',
      is_published: true
    })
    setAudience({
      students: true,
      mentors: true,
      counselors: true
    })
  }

  const handleCreate = async (e) => {
    e.preventDefault()

    if (!form.title.trim()) {
      toast.error("Please enter a title")
      return
    }
    if (!form.message.trim()) {
      toast.error("Please enter a message")
      return
    }

    setSaving(true)
    try {
      const payload = {
        title: form.title,
        message: form.message,
        announcement_type: form.announcement_type,
        recipient_type: form.recipient_type,
        is_published: form.is_published,
        send_to_students: audience.students,
        send_to_mentors: audience.mentors,
        send_to_counselors: audience.counselors
      }

      await api.post('/announcements/create/', payload)
      toast.success(form.is_published ? "Announcement published!" : "Announcement saved as draft!")

      resetForm()
      setShowCreateModal(false)
      loadAnnouncements()
    } catch (err) {
      console.error("Create error:", err)
      const errorMsg = err.response?.data?.error || err.response?.data?.detail || "Failed to create announcement"
      toast.error(errorMsg)
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = async (announcement) => {
    // Populate form with announcement data
    setForm({
      title: announcement.title,
      message: announcement.message,
      announcement_type: announcement.announcement_type,
      recipient_type: announcement.recipient_type,
      is_published: announcement.is_published
    })

    // Parse audience from recipient_type
    const recipient = announcement.recipient_type
    setAudience({
      students: recipient === 'all' || recipient === 'students',
      mentors: recipient === 'all' || recipient === 'mentors' || recipient === 'staff',
      counselors: recipient === 'all' || recipient === 'counselors' || recipient === 'staff'
    })

    setShowEditModal(announcement)
  }

  // In your AdminAnnouncements component
  const handleUpdate = async (e) => {
    e.preventDefault()

    if (!form.title.trim()) {
      toast.error("Please enter a title")
      return
    }
    if (!form.message.trim()) {
      toast.error("Please enter a message")
      return
    }

    setSaving(true)
    try {
      const payload = {
        title: form.title,
        message: form.message,
        announcement_type: form.announcement_type,
        recipient_type: form.recipient_type,
        is_published: form.is_published,
        send_to_students: audience.students,
        send_to_mentors: audience.mentors,
        send_to_counselors: audience.counselors
      }

      // Use the correct endpoint with /api/ prefix
      const response = await api.patch(`/announcements/${showEditModal.id}/update/`, payload)

      toast.success("Announcement updated successfully!")
      resetForm()
      setShowEditModal(null)
      loadAnnouncements()
    } catch (err) {
      console.error("Update error:", err)
      const errorMsg = err.response?.data?.error || err.response?.data?.detail || "Failed to update announcement"
      toast.error(errorMsg)
    } finally {
      setSaving(false)
    }
  }

  const handleTogglePublish = async (id) => {
    try {
      const response = await api.patch(`/announcements/${id}/toggle-publish/`)
      toast.success(`Announcement ${response.data.is_published ? 'published' : 'unpublished'}`)
      loadAnnouncements()
    } catch (err) {
      toast.error("Failed to update status")
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`/announcements/${id}/delete/`)
      toast.success("Announcement deleted!")
      setShowDeleteModal(null)
      loadAnnouncements()
    } catch (err) {
      toast.error("Failed to delete announcement")
    }
  }

  const getTypeBadge = (type) => {
    const types = {
      important: { bg: '#fdeaec', color: '#e84855', label: 'Important', icon: 'fa-exclamation-triangle' },
      holiday: { bg: '#fef5e4', color: '#f4a940', label: 'Holiday', icon: 'fa-umbrella-beach' },
      event: { bg: '#e8f8f0', color: '#4caf81', label: 'Event', icon: 'fa-calendar-star' },
      update: { bg: '#e4f2fd', color: '#2ec4b6', label: 'Update', icon: 'fa-sync-alt' },
      general: { bg: '#f0f3f7', color: '#8099b3', label: 'General', icon: 'fa-bullhorn' },
      exam: { bg: '#e4f2fd', color: '#1a2e4a', label: 'Exam', icon: 'fa-file-alt' },
      course: { bg: '#e8f8f0', color: '#4caf81', label: 'Course', icon: 'fa-book-open' }
    }
    const t = types[type] || types.general
    return (
      <span style={{ background: t.bg, color: t.color, padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <i className={`fas ${t.icon}`} style={{ fontSize: 11 }} />
        {t.label}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="admin-root admin-fade">
        <AdminStyles />
        <AdminSpin />
      </div>
    )
  }

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />

      <AdminPageHeader
        title="📢 Announcements"
        sub="Manage and create announcements for students and staff"
        btn={
          <button className="admin-btn admin-btn-primary" onClick={() => setShowCreateModal(true)}>
            <i className="fas fa-plus" /> Create Announcement
          </button>
        }
      />

      {/* Statistics Cards */}
      <div className="admin-stat-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: 'rgba(46,196,182,0.1)', color: '#2ec4b6' }}>
            <i className="fas fa-bullhorn" />
          </div>
          <div>
            <div className="admin-stat-value">{announcements.length}</div>
            <div className="admin-stat-label">Total</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: 'rgba(76,175,129,0.1)', color: '#4caf81' }}>
            <i className="fas fa-check-circle" />
          </div>
          <div>
            <div className="admin-stat-value">{announcements.filter(a => a.is_published).length}</div>
            <div className="admin-stat-label">Published</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: 'rgba(244,169,64,0.1)', color: '#f4a940' }}>
            <i className="fas fa-eye-slash" />
          </div>
          <div>
            <div className="admin-stat-value">{announcements.filter(a => !a.is_published).length}</div>
            <div className="admin-stat-label">Drafts</div>
          </div>
        </div>
        <div className="admin-stat-card">
          <div className="admin-stat-icon" style={{ background: 'rgba(232,72,85,0.1)', color: '#e84855' }}>
            <i className="fas fa-exclamation-triangle" />
          </div>
          <div>
            <div className="admin-stat-value">{announcements.filter(a => a.announcement_type === 'important').length}</div>
            <div className="admin-stat-label">Important</div>
          </div>
        </div>
      </div>

      {/* Announcements Table */}
      <div className="admin-card">
        <div className="admin-card-header" style={{ background: `linear-gradient(135deg, #1a2e4a, #243b55)`, color: 'white' }}>
          <h5 style={{ color: 'white', margin: 0 }}>
            <i className="fas fa-list" style={{ marginRight: 8 }} /> All Announcements
          </h5>
          <span style={{ background: '#4caf81', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '11px' }}>{announcements.length} Records</span>
        </div>

        {announcements.length === 0 ? (
          <div style={{ padding: 60, textAlign: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#f0f3f7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <i className="fas fa-bullhorn" style={{ fontSize: 36, color: '#8099b3' }} />
            </div>
            <h4 style={{ color: '#8099b3' }}>No Announcements Yet</h4>
            <p style={{ color: '#b8ccdf' }}>Create your first announcement to share with students and staff.</p>
            <button className="admin-btn admin-btn-primary" onClick={() => setShowCreateModal(true)}>
              <i className="fas fa-plus" /> Create Announcement
            </button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: 50 }}>#</th>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Audience</th>
                  <th style={{ width: 110 }}>Date</th>
                  <th style={{ width: 100 }}>Status</th>
                  <th style={{ width: 140 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {announcements.map((ann, idx) => (
                  <tr key={ann.id}>
                    <td style={{ color: '#8099b3', fontSize: 12 }}>{idx + 1}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{ann.title}</div>
                      <div style={{ fontSize: 11, color: '#8099b3', marginTop: 4, maxWidth: 300 }}>
                        {ann.message?.substring(0, 60)}...
                      </div>
                    </td>
                    <td>{getTypeBadge(ann.announcement_type)}</td>
                    <td>
                      <span style={{ background: '#e4f2fd', color: '#1260a0', padding: '4px 10px', borderRadius: '20px', fontSize: '11px' }}>
                        {ann.recipient_type}
                      </span>
                    </td>
                    <td style={{ fontSize: 12 }}>{new Date(ann.created_at).toLocaleDateString('en-IN')}</td>
                    <td>
                      <span style={{ background: ann.is_published ? '#e8f8f0' : '#f0f3f7', color: ann.is_published ? '#4caf81' : '#8099b3', padding: '4px 12px', borderRadius: '20px', fontSize: '11px' }}>
                        {ann.is_published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => setShowViewModal(ann)} title="View" style={{ padding: '6px 10px' }}>
                          <i className="fas fa-eye" />
                        </button>
                        <button className="admin-btn admin-btn-primary admin-btn-sm" onClick={() => handleEdit(ann)} title="Edit" style={{ padding: '6px 10px' }}>
                          <i className="fas fa-edit" />
                        </button>
                        <button className="admin-btn admin-btn-danger admin-btn-sm" onClick={() => setShowDeleteModal(ann)} title="Delete" style={{ padding: '6px 10px' }}>
                          <i className="fas fa-trash-alt" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ========== CREATE ANNOUNCEMENT MODAL ========== */}
      <AdminModal open={showCreateModal} onClose={() => { resetForm(); setShowCreateModal(false); }} title="Create New Announcement" size="md">
        <form onSubmit={handleCreate}>
          {/* Title */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Title <span style={{ color: '#e84855' }}>*</span></label>
            <input
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14 }}
              value={form.title}
              onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter announcement title"
              required
            />
          </div>

          {/* Type */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Type</label>
            <select
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14 }}
              value={form.announcement_type}
              onChange={(e) => setForm(prev => ({ ...prev, announcement_type: e.target.value }))}
            >
              <option value="general">📢 General Announcement</option>
              <option value="important">⚠️ Important Notice</option>
              <option value="update">🔄 System Update</option>
              <option value="holiday">🎉 Holiday Notice</option>
              <option value="event">🎯 Event Announcement</option>
              <option value="exam">📝 Exam Schedule</option>
              <option value="course">📚 Course Related</option>
            </select>
          </div>

          {/* Audience */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 10, fontWeight: 600, fontSize: 13 }}>Audience (Select multiple)</label>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={audience.students}
                  onChange={(e) => handleAudienceChange('students', e.target.checked)}
                  style={{ width: 16, height: 16 }}
                />
                <span><i className="fas fa-user-graduate" style={{ marginRight: 6, color: '#4caf81' }} /> Students</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={audience.mentors}
                  onChange={(e) => handleAudienceChange('mentors', e.target.checked)}
                  style={{ width: 16, height: 16 }}
                />
                <span><i className="fas fa-chalkboard-teacher" style={{ marginRight: 6, color: '#f4a940' }} /> Mentors</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={audience.counselors}
                  onChange={(e) => handleAudienceChange('counselors', e.target.checked)}
                  style={{ width: 16, height: 16 }}
                />
                <span><i className="fas fa-user-tie" style={{ marginRight: 6, color: '#2ec4b6' }} /> Counselors</span>
              </label>
            </div>

            <button
              type="button"
              onClick={handleSelectAll}
              style={{ background: 'transparent', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '4px 12px', fontSize: '12px', cursor: 'pointer', marginTop: 8 }}
            >
              <i className="fas fa-check-double" style={{ marginRight: 4 }} /> Select All
            </button>

            <div style={{ marginTop: 12, padding: '8px 12px', background: '#e4f2fd', borderRadius: '8px', fontSize: 12 }}>
              <i className="fas fa-info-circle" style={{ marginRight: 6, color: '#1260a0' }} />
              Selected: {[
                audience.students && 'Students',
                audience.mentors && 'Mentors',
                audience.counselors && 'Counselors'
              ].filter(Boolean).join(', ') || 'None'}
            </div>
          </div>

          {/* Publish Option */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm(prev => ({ ...prev, is_published: e.target.checked }))}
                style={{ width: 16, height: 16 }}
              />
              <span style={{ fontSize: 13, fontWeight: 500 }}>Publish immediately</span>
            </label>
            <small style={{ fontSize: 11, color: '#8099b3', marginLeft: 24, display: 'block' }}>
              When checked, the announcement will be visible to selected audiences immediately.
            </small>
          </div>

          {/* Message */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Message <span style={{ color: '#e84855' }}>*</span></label>
            <textarea
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14, fontFamily: 'inherit', resize: 'vertical' }}
              rows={5}
              value={form.message}
              onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Type your announcement message here..."
              required
            />
            <div style={{ textAlign: 'right', fontSize: 11, color: '#8099b3', marginTop: 4 }}>
              {form.message.length} characters
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 16, paddingTop: 16, borderTop: '1px solid #e9ecef' }}>
            <button
              type="button"
              className="admin-btn admin-btn-ghost"
              onClick={() => { resetForm(); setShowCreateModal(false); }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="admin-btn admin-btn-primary"
              disabled={saving}
            >
              {saving ? 'Creating...' : 'Create Announcement'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* ========== EDIT ANNOUNCEMENT MODAL ========== */}
      <AdminModal open={showEditModal} onClose={() => { resetForm(); setShowEditModal(null); }} title="Edit Announcement" size="md">
        <form onSubmit={handleUpdate}>
          {/* Title */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Title <span style={{ color: '#e84855' }}>*</span></label>
            <input
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14 }}
              value={form.title}
              onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter announcement title"
              required
            />
          </div>

          {/* Type */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Type</label>
            <select
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14 }}
              value={form.announcement_type}
              onChange={(e) => setForm(prev => ({ ...prev, announcement_type: e.target.value }))}
            >
              <option value="general">📢 General Announcement</option>
              <option value="important">⚠️ Important Notice</option>
              <option value="update">🔄 System Update</option>
              <option value="holiday">🎉 Holiday Notice</option>
              <option value="event">🎯 Event Announcement</option>
              <option value="exam">📝 Exam Schedule</option>
              <option value="course">📚 Course Related</option>
            </select>
          </div>

          {/* Audience */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 10, fontWeight: 600, fontSize: 13 }}>Audience (Select multiple)</label>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 12 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={audience.students}
                  onChange={(e) => handleAudienceChange('students', e.target.checked)}
                  style={{ width: 16, height: 16 }}
                />
                <span><i className="fas fa-user-graduate" style={{ marginRight: 6, color: '#4caf81' }} /> Students</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={audience.mentors}
                  onChange={(e) => handleAudienceChange('mentors', e.target.checked)}
                  style={{ width: 16, height: 16 }}
                />
                <span><i className="fas fa-chalkboard-teacher" style={{ marginRight: 6, color: '#f4a940' }} /> Mentors</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={audience.counselors}
                  onChange={(e) => handleAudienceChange('counselors', e.target.checked)}
                  style={{ width: 16, height: 16 }}
                />
                <span><i className="fas fa-user-tie" style={{ marginRight: 6, color: '#2ec4b6' }} /> Counselors</span>
              </label>
            </div>

            <button
              type="button"
              onClick={handleSelectAll}
              style={{ background: 'transparent', border: '1px solid #e2e8f0', borderRadius: '6px', padding: '4px 12px', fontSize: '12px', cursor: 'pointer', marginTop: 8 }}
            >
              <i className="fas fa-check-double" style={{ marginRight: 4 }} /> Select All
            </button>

            <div style={{ marginTop: 12, padding: '8px 12px', background: '#e4f2fd', borderRadius: '8px', fontSize: 12 }}>
              <i className="fas fa-info-circle" style={{ marginRight: 6, color: '#1260a0' }} />
              Selected: {[
                audience.students && 'Students',
                audience.mentors && 'Mentors',
                audience.counselors && 'Counselors'
              ].filter(Boolean).join(', ') || 'None'}
            </div>
          </div>

          {/* Publish Option */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm(prev => ({ ...prev, is_published: e.target.checked }))}
                style={{ width: 16, height: 16 }}
              />
              <span style={{ fontSize: 13, fontWeight: 500 }}>Publish immediately</span>
            </label>
            <small style={{ fontSize: 11, color: '#8099b3', marginLeft: 24, display: 'block' }}>
              When checked, the announcement will be visible to selected audiences immediately.
            </small>
          </div>

          {/* Message */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Message <span style={{ color: '#e84855' }}>*</span></label>
            <textarea
              style={{ width: '100%', padding: '10px 12px', border: '1px solid #e2e8f0', borderRadius: '8px', fontSize: 14, fontFamily: 'inherit', resize: 'vertical' }}
              rows={5}
              value={form.message}
              onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Type your announcement message here..."
              required
            />
            <div style={{ textAlign: 'right', fontSize: 11, color: '#8099b3', marginTop: 4 }}>
              {form.message.length} characters
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 16, paddingTop: 16, borderTop: '1px solid #e9ecef' }}>
            <button
              type="button"
              className="admin-btn admin-btn-ghost"
              onClick={() => { resetForm(); setShowEditModal(null); }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="admin-btn admin-btn-primary"
              disabled={saving}
            >
              {saving ? 'Updating...' : 'Update Announcement'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* ========== VIEW ANNOUNCEMENT MODAL ========== */}
      <AdminModal open={showViewModal} onClose={() => setShowViewModal(null)} title="Announcement Details" size="md">
        {showViewModal && (
          <>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Title</label>
              <div style={{ padding: '10px 12px', background: '#f8f9fa', borderRadius: '8px', fontSize: 14 }}>{showViewModal.title}</div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Type</label>
              <div>{getTypeBadge(showViewModal.announcement_type)}</div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Audience</label>
              <span style={{ background: '#e4f2fd', color: '#1260a0', padding: '4px 12px', borderRadius: '20px', fontSize: 12 }}>{showViewModal.recipient_type}</span>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Message</label>
              <div style={{ background: '#f8f9fa', padding: 12, borderRadius: 8, whiteSpace: 'pre-wrap', fontSize: 14 }}>{showViewModal.message}</div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Created</label>
              <div style={{ fontSize: 13, color: '#666' }}>{new Date(showViewModal.created_at).toLocaleString()}</div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Status</label>
              <span style={{ background: showViewModal.is_published ? '#e8f8f0' : '#f0f3f7', color: showViewModal.is_published ? '#4caf81' : '#8099b3', padding: '4px 12px', borderRadius: '20px', fontSize: 12 }}>
                {showViewModal.is_published ? 'Published' : 'Draft'}
              </span>
            </div>

            {/* Edit button in view modal */}
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 20, paddingTop: 16, borderTop: '1px solid #e9ecef' }}>
              <button
                className="admin-btn admin-btn-primary"
                onClick={() => {
                  setShowViewModal(null);
                  handleEdit(showViewModal);
                }}
              >
                <i className="fas fa-edit" /> Edit Announcement
              </button>
            </div>
          </>
        )}
      </AdminModal>

      {/* ========== DELETE CONFIRMATION MODAL ========== */}
      <AdminModal open={showDeleteModal} onClose={() => setShowDeleteModal(null)} title="Delete Announcement" size="sm">
        {showDeleteModal && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#fdeaec', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <i className="fas fa-trash-alt" style={{ fontSize: 28, color: '#e84855' }} />
            </div>
            <h4 style={{ marginBottom: 8, fontSize: 18 }}>Are you sure?</h4>
            <p style={{ color: '#666', marginBottom: 20, fontSize: 14 }}>
              Delete "<strong>{showDeleteModal.title}</strong>"? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                className="admin-btn admin-btn-ghost"
                onClick={() => setShowDeleteModal(null)}
              >
                Cancel
              </button>
              <button
                className="admin-btn admin-btn-danger"
                onClick={() => handleDelete(showDeleteModal.id)}
              >
                Delete
              </button>
            </div>
          </div>
        )}
      </AdminModal>
    </div>
  )
}



// ══════════════════════════════════════════════════════════════════════════════
// ADMIN FEE MANAGEMENT
// ══════════════════════════════════════════════════════════════════════════════

function PaymentRequestsSection({ onRefresh }) {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('pending')
  const [processing, setProcessing] = useState(null)

  const load = async () => {
    setLoading(true)
    try {
      const r = await api.get(`/fees/payment-requests/?status=${filter}`)
      setRequests(r.data.results || r.data || [])
    } catch { toast.error('Failed to load requests') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [filter])

  const process = async (id, action) => {
    setProcessing(id)
    try {
      const r = await api.post(`/fees/payment-requests/${id}/process/`, { action })
      toast.success(r.data.message)
      setRequests(prev => prev.filter(req => req.id !== id))
      onRefresh()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed')
    } finally { setProcessing(null) }
  }

  const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`

  return (
    <div className="admin-card">
      <div className="admin-card-header" style={{ background: `linear-gradient(135deg, ${T.navy}, ${T.navyMid})` }}>
        <h5 style={{ color: 'white', margin: 0 }}>
          <i className="fas fa-bell" style={{ marginRight: 8, color: T.amber }} />
          Student Payment Requests
          {filter === 'pending' && requests.length > 0 && (
            <span style={{ marginLeft: 10, background: T.rose, color: 'white', padding: '2px 8px', borderRadius: 12, fontSize: 11 }}>
              {requests.length} pending
            </span>
          )}
        </h5>
        <div style={{ display: 'flex', gap: 8 }}>
          {['pending', 'approved', 'rejected'].map(s => (
            <button
              key={s}
              className="admin-btn admin-btn-sm"
              onClick={() => setFilter(s)}
              style={{
                background: filter === s ? T.amber : 'rgba(255,255,255,0.1)',
                color: filter === s ? T.navy : 'white',
                border: 'none'
              }}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading ? <AdminSpin /> : requests.length === 0 ? (
        <AdminEmpty msg={`No ${filter} payment requests`} icon="fa-bell-slash" />
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Student</th>
                <th>Batch / Course</th>
                <th>Amount</th>
                <th>Mode</th>
                <th>Notes</th>
                <th>Screenshot</th>
                <th>Balance</th>
                <th>Requested</th>
                <th>Status</th>
                {filter === 'pending' && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {requests.map((r, i) => (
                <tr key={r.id} style={{ opacity: processing === r.id ? 0.5 : 1, transition: 'opacity 0.2s' }}>
                  <td style={{ fontSize: 12, color: T.slate }}>{i + 1}</td>
                  <td>
                    <div className="admin-person-cell">
                      <AdminAvatar name={r.student_name} size={34} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{r.student_name}</div>
                        <div style={{ fontSize: 11, color: T.slate }}>{r.student_id} · {r.branch}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{r.batch_number}</div>
                    <div style={{ fontSize: 11, color: T.slate }}>{r.course_name}</div>
                  </td>
                  <td style={{ fontWeight: 700, color: T.sage, fontSize: 13 }}>{fmt(r.amount)}</td>
                  <td><AdminBadge text={r.payment_mode?.replace('_', ' ').toUpperCase()} variant="info" /></td>
                  <td style={{ fontSize: 12, color: T.slate, maxWidth: 160 }}>{r.notes || '—'}</td>
                  <td>
                    {r.screenshot ? (
                      <a href={r.screenshot} target="_blank" rel="noreferrer" className="admin-btn admin-btn-ghost admin-btn-sm">
                        <i className="fas fa-image" /> View
                      </a>
                    ) : <span style={{ color: T.slate, fontSize: 12 }}>—</span>}
                  </td>
                  <td style={{ color: r.balance_after === 0 ? T.sage : T.rose, fontWeight: 600, fontSize: 13 }}>
                    {fmt(r.balance_after)}
                    {r.balance_after === 0 && <span style={{ fontSize: 10, marginLeft: 4 }}>✅</span>}
                  </td>
                  <td style={{ fontSize: 12, color: T.slate }}>
                    {r.requested_at ? new Date(r.requested_at).toLocaleDateString('en-IN') : '—'}
                  </td>
                  <td>
                    <AdminBadge
                      text={r.status}
                      variant={r.status === 'approved' ? 'success' : r.status === 'rejected' ? 'danger' : 'warning'}
                    />
                  </td>
                  {filter === 'pending' && (
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          className="admin-btn admin-btn-success admin-btn-sm"
                          onClick={() => process(r.id, 'approve')}
                          disabled={processing === r.id}
                        >
                          {processing === r.id
                            ? <i className="fas fa-spinner fa-spin" />
                            : <><i className="fas fa-check" /> Approve</>
                          }
                        </button>
                        <button
                          className="admin-btn admin-btn-danger admin-btn-sm"
                          onClick={() => process(r.id, 'reject')}
                          disabled={processing === r.id}
                        >
                          <i className="fas fa-times" /> Reject
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export function AdminFeeManagement() {
  const [fees, setFees] = useState([])
  const [filteredFees, setFilteredFees] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [branchFilter, setBranchFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [paymentModal, setPaymentModal] = useState(null)
  const [payForm, setPayForm] = useState({ amount: '', payment_mode: 'cash', notes: '' })
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('fees')

  const load = async () => {
    setLoading(true)
    try {
      const r = await api.get('/fees/')
      const data = r.data.results || r.data || []
      setFees(data)
      applyFilters(data, search, branchFilter, statusFilter)
    } catch { toast.error('Failed to load fee records') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const applyFilters = (data, s, b, st) => {
    let f = [...data]
    if (b) f = f.filter(x => x.branch === b)
    if (st === 'paid') f = f.filter(x => x.is_fully_paid)
    if (st === 'pending') f = f.filter(x => !x.is_fully_paid)
    if (s) {
      const sl = s.toLowerCase()
      f = f.filter(x =>
        x.student_name?.toLowerCase().includes(sl) ||
        x.student_id?.toLowerCase().includes(sl) ||
        x.batch_number?.toLowerCase().includes(sl) ||
        x.course_name?.toLowerCase().includes(sl)
      )
    }
    setFilteredFees(f)
  }

  useEffect(() => { applyFilters(fees, search, branchFilter, statusFilter) }, [search, branchFilter, statusFilter])

  const branches = [...new Set(fees.map(f => f.branch).filter(Boolean))]
  const totalFee = fees.reduce((s, f) => s + (parseFloat(f.total_fee) || 0), 0)
  const totalPaid = fees.reduce((s, f) => s + (parseFloat(f.amount_paid) || 0), 0)
  const totalBalance = fees.reduce((s, f) => s + (parseFloat(f.balance) || 0), 0)
  const fullyPaid = fees.filter(f => f.is_fully_paid).length

  const handlePay = async () => {
    if (!payForm.amount || parseFloat(payForm.amount) <= 0) return toast.error('Enter valid amount')
    setSaving(true)
    try {
      await api.post(`/fees/${paymentModal.id}/pay/`, payForm)
      toast.success('Payment recorded!')
      setPaymentModal(null)
      setPayForm({ amount: '', payment_mode: 'cash', notes: '' })
      load()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Payment failed')
    } finally { setSaving(false) }
  }

  const downloadBill = async (feeId, studentName) => {
    try {
      toast.loading('Generating bill...', { id: 'bill' })
      const token = localStorage.getItem('access') || localStorage.getItem('token') || ''
      const res = await fetch(`${API_ORIGIN}/api/fees/${feeId}/bill/`, {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      if (!res.ok) throw new Error('Failed')
      const blob = await res.blob()
      const disposition = res.headers.get('Content-Disposition') || ''
      const match = disposition.match(/filename="?([^";\n]+)"?/)
      const filename = match ? match[1] : `Fee_Receipt_${studentName}.pdf`
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url; link.download = filename
      document.body.appendChild(link); link.click(); link.remove()
      window.URL.revokeObjectURL(url)
      toast.success('Bill downloaded!', { id: 'bill' })
    } catch { toast.error('Failed to download bill', { id: 'bill' }) }
  }

  const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`

  const tabs = [
    { id: 'fees', label: 'Fee Records', icon: 'fa-rupee-sign' },
    { id: 'requests', label: 'Payment Requests', icon: 'fa-bell' },
  ]

  return (
    <div className="admin-root admin-fade">
      <AdminStyles />
      <AdminPageHeader
        title="💰 Fee Management"
        sub="Track student fee payments and generate bills"
        btn={<button className="admin-btn admin-btn-ghost" onClick={load}><i className="fas fa-sync-alt" /> Refresh</button>}
      />

      {/* Tabs */}
      <div style={{ borderBottom: `2px solid ${T.border}`, marginBottom: 20, display: 'flex', gap: 4 }}>
        {tabs.map(t => (
          <button
            key={t.id}
            className={`admin-tab ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            <i className={`fas ${t.icon}`} style={{ marginRight: 6 }} />{t.label}
          </button>
        ))}
      </div>


      {/* Fee Records Tab */}
      {activeTab === 'fees' && (
        <>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              className="admin-input"
              style={{ width: 220 }}
              placeholder="🔍 Search student, batch..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select className="admin-select" style={{ width: 140 }} value={branchFilter} onChange={e => setBranchFilter(e.target.value)}>
              <option value="">All Branches</option>
              {branches.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
            <select className="admin-select" style={{ width: 140 }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="">All Status</option>
              <option value="paid">Fully Paid</option>
              <option value="pending">Pending</option>
            </select>
            {(search || branchFilter || statusFilter) && (
              <button className="admin-btn admin-btn-ghost admin-btn-sm" onClick={() => { setSearch(''); setBranchFilter(''); setStatusFilter('') }}>
                <i className="fas fa-times" /> Clear
              </button>
            )}
          </div>

          <div className="admin-card">
            <AdminSectionHeader title="Fee Records" count={filteredFees.length} />
            {loading ? <AdminSpin /> : filteredFees.length === 0 ? (
              <AdminEmpty msg="No fee records found" icon="fa-rupee-sign" />
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Student</th>
                      <th>Batch / Course</th>
                      <th>Total Fee</th>
                      <th>Paid</th>
                      <th>Balance</th>
                      <th>Progress</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFees.map((f, i) => {
                      const paidPct = f.total_fee > 0 ? Math.round((f.amount_paid / f.total_fee) * 100) : 0
                      return (
                        <tr key={f.id}>
                          <td style={{ fontSize: 12, color: T.slate }}>{i + 1}</td>
                          <td>
                            <div className="admin-person-cell">
                              <AdminAvatar name={f.student_name} size={34} />
                              <div>
                                <div style={{ fontWeight: 600, fontSize: 13 }}>{f.student_name}</div>
                                <div style={{ fontSize: 11, color: T.slate }}>{f.student_id} · {f.branch}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div style={{ fontWeight: 500, fontSize: 13 }}>{f.batch_number}</div>
                            <div style={{ fontSize: 11, color: T.slate }}>{f.course_name}</div>
                          </td>
                          <td style={{ fontWeight: 700, fontSize: 13 }}>{fmt(f.total_fee)}</td>
                          <td style={{ color: T.sage, fontWeight: 600, fontSize: 13 }}>{fmt(f.amount_paid)}</td>
                          <td style={{ color: f.balance > 0 ? T.rose : T.sage, fontWeight: 600, fontSize: 13 }}>
                            {fmt(f.balance)}
                          </td>
                          <td style={{ minWidth: 120 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <div style={{ flex: 1, background: '#e9ecef', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                                <div style={{
                                  height: '100%', width: `${paidPct}%`,
                                  background: paidPct === 100 ? T.sage : paidPct >= 50 ? T.amber : T.rose,
                                  borderRadius: 4
                                }} />
                              </div>
                              <span style={{ fontSize: 11, fontWeight: 600 }}>{paidPct}%</span>
                            </div>
                          </td>
                          <td>
                            <AdminBadge
                              text={f.is_fully_paid ? 'Fully Paid' : 'Pending'}
                              variant={f.is_fully_paid ? 'success' : 'danger'}
                            />
                          </td>
                          <td>
                            <div style={{ display: 'flex', gap: 5 }}>
                              <button
                                className="admin-btn admin-btn-success admin-btn-sm"
                                onClick={() => downloadBill(f.id, f.student_name)}
                                title="Download Bill"
                              >
                                <i className="fas fa-file-invoice" /> Bill
                              </button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}

      {/* Payment Requests Tab */}
      {activeTab === 'requests' && (
        <PaymentRequestsSection onRefresh={load} />
      )}

      {/* Payment Modal */}
      {paymentModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,27,45,.6)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, backdropFilter: 'blur(4px)' }}
          onClick={e => e.target === e.currentTarget && setPaymentModal(null)}>
          <div className="admin-card" style={{ width: '100%', maxWidth: 480, margin: 0 }}>
            <div style={{ background: `linear-gradient(135deg, ${T.navy}, ${T.navyLight})`, padding: '18px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '16px 16px 0 0' }}>
              <h6 style={{ margin: 0, color: 'white', fontFamily: "'Playfair Display'", fontSize: 16 }}>
                <i className="fas fa-rupee-sign" style={{ marginRight: 8, color: T.amber }} />
                Record Payment
              </h6>
              <button onClick={() => setPaymentModal(null)} style={{ background: 'rgba(255,255,255,.15)', border: 'none', color: 'white', width: 28, height: 28, borderRadius: 8, cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ padding: '20px 22px' }}>
              <div style={{ background: T.white, borderRadius: 12, padding: '14px 16px', marginBottom: 20, border: `1px solid ${T.border}` }}>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{paymentModal.student_name}</div>
                <div style={{ display: 'flex', gap: 16, fontSize: 12, color: T.slate, flexWrap: 'wrap' }}>
                  <span><i className="fas fa-layer-group" style={{ marginRight: 5 }} />{paymentModal.batch_number}</span>
                  <span><i className="fas fa-book" style={{ marginRight: 5 }} />{paymentModal.course_name}</span>
                </div>
                <div style={{ display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap' }}>
                  {[
                    ['Total', fmt(paymentModal.total_fee), T.navy],
                    ['Paid', fmt(paymentModal.amount_paid), T.sage],
                    ['Balance', fmt(paymentModal.balance), T.rose],
                  ].map(([l, v, c]) => (
                    <div key={l} style={{ textAlign: 'center', flex: 1, background: 'white', borderRadius: 8, padding: '8px 12px', border: `1px solid ${T.border}` }}>
                      <div style={{ fontSize: 14, fontWeight: 700, color: c }}>{v}</div>
                      <div style={{ fontSize: 11, color: T.slate }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>
                  Amount (₹) <span style={{ color: T.rose }}>*</span>
                </label>
                <input
                  className="admin-input"
                  type="number"
                  placeholder={`Max: ${paymentModal.balance}`}
                  value={payForm.amount}
                  onChange={e => setPayForm(p => ({ ...p, amount: e.target.value }))}
                  max={paymentModal.balance}
                  min={1}
                />
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Payment Mode</label>
                <select className="admin-select" value={payForm.payment_mode} onChange={e => setPayForm(p => ({ ...p, payment_mode: e.target.value }))}>
                  <option value="cash">💵 Cash</option>
                  <option value="upi">📱 UPI</option>
                  <option value="bank_transfer">🏦 Bank Transfer</option>
                  <option value="cheque">📝 Cheque</option>
                </select>
              </div>

              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', marginBottom: 6, fontWeight: 600, fontSize: 13 }}>Notes (optional)</label>
                <input
                  className="admin-input"
                  placeholder="e.g. Transaction ID, reference..."
                  value={payForm.notes}
                  onChange={e => setPayForm(p => ({ ...p, notes: e.target.value }))}
                />
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button className="admin-btn admin-btn-ghost" style={{ flex: 1 }} onClick={() => setPaymentModal(null)}>Cancel</button>
                <button className="admin-btn admin-btn-primary" style={{ flex: 1 }} onClick={handlePay} disabled={saving}>
                  <i className={`fas ${saving ? 'fa-spinner fa-spin' : 'fa-check'}`} />
                  {saving ? 'Recording...' : 'Record Payment'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
