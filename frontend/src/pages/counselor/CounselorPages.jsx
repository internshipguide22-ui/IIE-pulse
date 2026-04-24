import { useState, useEffect, useCallback } from 'react'
import api, { API_ORIGIN } from '../../api/client'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'  // ← ADD THIS LINE
import { useNavigate } from 'react-router-dom'  // ← ADD THIS

// ── Design tokens (same as EmployeePages) ─────────────────────────────────────────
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

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  .counselor-root { font-family: 'DM Sans', sans-serif; color: ${T.navy}; }
  .counselor-root h1, .counselor-root h2, .counselor-root h3, .counselor-root h4, .counselor-root h5 { font-family: 'Playfair Display', serif; }

  .counselor-card {
    background: #fff; border-radius: 16px;
    box-shadow: ${T.shadow}; border: 1px solid ${T.border}; overflow: hidden;
  }
  .counselor-card-header {
    padding: 16px 22px; border-bottom: 1px solid ${T.border};
    display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;
  }
  .counselor-card-header h5 { margin: 0; font-family: 'Playfair Display'; font-size: 17px; font-weight: 600; }

  .counselor-page-header {
    margin-bottom: 24px; padding-bottom: 18px; border-bottom: 2px solid ${T.border};
    display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 12px;
  }
  .counselor-page-header h3 {
    margin: 0 0 4px; font-size: 24px;
    background: linear-gradient(135deg,${T.navy},${T.navyLight});
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .counselor-page-header p { margin: 0; color: ${T.slate}; font-size: 13.5px; }

  .counselor-table { width: 100%; border-collapse: collapse; }
  .counselor-table th {
    background: linear-gradient(135deg,${T.navy},${T.navyMid});
    color: white; font-size: 11px; font-weight: 600;
    letter-spacing: .7px; text-transform: uppercase;
    padding: 13px 14px; text-align: left; white-space: nowrap;
  }
  .counselor-table td {
    padding: 12px 14px; border-bottom: 1px solid ${T.border};
    font-size: 13.5px; color: ${T.navy};
  }
  .counselor-table tr:last-child td { border-bottom: none; }
  .counselor-table tr { transition: background .15s; }
  .counselor-table tr:hover td { background: rgba(244,169,64,.04); }

  .counselor-btn {
    display: inline-flex; align-items: center; gap: 7px;
    padding: 9px 18px; border-radius: 10px; border: none;
    font-family: 'DM Sans'; font-weight: 600; font-size: 13px;
    cursor: pointer; transition: all .18s; white-space: nowrap;
  }
  .counselor-btn-primary { background: ${T.amber}; color: ${T.navy}; }
  .counselor-btn-primary:hover { background: ${T.amberLight}; transform: translateY(-1px); box-shadow: 0 4px 14px rgba(244,169,64,.35); }
  .counselor-btn-ghost { background: transparent; color: ${T.slate}; border: 1.5px solid ${T.border}; }
  .counselor-btn-ghost:hover { background: ${T.white}; color: ${T.navy}; border-color: ${T.slateLight}; }
  .counselor-btn-danger { background: ${T.rose}; color: white; }
  .counselor-btn-danger:hover { filter: brightness(1.1); }
  .counselor-btn-teal { background: ${T.teal}; color: white; }
  .counselor-btn-teal:hover { filter: brightness(1.08); }
  .counselor-btn-success { background: ${T.sage}; color: white; }
  .counselor-btn-success:hover { filter: brightness(1.08); }
  .counselor-btn-sm { padding: 5px 12px; font-size: 12px; border-radius: 8px; }
  .counselor-btn-icon { padding: 7px 10px; border-radius: 8px; }

  .counselor-input {
    padding: 9px 13px; border: 1.5px solid ${T.border};
    border-radius: 10px; font-family: 'DM Sans'; font-size: 13px;
    outline: none; transition: border .18s, box-shadow .18s; background: ${T.white};
    width: 100%; box-sizing: border-box; color: ${T.navy};
  }
  .counselor-input:focus { border-color: ${T.amber}; box-shadow: 0 0 0 3px rgba(244,169,64,.15); }

  .counselor-select {
    padding: 9px 13px; border: 1.5px solid ${T.border};
    border-radius: 10px; font-family: 'DM Sans'; font-size: 13px;
    outline: none; transition: border .18s; background: ${T.white};
    width: 100%; box-sizing: border-box; color: ${T.navy};
    -webkit-appearance: none; appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238099b3' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 12px center; padding-right: 32px;
  }
  .counselor-select:focus { border-color: ${T.amber}; box-shadow: 0 0 0 3px rgba(244,169,64,.15); }

  .counselor-label { display: block; font-weight: 600; font-size: 13px; margin-bottom: 5px; color: ${T.navy}; }
  .counselor-fg { margin-bottom: 16px; }
  .counselor-hint { color: ${T.slate}; font-size: 11.5px; margin-top: 4px; display: block; }
  .counselor-req { color: ${T.rose}; margin-left: 3px; }

  /* Stat Grid */
  .counselor-stat-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 20px;
    margin-bottom: 28px;
  }
  .counselor-stat-card {
    background: #fff;
    border-radius: 20px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 16px;
    border: 1px solid ${T.border};
    transition: all 0.2s ease;
    box-shadow: ${T.shadow};
  }
  .counselor-stat-card:hover {
    transform: translateY(-2px);
    box-shadow: ${T.shadowMd};
  }
  .counselor-stat-icon {
    width: 56px;
    height: 56px;
    border-radius: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
  }
  .counselor-stat-value {
    font-size: 28px;
    font-weight: 700;
    color: ${T.navy};
    line-height: 1.2;
  }
  .counselor-stat-label {
    font-size: 13px;
    color: ${T.slate};
    font-weight: 500;
  }

  /* Modal */
  .counselor-modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.5);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow-y: auto;
  }
  .counselor-modal {
    background: #fff;
    border-radius: 20px;
    width: 100%;
    max-height: 90vh;
    margin: 20px;
    display: flex;
    flex-direction: column;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  }
  .counselor-modal-header {
    padding: 20px 28px;
    background: #fff;
    border-bottom: 1px solid ${T.border};
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-radius: 20px 20px 0 0;
  }
  .counselor-modal-header h5 {
    margin: 0;
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    font-weight: 600;
    color: ${T.navy};
  }
  .counselor-modal-close {
    background: #f1f5f9;
    border: none;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    color: ${T.slate};
  }
  .counselor-modal-close:hover {
    background: #e2e8f0;
    color: ${T.navy};
  }
  .counselor-modal-body {
    padding: 28px;
    overflow-y: auto;
    flex: 1;
  }

  /* Badge */
  .counselor-badge {
    display: inline-flex; align-items: center; padding: 3px 10px;
    border-radius: 20px; font-size: 11.5px; font-weight: 600; white-space: nowrap; letter-spacing: .2px;
  }

  .counselor-avatar {
    display: flex; align-items: center; justify-content: center;
    font-weight: 700; color: white; flex-shrink: 0; font-family: 'DM Sans';
  }

  .counselor-empty { padding: 60px; text-align: center; color: ${T.slate}; }
  .counselor-empty-icon { font-size: 48px; opacity: 0.2; margin-bottom: 16px; }

  .counselor-alert-info { background: #e4f2fd; border: none; border-radius: 10px; padding: 10px 14px; font-size: 13px; color: #1260a0; }
  .counselor-alert-success { background: #e8f8f0; border: none; border-radius: 10px; padding: 10px 14px; font-size: 13px; color: #1a6b3e; }
  .counselor-alert-warning { background: #fef5e4; border: none; border-radius: 10px; padding: 10px 14px; font-size: 13px; color: #8a5a00; }

  .counselor-divider { border: none; border-top: 1px solid ${T.border}; margin: 20px 0; }

  .counselor-row-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  @media(max-width:640px) { .counselor-row-grid-2 { grid-template-columns: 1fr; } }

  @keyframes counselorSpin { to { transform: rotate(360deg); } }
  .counselor-spin {
    width: 40px; height: 40px;
    border: 3px solid ${T.border};
    border-top-color: ${T.amber};
    border-radius: 50%;
    animation: counselorSpin 1s linear infinite;
    margin: 40px auto;
  }

  /* Stats mini cards */
  .counselor-stats-mini {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 24px;
  }
  .counselor-stats-mini-item {
    border-radius: 12px;
    padding: 12px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    min-width: 140px;
  }
`

// ── Shared components ─────────────────────────────────────────────────────────
function Styles() { return <style>{css}</style> }

const Spin = () => (
  <div style={{ padding: 56, textAlign: 'center' }}>
    <div className="counselor-spin" />
  </div>
)

const Empty = ({ msg = 'No data found.', icon = 'fa-inbox' }) => (
  <div className="counselor-empty">
    <div className="counselor-empty-icon"><i className={`fas ${icon}`} /></div>
    <p style={{ margin: 0, fontFamily: "'Playfair Display'", fontSize: 16 }}>{msg}</p>
  </div>
)

const gradients = [
  'linear-gradient(135deg,#f4a940,#e8843a)',
  'linear-gradient(135deg,#2ec4b6,#1a9e93)',
  'linear-gradient(135deg,#e84855,#c62d39)',
  'linear-gradient(135deg,#4caf81,#2d8a5e)',
  'linear-gradient(135deg,#667eea,#764ba2)',
]

const avatarGrad = (name = '') => gradients[(name.charCodeAt(0) || 0) % gradients.length]

function Avatar({ name = '', size = 34, radius = 9 }) {
  return (
    <div className="counselor-avatar" style={{ width: size, height: size, borderRadius: radius, background: avatarGrad(name), fontSize: size * 0.38 }}>
      {name?.[0]?.toUpperCase() || '?'}
    </div>
  )
}

function Badge({ text, variant = 'default' }) {
  const variants = {
    success: { bg: '#e8f8f0', color: '#1a6b3e' },
    danger: { bg: '#fdeaec', color: '#9b1c27' },
    warning: { bg: '#fef5e4', color: '#8a5a00' },
    info: { bg: '#e4f2fd', color: '#1260a0' },
    teal: { bg: '#e0f7f5', color: '#1a7a72' },
    primary: { bg: '#fef0d9', color: '#8a5a00' },
    approved: { bg: '#d1e7dd', color: '#0a3622' },
    pending: { bg: '#fff3cd', color: '#664d03' },
    reassigned: { bg: '#cfe2ff', color: '#084298' },
    default: { bg: '#f0f3f7', color: T.slate },
  }
  const s = variants[variant] || variants.default
  return <span className="counselor-badge" style={{ background: s.bg, color: s.color }}>{text}</span>
}

// Modal
function Modal({ open, onClose, title, children, size = 'lg' }) {
  if (!open) return null
  const maxW = { xl: 960, lg: 820, md: 600, sm: 460 }[size] || 820
  return (
    <div className="counselor-modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="counselor-modal" style={{ maxWidth: maxW }}>
        <div className="counselor-modal-header">
          <h5>{title}</h5>
          <button className="counselor-modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="counselor-modal-body">{children}</div>
      </div>
    </div>
  )
}

// Page header
function PH({ title, sub, btn }) {
  return (
    <div className="counselor-page-header">
      <div><h3>{title}</h3>{sub && <p>{sub}</p>}</div>
      {btn}
    </div>
  )
}

// Section header
function SH({ title, count, actions }) {
  return (
    <div className="counselor-card-header">
      <h5>{title}{count != null && <span style={{ color: T.slate, fontWeight: 400, fontFamily: "'DM Sans'", fontSize: 14, marginLeft: 8 }}>({count})</span>}</h5>
      {actions}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// COUNSELOR DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════
export function CounselorDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()  // ← ADD THIS

  useEffect(() => {
    api.get('/dashboard/counselor/').then(r => setData(r.data)).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="counselor-root"><Styles /><Spin /></div>

  const stats = [
    { label: 'Total Students', value: data?.student_count, icon: 'fa-users', color: T.navy, bgColor: 'rgba(15,27,45,0.1)', to: '/counselor/add-student' },
    { label: 'Total Batches', value: data?.batch_count, icon: 'fa-clipboard-list', color: T.teal, bgColor: 'rgba(46,196,182,0.1)', to: '/counselor/batches' },
    { label: 'Pending Requests', value: data?.pending_completion_requests, icon: 'fa-clock', color: T.amber, bgColor: 'rgba(244,169,64,0.1)', to: '/counselor/pending' },
    { label: 'Total Mentors', value: data?.mentor_count, icon: 'fa-chalkboard-user', color: T.sage, bgColor: 'rgba(76,175,129,0.1)', to: '/counselor/students' },
  ]

  return (
    <div className="counselor-root">
      <Styles />
      <PH
        title={`👋 Welcome, ${data?.counselor?.first_name || 'Counselor'}!`}
        sub={`Counselor — ${data?.counselor?.branch || 'Branch'} Branch`}
      />

      <div className="counselor-stat-grid">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="counselor-stat-card"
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
            <div className="counselor-stat-icon" style={{ background: stat.bgColor, color: stat.color }}>
              <i className={`fas ${stat.icon}`} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="counselor-stat-value">{stat.value ?? 0}</div>
              <div className="counselor-stat-label">{stat.label}</div>
            </div>
            <i className="fas fa-arrow-right" style={{ color: stat.color, opacity: 0.4, fontSize: 12 }} />
          </div>
        ))}
      </div>

      {data?.announcements?.length > 0 && (
        <div className="counselor-card">
          <SH title="📢 Recent Announcements" />
          <div style={{ padding: '0 22px 22px 22px' }}>
            {data.announcements.slice(0, 5).map((a, idx) => (
              <div key={a.id} style={{
                padding: '14px 0',
                borderBottom: idx < data.announcements.slice(0, 5).length - 1 ? `1px solid ${T.border}` : 'none'
              }}>
                <div style={{ fontWeight: 600, marginBottom: 6, fontSize: 14, color: T.navy }}>{a.title}</div>
                <p style={{ color: T.slate, fontSize: 13, margin: 0, lineHeight: 1.5 }}>{a.message}</p>
                <div style={{ fontSize: 11, color: T.slateLight, marginTop: 8 }}>
                  <i className="far fa-calendar-alt" style={{ marginRight: 6 }} />
                  {new Date(a.created_at).toLocaleDateString('en-IN')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}


export function CounselorStudents() {
  const { user } = useAuth()
  const [staffList, setStaffList] = useState([])
  const [selectedStaff, setSelectedStaff] = useState(null)
  const [staffStudents, setStaffStudents] = useState([])
  const [staffBatches, setStaffBatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState('staff')
  const [activeTab, setActiveTab] = useState('students')

  const counselorBranch = user?.branch

  // Load only MENTORS and TRAINERS in the branch (NOT counselors)
  const loadStaff = async () => {
    setLoading(true)
    try {
      // Fetch all staff in the branch
      const staffRes = await api.get(`/employees/?branch=${counselorBranch}`)
      const allStaff = staffRes.data.results || staffRes.data || []

      // Filter to show ONLY mentors and trainers (exclude counselors)
      const mentorsAndTrainers = allStaff.filter(staff =>
        staff.designation?.toLowerCase() === 'mentor' ||
        staff.designation?.toLowerCase() === 'trainer'
      )

      console.log(`Found ${mentorsAndTrainers.length} mentors/trainers in ${counselorBranch} branch`)

      const staffWithCounts = await Promise.all(
        mentorsAndTrainers.map(async (staff) => {
          try {
            const [studentsRes, batchesRes] = await Promise.all([
              api.get(`/students/?assigned_staff=${staff.id}`),
              api.get(`/batches/?faculty=${staff.id}`)
            ])
            const students = studentsRes.data.results || studentsRes.data || []
            const batches = batchesRes.data.results || batchesRes.data || []
            return { ...staff, student_count: students.length, batch_count: batches.length }
          } catch (err) {
            console.error(`Error loading data for staff ${staff.id}:`, err)
            return { ...staff, student_count: 0, batch_count: 0 }
          }
        })
      )

      setStaffList(staffWithCounts)
      setViewMode('staff')
    } catch (err) {
      console.error("Error loading staff:", err)
      toast.error("Failed to load staff data")
    } finally {
      setLoading(false)
    }
  }

  // Load complete details for selected staff
  const loadStaffDetails = async (staff) => {
    setLoading(true)
    setSelectedStaff(staff)
    try {
      const studentsRes = await api.get(`/students/?assigned_staff=${staff.id}`)
      const students = studentsRes.data.results || studentsRes.data || []

      const batchesRes = await api.get(`/batches/?faculty=${staff.id}`)
      const batches = batchesRes.data.results || batchesRes.data || []

      const studentsWithDetails = await Promise.all(
        students.map(async (student) => {
          try {
            // ── Attendance ──────────────────────────────────────────────
            let attendanceRecords = []
            try {
              const attendanceRes = await api.get(`/attendance/?student=${student.id}`)
              attendanceRecords = attendanceRes.data.results || attendanceRes.data || []
            } catch { }
            const presentCount = attendanceRecords.filter(a => a.status === 'Present').length
            const totalCount = attendanceRecords.length

            // ── Test Results ────────────────────────────────────────────
            let testResults = []
            try {
              const testRes = await api.get(`/staff/test-results/?student_id=${student.id}`)
              testResults = testRes.data.results || testRes.data || []
            } catch { }
            const testCount = testResults.length
            const avgScore = testCount > 0
              ? testResults.reduce((sum, t) => sum + (t.percentage || 0), 0) / testCount
              : 0

            // ── Leave ───────────────────────────────────────────────────
            let leaveRequests = []
            try {
              const leaveRes = await api.get(`/student-leave/`)
              const allLeaves = leaveRes.data.results || leaveRes.data || []
              leaveRequests = allLeaves.filter(l => l.student === student.id || l.student_id === student.id)
            } catch { }

            // ── Support ─────────────────────────────────────────────────
            let supportRequests = []
            try {
              const supportRes = await api.get(`/admin/student-support/`)
              const allSupport = supportRes.data.results || supportRes.data || []
              supportRequests = allSupport.filter(s => s.student_id === student.id)
            } catch { }

            // ── Session Progress ────────────────────────────────────────
            let sessionProgress = []
            let sessionsCompleted = 0
            let totalSessions = 0
            let progressPercentage = 0
            let doubtsCount = 0
            let resolvedDoubts = 0
            let lastActivity = null

            try {
              // Use admin branch attendance endpoint for session progress
              const progressRes = await api.get(`/admin/branch-attendance/?staff_id=${staff.id}`)
              const progressData = progressRes.data
              if (progressData.student_details) {
                const studentDetail = progressData.student_details.find(
                  sd => sd.student.id === student.id
                )
                if (studentDetail) {
                  sessionsCompleted = studentDetail.sessions_completed || 0
                  totalSessions = studentDetail.total_sessions || 0
                  progressPercentage = studentDetail.progress_percentage || 0
                  doubtsCount = studentDetail.doubts_count || 0
                  resolvedDoubts = studentDetail.resolved_doubts || 0
                  lastActivity = studentDetail.last_activity || null
                }
              }
            } catch { }
            // ─────────────────────────────────────────────────────────────

            return {
              ...student,
              attendance_present: presentCount,
              attendance_total: totalCount,
              attendance_percentage: totalCount ? Math.round((presentCount / totalCount) * 100) : 0,
              attendance_records: attendanceRecords.slice(0, 20),
              test_results: testResults,
              test_count: testCount,
              average_score: Math.round(avgScore),
              leave_requests: leaveRequests,
              leaves_count: leaveRequests.length,
              support_requests: supportRequests,
              support_count: supportRequests.length,
              session_progress: sessionProgress,
              sessions_completed: sessionsCompleted,
              total_sessions: totalSessions,
              progress_percentage: progressPercentage,
              doubts_count: doubtsCount,
              resolved_doubts: resolvedDoubts,
              last_activity: lastActivity,
            }
          } catch (err) {
            console.error(`Error loading details for student ${student.id}:`, err)
            return {
              ...student,
              attendance_present: 0, attendance_total: 0, attendance_percentage: 0,
              attendance_records: [], test_results: [], test_count: 0, average_score: 0,
              leave_requests: [], leaves_count: 0, support_requests: [], support_count: 0,
              session_progress: [], sessions_completed: 0, total_sessions: 0,
              progress_percentage: 0, doubts_count: 0, resolved_doubts: 0, last_activity: null,
            }
          }
        })
      )

      setStaffStudents(studentsWithDetails)
      setStaffBatches(batches)
      setViewMode('details')
      setActiveTab('students')
      toast.success(`Loaded ${students.length} students for ${staff.first_name}`)
    } catch (err) {
      console.error("Error loading staff details:", err)
      toast.error("Failed to load staff details")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (counselorBranch) {
      loadStaff()
    } else {
      setLoading(false)
    }
  }, [counselorBranch])

  if (loading) {
    return (
      <div className="counselor-root">
        <Styles />
        <Spin />
      </div>
    )
  }

  if (!counselorBranch) {
    return (
      <div className="counselor-root">
        <Styles />
        <div className="counselor-card" style={{ padding: 40, textAlign: 'center' }}>
          <i className="fas fa-building" style={{ fontSize: 48, color: T.slate, marginBottom: 16 }} />
          <h4>No Branch Assigned</h4>
          <p style={{ color: T.slate }}>You don't have a branch assigned to your account.</p>
        </div>
      </div>
    )
  }

  // STAFF LIST VIEW
  if (viewMode === 'staff') {
    const totalStudents = staffList.reduce((sum, staff) => sum + (staff.student_count || 0), 0)
    const totalBatches = staffList.reduce((sum, staff) => sum + (staff.batch_count || 0), 0)

    return (
      <div className="counselor-root">
        <Styles />

        <div className="counselor-page-header">
          <div>
            <h3>👨‍🏫 Trainers & Mentors - {counselorBranch} Branch</h3>
            <p>Click on any trainer/mentor to view their complete details</p>
          </div>
        </div>

        <div className="counselor-stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="counselor-stat-card">
            <div className="counselor-stat-icon" style={{ background: 'rgba(46,196,182,0.1)', color: T.teal }}>
              <i className="fas fa-chalkboard-user" />
            </div>
            <div>
              <div className="counselor-stat-value">{staffList.length}</div>
              <div className="counselor-stat-label">Total Trainers</div>
            </div>
          </div>
          <div className="counselor-stat-card">
            <div className="counselor-stat-icon" style={{ background: 'rgba(244,169,64,0.1)', color: T.amber }}>
              <i className="fas fa-layer-group" />
            </div>
            <div>
              <div className="counselor-stat-value">{totalBatches}</div>
              <div className="counselor-stat-label">Total Batches</div>
            </div>
          </div>
          <div className="counselor-stat-card">
            <div className="counselor-stat-icon" style={{ background: 'rgba(76,175,129,0.1)', color: T.sage }}>
              <i className="fas fa-user-graduate" />
            </div>
            <div>
              <div className="counselor-stat-value">{totalStudents}</div>
              <div className="counselor-stat-label">Total Students</div>
            </div>
          </div>
        </div>

        <div className="counselor-row-grid-2">
          {staffList.length === 0 ? (
            <div className="counselor-card" style={{ padding: 40, textAlign: 'center', gridColumn: '1/-1' }}>
              <Empty msg="No trainers or mentors found in this branch" icon="fa-user-slash" />
            </div>
          ) : (
            staffList.map(staff => (
              <div
                key={staff.id}
                onClick={() => loadStaffDetails(staff)}
                className="counselor-card"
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
                  <Avatar name={staff.first_name} size={50} radius={12} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>{staff.first_name} {staff.last_name || ''}</div>
                    <div style={{ fontSize: 12, color: T.slate, marginTop: 2 }}>
                      <Badge text={staff.designation} variant="info" />
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <Badge text={`${staff.student_count || 0} Students`} variant="teal" />
                    <div style={{ marginTop: 6 }}>
                      <Badge text={`${staff.batch_count || 0} Batches`} variant="info" />
                    </div>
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

  // STAFF DETAILS VIEW
  const overallStats = {
    total_batches: staffBatches.length,
    total_students: staffStudents.length,
    overall_attendance_total: staffStudents.reduce((sum, s) => sum + (s.attendance_total || 0), 0),
    overall_attendance_percentage: staffStudents.length
      ? Math.round(staffStudents.reduce((sum, s) => sum + (s.attendance_percentage || 0), 0) / staffStudents.length)
      : 0,
    overall_test_count: staffStudents.reduce((sum, s) => sum + (s.test_count || 0), 0),
    overall_avg_score: staffStudents.length
      ? Math.round(staffStudents.reduce((sum, s) => sum + (s.average_score || 0), 0) / staffStudents.length)
      : 0,
    overall_progress_percentage: staffStudents.length
      ? Math.round(staffStudents.reduce((sum, s) => sum + (s.progress_percentage || 0), 0) / staffStudents.length)
      : 0,
    total_leave_requests: staffStudents.reduce((sum, s) => sum + (s.leaves_count || 0), 0),
    total_support_requests: staffStudents.reduce((sum, s) => sum + (s.support_count || 0), 0),
    total_doubts: staffStudents.reduce((sum, s) => sum + (s.doubts_count || 0), 0),
    total_resolved_doubts: staffStudents.reduce((sum, s) => sum + (s.resolved_doubts || 0), 0),
  }

  const tabs = [
    { id: 'students', label: 'Students', icon: 'fa-users', count: overallStats.total_students },
    { id: 'attendance', label: 'Attendance', icon: 'fa-calendar-check', count: overallStats.overall_attendance_total },
    { id: 'tests', label: 'Test Results', icon: 'fa-file-alt', count: overallStats.overall_test_count },
    { id: 'progress', label: 'Session Progress', icon: 'fa-chart-line', count: overallStats.total_students },
    { id: 'leave', label: 'Leave', icon: 'fa-calendar-minus', count: overallStats.total_leave_requests },
    { id: 'support', label: 'Support', icon: 'fa-headset', count: overallStats.total_support_requests },
    { id: 'doubts', label: 'Doubts', icon: 'fa-question-circle', count: overallStats.total_doubts },
  ]

  const statsCards = [
    { label: 'Total Students', value: overallStats.total_students, icon: 'fa-user-graduate', color: T.sage },
    { label: 'Total Batches', value: overallStats.total_batches, icon: 'fa-layer-group', color: T.teal },
    { label: 'Attendance %', value: `${overallStats.overall_attendance_percentage}%`, icon: 'fa-calendar-check', color: T.amber },
    { label: 'Avg Test Score', value: `${overallStats.overall_avg_score}%`, icon: 'fa-chart-line', color: T.rose },
    { label: 'Progress %', value: `${overallStats.overall_progress_percentage}%`, icon: 'fa-check-circle', color: T.sage },
  ]

  return (
    <div className="counselor-root">
      <Styles />

      <button
        onClick={() => { setViewMode('staff'); loadStaff() }}
        className="counselor-btn counselor-btn-ghost"
        style={{ marginBottom: 20 }}
      >
        <i className="fas fa-arrow-left" /> Back to Trainers List
      </button>

      {/* Staff Header */}
      <div className="counselor-card" style={{ marginBottom: 20, padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <Avatar name={selectedStaff?.first_name} size={60} radius={14} />
          <div style={{ flex: 1 }}>
            <h3 style={{ margin: 0, fontFamily: "'Playfair Display'" }}>
              {selectedStaff?.first_name} {selectedStaff?.last_name || ''}
            </h3>
            <div style={{ display: 'flex', gap: 16, fontSize: 13, color: T.slate, flexWrap: 'wrap', marginTop: 8 }}>
              <span><i className="fas fa-id-card" style={{ marginRight: 6 }} />{selectedStaff?.staff_id}</span>
              <span><i className="fas fa-building" style={{ marginRight: 6 }} />{selectedStaff?.branch}</span>
              <span><i className="fas fa-briefcase" style={{ marginRight: 6 }} />{selectedStaff?.designation}</span>
              <span><i className="fas fa-envelope" style={{ marginRight: 6 }} />{selectedStaff?.email}</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ textAlign: 'center', padding: '8px 16px', background: `rgba(46,196,182,0.1)`, borderRadius: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: T.teal }}>{overallStats.total_batches}</div>
              <div style={{ fontSize: 11, color: T.slate }}>Batches</div>
            </div>
            <div style={{ textAlign: 'center', padding: '8px 16px', background: `rgba(76,175,129,0.1)`, borderRadius: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: T.sage }}>{overallStats.total_students}</div>
              <div style={{ fontSize: 11, color: T.slate }}>Students</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="counselor-stat-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)', marginBottom: 24 }}>
        {statsCards.map((stat, idx) => (
          <div key={idx} className="counselor-stat-card">
            <div className="counselor-stat-icon" style={{ background: `rgba(${stat.color === T.sage ? '76,175,129' : stat.color === T.teal ? '46,196,182' : stat.color === T.amber ? '244,169,64' : '232,72,85'},0.1)`, color: stat.color }}>
              <i className={`fas ${stat.icon}`} />
            </div>
            <div>
              <div className="counselor-stat-value">{stat.value}</div>
              <div className="counselor-stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, borderBottom: `2px solid ${T.border}`, marginBottom: 20, flexWrap: 'wrap' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: 'none',
              border: 'none',
              padding: '10px 20px',
              fontSize: 13,
              fontWeight: activeTab === tab.id ? 600 : 400,
              color: activeTab === tab.id ? T.amber : T.slate,
              borderBottom: activeTab === tab.id ? `2px solid ${T.amber}` : '2px solid transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 8
            }}
          >
            <i className={`fas ${tab.icon}`} />
            {tab.label}
            <Badge text={tab.count} variant={activeTab === tab.id ? 'primary' : 'default'} />
          </button>
        ))}
      </div>

      {/* Students Tab */}
      {activeTab === 'students' && (
        <div className="counselor-card">
          <SH title="Students List" count={staffStudents.length} />
          {staffStudents.length === 0 ? (
            <Empty msg="No students assigned to this staff member" icon="fa-user-graduate" />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="counselor-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Student ID</th>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Batch</th>
                    <th>Attendance</th>
                    <th>Tests</th>
                    <th>Avg Score</th>
                    <th>Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {staffStudents.map((s, i) => (
                    <tr key={s.id}>
                      <td style={{ color: T.slate, fontSize: 12 }}>{i + 1}</td>
                      <td><Badge text={s.student_id} variant="info" /></td>
                      <td style={{ fontWeight: 600 }}>{s.first_name} {s.last_name}</td>
                      <td>{s.course || '—'}</td>
                      <td>{s.assigned_batch_number || '—'}</td>
                      <td><Badge text={`${s.attendance_present}/${s.attendance_total} Pres`} variant="teal" /></td>
                      <td><Badge text={`${s.test_count} Tests`} variant="info" /></td>
                      <td><Badge text={`${s.average_score}%`} variant="warning" /></td>
                      <td>
                        <div style={{ width: 80 }}>
                          <div style={{ background: '#e9ecef', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${s.progress_percentage}%`, background: T.sage, borderRadius: 4 }} />
                          </div>
                          <small style={{ fontSize: 10 }}>{s.progress_percentage}%</small>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Rest of the tabs remain the same... */}
      {/* Attendance Tab */}
      {activeTab === 'attendance' && (
        <div className="counselor-card">
          <SH title="Attendance Records" count={overallStats.overall_attendance_total} />
          {staffStudents.every(s => s.attendance_records.length === 0) ? (
            <Empty msg="No attendance records found" icon="fa-calendar-alt" />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="counselor-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Student</th>
                    <th>Batch</th>
                    <th>Status</th>
                    <th>Marked By</th>
                  </tr>
                </thead>
                <tbody>
                  {staffStudents.map(s =>
                    s.attendance_records.map((a, idx) => (
                      <tr key={`${s.id}-${idx}`}>
                        <td style={{ fontSize: 12 }}>{a.date}</td>
                        <td style={{ fontWeight: 500 }}>{s.first_name} {s.last_name}</td>
                        <td style={{ fontSize: 12 }}>{a.batch_number}</td>
                        <td><Badge text={a.status} variant={a.status === 'Present' ? 'success' : 'danger'} /></td>
                        <td style={{ fontSize: 12, color: T.slate }}>{a.marked_by || '—'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Test Results Tab */}
      {activeTab === 'tests' && (
        <div className="counselor-card">
          <SH title="Test Results" count={overallStats.overall_test_count} />
          {staffStudents.every(s => s.test_results.length === 0) ? (
            <Empty msg="No test results found" icon="fa-file-alt" />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="counselor-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Test Name</th>
                    <th>Score</th>
                    <th>Percentage</th>
                    <th>Result</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {staffStudents.map(s =>
                    s.test_results.map((t, idx) => (
                      <tr key={`${s.id}-${idx}`}>
                        <td style={{ fontWeight: 500 }}>{s.first_name} {s.last_name}</td>
                        <td style={{ fontSize: 13 }}>{t.test_title || 'Quiz'}</td>
                        <td>{t.score}/{t.total_questions}</td>
                        <td><strong>{t.percentage?.toFixed(1)}%</strong></td>
                        <td><Badge text={t.percentage >= 50 ? 'Passed' : 'Failed'} variant={t.percentage >= 50 ? 'success' : 'danger'} /></td>
                        <td style={{ fontSize: 12 }}>{t.submitted_at?.split('T')[0] || '—'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Session Progress Tab */}
      {activeTab === 'progress' && (
        <div className="counselor-card">
          <SH title="Session Progress" />
          {staffStudents.length === 0 ? (
            <Empty msg="No session progress data found" icon="fa-chart-line" />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="counselor-table">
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
                  {staffStudents.map((s, i) => (
                    <tr key={s.id}>
                      <td style={{ fontWeight: 600 }}>{s.first_name} {s.last_name}</td>
                      <td style={{ fontSize: 12 }}>{s.sessions_completed || 0}</td>
                      <td style={{ fontSize: 12 }}>{s.total_sessions || 0}</td>
                      <td>
                        <div style={{ width: 100 }}>
                          <div style={{ background: '#e9ecef', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                            <div style={{ height: '100%', width: `${s.progress_percentage}%`, background: T.sage, borderRadius: 4 }} />
                          </div>
                          <small style={{ fontSize: 10 }}>{s.progress_percentage}%</small>
                        </div>
                      </td>
                      <td><Badge text={s.doubts_count || 0} variant="warning" /></td>
                      <td><Badge text={s.resolved_doubts || 0} variant="success" /></td>
                      <td style={{ fontSize: 11, color: T.slate }}>{s.last_activity ? new Date(s.last_activity).toLocaleDateString() : '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Leave Requests Tab */}
      {activeTab === 'leave' && (
        <div className="counselor-card">
          <SH title="Leave Requests" count={overallStats.total_leave_requests} />
          {staffStudents.every(s => s.leave_requests.length === 0) ? (
            <Empty msg="No leave requests found" icon="fa-calendar-alt" />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="counselor-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Type</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Days</th>
                    <th>Reason</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {staffStudents.map(s =>
                    s.leave_requests.map((l, idx) => (
                      <tr key={`${s.id}-${idx}`}>
                        <td style={{ fontWeight: 500 }}>{s.first_name} {s.last_name}</td>
                        <td>{l.leave_type}</td>
                        <td style={{ fontSize: 12 }}>{l.start_date}</td>
                        <td style={{ fontSize: 12 }}>{l.end_date}</td>
                        <td>{l.number_of_days || l.no_of_days}</td>
                        <td style={{ maxWidth: 200 }}>{l.reason}</td>
                        <td><Badge text={l.status} variant={l.status === 'approved' ? 'success' : l.status === 'rejected' ? 'danger' : 'warning'} /></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Support Requests Tab */}
      {activeTab === 'support' && (
        <div className="counselor-card">
          <SH title="Support Requests" count={overallStats.total_support_requests} />
          {staffStudents.every(s => s.support_requests.length === 0) ? (
            <Empty msg="No support requests found" icon="fa-headset" />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="counselor-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {staffStudents.map(s =>
                    s.support_requests.map((sup, idx) => (
                      <tr key={`${s.id}-${idx}`}>
                        <td style={{ fontWeight: 500 }}>{s.first_name} {s.last_name}</td>
                        <td style={{ maxWidth: 300 }}>{sup.message}</td>
                        <td><Badge text={sup.status} variant={sup.status === 'resolved' ? 'success' : sup.status === 'in_progress' ? 'info' : 'warning'} /></td>
                        <td style={{ fontSize: 12 }}>{sup.created_at?.split('T')[0] || '—'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Doubts Tab */}
      {activeTab === 'doubts' && (
        <div className="counselor-card">
          <SH title="Student Doubts" count={overallStats.total_doubts} />
          {staffStudents.every(s => s.session_progress.filter(p => p.has_doubt).length === 0) ? (
            <Empty msg="No doubts raised" icon="fa-question-circle" />
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="counselor-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Session</th>
                    <th>Doubt</th>
                    <th>Status</th>
                    <th>Raised On</th>
                  </tr>
                </thead>
                <tbody>
                  {staffStudents.map(s =>
                    s.session_progress.filter(p => p.has_doubt).map((p, idx) => (
                      <tr key={`${s.id}-${idx}`}>
                        <td style={{ fontWeight: 500 }}>{s.first_name} {s.last_name}</td>
                        <td style={{ fontSize: 12 }}>Session {p.session_number || '?'}</td>
                        <td style={{ maxWidth: 250 }}>{p.doubt_description || '—'}</td>
                        <td><Badge text={p.doubt_resolved ? 'Resolved' : 'Pending'} variant={p.doubt_resolved ? 'success' : 'warning'} /></td>
                        <td style={{ fontSize: 12 }}>{p.doubt_raised_at ? new Date(p.doubt_raised_at).toLocaleDateString() : '—'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}


// ══════════════════════════════════════════════════════════════════════════════
// PENDING COMPLETION REQUESTS
// ════════════════════
export function CounselorPendingRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [trainers, setTrainers] = useState([])
  const [reassignModal, setReassignModal] = useState(null)
  const [detailModal, setDetailModal] = useState(null)

  const load = () => {
    setLoading(true)
    api.get('/counselor/pending-requests/').then(r => setRequests(r.data)).finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
    api.get('/trainers/').then(r => setTrainers(r.data))
  }, [])

  const approve = async (id) => {
    if (!window.confirm('Approve this completion request? The student will be marked as completed.')) return
    try {
      await api.patch(`/counselor/requests/${id}/process/`, { status: 'approved' })
      toast.success('Request approved!')
      load()
    } catch { toast.error('Failed to approve') }
  }

  const pendingCount = requests.length
  const uniqueTrainers = [...new Set(requests.map(r => r.trainer_name))].length

  return (
    <div className="counselor-root">
      <Styles />
      <PH title="📋 Pending Completion Requests" sub="Review and reassign students who have completed their sessions" />

      <div className="counselor-stats-mini">
        <div className="counselor-stats-mini-item" style={{ background: '#fff3cd' }}>
          <span style={{ fontWeight: 600, fontSize: 13, color: '#664d03' }}>⏳ Pending</span>
          <span style={{ fontWeight: 700, fontSize: 22, color: '#664d03' }}>{pendingCount}</span>
        </div>
        <div className="counselor-stats-mini-item" style={{ background: '#cfe2ff' }}>
          <span style={{ fontWeight: 600, fontSize: 13, color: '#084298' }}>👩‍🏫 Trainers</span>
          <span style={{ fontWeight: 700, fontSize: 22, color: '#084298' }}>{uniqueTrainers}</span>
        </div>
        <div className="counselor-stats-mini-item" style={{ background: '#d1e7dd' }}>
          <span style={{ fontWeight: 600, fontSize: 13, color: '#0a3622' }}>👨‍🎓 Students</span>
          <span style={{ fontWeight: 700, fontSize: 22, color: '#0a3622' }}>{pendingCount}</span>
        </div>
      </div>

      {loading ? <Spin /> : requests.length === 0 ? (
        <div className="counselor-card">
          <Empty msg="No pending requests" icon="fa-check-circle" />
        </div>
      ) : (
        <div className="counselor-card">
          <div style={{ overflowX: 'auto' }}>
            <table className="counselor-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Batch</th>
                  <th>Trainer</th>
                  <th>Progress</th>
                  <th>Topics</th>
                  <th>Requested On</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r, i) => (
                  <tr key={r.id}>
                    <td>{i + 1}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{r.student_name}</div>
                      <small style={{ color: T.slate }}>{r.student_id}</small>
                    </td>
                    <td>
                      <Badge text={r.batch_number || '—'} variant="primary" />
                      {r.course_name && <div style={{ fontSize: 11, marginTop: 4, color: T.slate }}>{r.course_name}</div>}
                    </td>
                    <td>{r.trainer_name}</td>
                    <td style={{ minWidth: 100 }}>
                      <div style={{ background: '#e9ecef', borderRadius: 4, height: 6, overflow: 'hidden', marginBottom: 4 }}>
                        <div style={{
                          height: '100%',
                          width: `${r.total_sessions > 0 ? Math.round(r.sessions_completed / r.total_sessions * 100) : 0}%`,
                          background: T.sage,
                          borderRadius: 4
                        }} />
                      </div>
                      <small>{r.sessions_completed}/{r.total_sessions} sessions</small>
                    </td>
                    <td>
                      <button
                        className="counselor-btn counselor-btn-sm counselor-btn-ghost"
                        onClick={() => setDetailModal(r)}
                      >
                        <i className="fas fa-eye" /> View
                      </button>
                    </td>
                    <td style={{ fontSize: 12 }}>{r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') : '—'}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button
                          className="counselor-btn counselor-btn-sm counselor-btn-primary"
                          onClick={() => setReassignModal(r)}
                        >
                          <i className="fas fa-exchange-alt" /> Reassign
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {detailModal && (
        <Modal open onClose={() => setDetailModal(null)} title="📋 Request Details" size="md">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{ fontWeight: 600, minWidth: 100, color: T.navy }}>Student:</span>
              <span>{detailModal.student_name}</span>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{ fontWeight: 600, minWidth: 100, color: T.navy }}>Trainer:</span>
              <span>{detailModal.trainer_name}</span>
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{ fontWeight: 600, minWidth: 100, color: T.navy }}>Sessions:</span>
              <span>{detailModal.sessions_completed}/{detailModal.total_sessions}</span>
            </div>
            <div>
              <span style={{ fontWeight: 600, color: T.navy }}>Topics Covered:</span>
              <div style={{ marginTop: 8, background: '#f8fafc', padding: '12px 14px', borderRadius: 12, fontSize: 13, border: `1px solid ${T.border}` }}>
                {detailModal.topics_covered}
              </div>
            </div>
            {detailModal.message && (
              <div>
                <span style={{ fontWeight: 600, color: T.navy }}>Trainer Message:</span>
                <div style={{ marginTop: 8, background: '#fef5e4', padding: '12px 14px', borderRadius: 12, fontSize: 13, border: `1px solid ${T.border}` }}>
                  {detailModal.message}
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}

      {/* Reassign Modal */}
      {reassignModal && (
        <ReassignModal
          request={reassignModal}
          trainers={trainers}
          onClose={() => setReassignModal(null)}
          onSaved={() => { setReassignModal(null); load() }}
        />
      )}
    </div>
  )
}

// ── REASSIGN MODAL ─────────────────────────────────────────────────────────
function ReassignModal({ request, trainers, onClose, onSaved }) {
  const [newTrainer, setNewTrainer] = useState('')
  const [notes, setNotes] = useState('')
  const [createNewBatch, setCreateNewBatch] = useState(true)
  const [targetBatchId, setTargetBatchId] = useState('')
  const [trainerBatches, setTrainerBatches] = useState([])
  const [loadingBatches, setLoadingBatches] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (newTrainer && !createNewBatch) {
      setLoadingBatches(true)
      api.get(`/trainer-batches/${newTrainer}/`)
        .then(r => setTrainerBatches(r.data))
        .finally(() => setLoadingBatches(false))
    }
  }, [newTrainer, createNewBatch])

  const save = async () => {
    if (!newTrainer) return toast.error('Select a trainer')
    if (!createNewBatch && !targetBatchId) return toast.error('Select a batch or choose to create a new one')
    setSaving(true)
    try {
      const r = await api.post(`/counselor/requests/${request.id}/reassign/`, {
        new_trainer_id: newTrainer,
        notes,
        create_new_batch: createNewBatch,
        target_batch_id: targetBatchId || null,
      })
      toast.success(r.data.message || 'Student reassigned successfully!')
      onSaved()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Reassignment failed')
    } finally { setSaving(false) }
  }

  return (
    <Modal open onClose={onClose} title="🔄 Reassign Student to New Trainer" size="md">
      <div className="counselor-alert-info" style={{ marginBottom: 20 }}>
        <i className="fas fa-info-circle" style={{ marginRight: 8 }} />
        Reassigning <strong>{request.student_name}</strong>. Completed sessions will be transferred to the new trainer.
      </div>

      <div className="counselor-fg">
        <label className="counselor-label">Select New Trainer <span className="counselor-req">*</span></label>
        <select className="counselor-select" value={newTrainer} onChange={e => { setNewTrainer(e.target.value); setTargetBatchId('') }}>
          <option value="">Choose trainer…</option>
          {trainers.filter(t => t.designation !== 'counselor').map(t => (
            <option key={t.id} value={t.id}>{t.first_name} {t.last_name} — {t.designation}</option>
          ))}
        </select>
      </div>

      {newTrainer && (
        <>
          <div className="counselor-fg">
            <label className="counselor-label">Batch Assignment</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <label style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 12,
                border: `2px solid ${createNewBatch ? T.amber : T.border}`,
                background: createNewBatch ? 'rgba(244,169,64,.05)' : '#fff',
                cursor: 'pointer'
              }}>
                <input type="radio" checked={createNewBatch} onChange={() => { setCreateNewBatch(true); setTargetBatchId('') }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>🆕 Create New Batch</div>
                  <small style={{ color: T.slate }}>A new batch will be created with the same course and logsheet.</small>
                </div>
              </label>
              <label style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 12,
                border: `2px solid ${!createNewBatch ? T.amber : T.border}`,
                background: !createNewBatch ? 'rgba(244,169,64,.05)' : '#fff',
                cursor: 'pointer'
              }}>
                <input type="radio" checked={!createNewBatch} onChange={() => setCreateNewBatch(false)} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>📦 Add to Existing Batch</div>
                  <small style={{ color: T.slate }}>Add student to one of this trainer's existing batches.</small>
                </div>
              </label>
            </div>

            {!createNewBatch && (
              <div style={{ marginTop: 14 }}>
                {loadingBatches ? (
                  <div style={{ textAlign: 'center', padding: 16 }}><i className="fas fa-spinner fa-spin" style={{ color: T.amber }} /></div>
                ) : trainerBatches.length === 0 ? (
                  <div className="counselor-alert-warning">
                    <i className="fas fa-exclamation-triangle" style={{ marginRight: 8 }} />
                    This trainer has no existing batches. A new batch will be created.
                  </div>
                ) : (
                  <select className="counselor-select" value={targetBatchId} onChange={e => setTargetBatchId(e.target.value)}>
                    <option value="">Select a batch…</option>
                    {trainerBatches.map(b => (
                      <option key={b.id} value={b.id}>{b.batch_number} — {b.course_name_display}</option>
                    ))}
                  </select>
                )}
              </div>
            )}
          </div>

          <div className="counselor-fg">
            <label className="counselor-label">Counselor Notes (optional)</label>
            <textarea
              className="counselor-input"
              rows={3}
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Add any notes for the new trainer…"
            />
          </div>
        </>
      )}

      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
        <button className="counselor-btn counselor-btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
        <button className="counselor-btn counselor-btn-primary" onClick={save} disabled={saving || !newTrainer}>
          <i className={`fas ${saving ? 'fa-spinner fa-spin' : 'fa-exchange-alt'}`} />
          {saving ? 'Reassigning...' : 'Confirm Reassign'}
        </button>
      </div>
    </Modal>
  )
}

// ══════════════════════════════════════════════════════════════════════════════
// APPROVED REQUESTS
// ══════════════════════════════════════════════════════════════════════════════
// ══════════════════════════════════════════════════════════════════════════════
// APPROVED REQUESTS - Fixed with better error handling
// ══════════════════════════════════════════════════════════════════════════════
export function CounselorApprovedRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadApprovedRequests()
  }, [])

  const loadApprovedRequests = async () => {
    setLoading(true)
    setError(null)
    try {
      console.log("Fetching approved requests...")
      const response = await api.get('/counselor/approved-requests/')
      console.log("Approved requests response:", response.data)

      // Handle different response formats
      let data = []
      if (Array.isArray(response.data)) {
        data = response.data
      } else if (response.data.results) {
        data = response.data.results
      } else if (response.data.data) {
        data = response.data.data
      } else {
        data = []
      }

      setRequests(data)
      if (data.length === 0) {
        console.log("No approved requests found")
      }
    } catch (err) {
      console.error("Error loading approved requests:", err)
      setError(err.response?.data?.error || err.message || "Failed to load approved requests")
      toast.error("Failed to load approved requests")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="counselor-root">
        <Styles />
        <Spin />
      </div>
    )
  }

  return (
    <div className="counselor-root">
      <Styles />

      <PH
        title="✅ Processed Requests History"
        sub="All approved and reassigned completion requests"
        btn={
          <button className="counselor-btn counselor-btn-ghost" onClick={loadApprovedRequests}>
            <i className="fas fa-sync-alt" /> Refresh
          </button>
        }
      />

      {error && (
        <div className="counselor-alert-warning" style={{ marginBottom: 20, padding: 12, background: '#fdeaec', borderRadius: 8, color: '#e84855' }}>
          <i className="fas fa-exclamation-triangle" style={{ marginRight: 8 }} />
          {error}
        </div>
      )}

      <div className="counselor-card">
        <SH title="History" count={requests.length} />

        {requests.length === 0 ? (
          <Empty msg="No processed requests yet" icon="fa-inbox" />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="counselor-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student</th>
                  <th>Trainer</th>
                  <th>Sessions</th>
                  <th>Topics Covered</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r, i) => (
                  <tr key={r.id}>
                    <td style={{ color: T.slate, fontSize: 12 }}>{i + 1}</td>
                    <td style={{ fontWeight: 600 }}>{r.student_name || r.student?.first_name || '—'}</td>
                    <td>{r.trainer_name || r.trainer?.first_name || '—'}</td>
                    <td>{r.sessions_completed || 0}/{r.total_sessions || 0}</td>
                    <td style={{ maxWidth: 250 }}>{r.topics_covered || '—'}</td>
                    <td style={{ fontSize: 12 }}>
                      {r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') :
                        r.reviewed_at ? new Date(r.reviewed_at).toLocaleDateString('en-IN') : '—'}
                    </td>
                    <td>
                      <Badge
                        text={r.status === 'approved' ? '✅ Approved' : r.status === 'reassigned' ? '🔄 Reassigned' : r.status}
                        variant={r.status === 'approved' ? 'success' : r.status === 'reassigned' ? 'info' : 'default'}
                      />
                    </td>
                    <td style={{ maxWidth: 200, fontSize: 12, color: T.slate }}>
                      {r.counselor_notes || r.notes || '—'}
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

// ══════════════════════════════════════════════════════════════════════════════
// COUNSELOR COMPLETED STUDENTS - Branch-wise completed students with Attendance
// ══════════════════════════════════════════════════════════════════════════════
export function CounselorCompletedStudents() {
  const { user } = useAuth()
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Filter states
  const [filters, setFilters] = useState({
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
    totalBatches: 0
  })

  // Available filter options
  const [batches, setBatches] = useState([])
  const [courses, setCourses] = useState([])

  const counselorBranch = user?.branch

  // Function to fetch attendance for a single student (SAME AS ADMIN)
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

  // Function to fetch test scores for a student (SAME AS ADMIN)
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

  useEffect(() => {
    if (counselorBranch) {
      loadCompletedStudents()
    } else {
      setLoading(false)
    }
  }, [counselorBranch])

  const loadCompletedStudents = async () => {
    setLoading(true)
    try {
      // Get completed students filtered by counselor's branch
      const response = await api.get(`/completed-students/?branch=${counselorBranch}`)
      let data = response.data.results || response.data || []

      // Fetch attendance and test scores for each student (SAME AS ADMIN)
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

      const uniqueBatches = [...new Set(studentsWithData.map(s => s.batch_number).filter(Boolean))]
      const uniqueCourses = [...new Set(studentsWithData.map(s => s.course_name || s.course).filter(Boolean))]
      setBatches(uniqueBatches)
      setCourses(uniqueCourses)

      const totalSessions = studentsWithData.reduce((sum, s) => sum + (s.completed_sessions_count || s.total_sessions || 0), 0)
      setStats({
        totalGraduates: studentsWithData.length,
        totalSessions: totalSessions,
        totalBatches: uniqueBatches.length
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
    const resetFilters = { batch: '', course: '', dateFrom: '', dateTo: '', search: '' }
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

  const getAttendanceColor = (percentage) => {
    if (percentage >= 75) return T.sage
    if (percentage >= 60) return T.amber
    return T.rose
  }

  if (!counselorBranch) {
    return (
      <div className="counselor-root">
        <Styles />
        <div className="counselor-card" style={{ padding: 40, textAlign: 'center' }}>
          <i className="fas fa-building" style={{ fontSize: 48, color: T.slate, marginBottom: 16 }} />
          <h4>No Branch Assigned</h4>
          <p style={{ color: T.slate }}>You don't have a branch assigned to your account.</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="counselor-root">
        <Styles />
        <Spin />
      </div>
    )
  }

  return (
    <div className="counselor-root">
      <Styles />

      <PH
        title="🎓 Completed Students"
        sub={`Students who have successfully completed their courses - ${counselorBranch} Branch`}
      />

      {/* Statistics Cards */}
      <div className="counselor-stat-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <div className="counselor-stat-card" style={{ background: `linear-gradient(135deg, ${T.sage}, ${T.sage}cc)`, color: 'white' }}>
          <div className="counselor-stat-icon" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
            <i className="fas fa-graduation-cap" />
          </div>
          <div>
            <div className="counselor-stat-value" style={{ color: 'white' }}>{stats.totalGraduates}</div>
            <div className="counselor-stat-label" style={{ color: 'rgba(255,255,255,0.9)' }}>Total Graduates</div>
          </div>
        </div>
        <div className="counselor-stat-card" style={{ background: `linear-gradient(135deg, ${T.amber}, ${T.amber}cc)`, color: 'white' }}>
          <div className="counselor-stat-icon" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
            <i className="fas fa-layer-group" />
          </div>
          <div>
            <div className="counselor-stat-value" style={{ color: 'white' }}>{stats.totalBatches}</div>
            <div className="counselor-stat-label" style={{ color: 'rgba(255,255,255,0.9)' }}>Batches</div>
          </div>
        </div>
        <div className="counselor-stat-card" style={{ background: `linear-gradient(135deg, ${T.teal}, ${T.teal}cc)`, color: 'white' }}>
          <div className="counselor-stat-icon" style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
            <i className="fas fa-calendar-check" />
          </div>
          <div>
            <div className="counselor-stat-value" style={{ color: 'white' }}>{stats.totalSessions}</div>
            <div className="counselor-stat-label" style={{ color: 'rgba(255,255,255,0.9)' }}>Total Sessions</div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="counselor-card" style={{ marginBottom: 20 }}>
        <div style={{ padding: '12px 16px', background: '#f8fafc', borderBottom: `1px solid ${T.border}`, display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <input
            className="counselor-input"
            style={{ padding: '6px 10px', fontSize: '12px', width: '200px' }}
            placeholder="🔍 Search by name, ID, staff..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
          <select
            className="counselor-select"
            style={{ padding: '6px 10px', fontSize: '12px', width: '130px' }}
            value={filters.batch}
            onChange={(e) => handleFilterChange('batch', e.target.value)}
          >
            <option value="">All Batches</option>
            {batches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
          <select
            className="counselor-select"
            style={{ padding: '6px 10px', fontSize: '12px', width: '130px' }}
            value={filters.course}
            onChange={(e) => handleFilterChange('course', e.target.value)}
          >
            <option value="">All Courses</option>
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input
            type="date"
            className="counselor-input"
            style={{ padding: '6px 10px', fontSize: '12px', width: '130px' }}
            value={filters.dateFrom}
            onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
          />
          <span style={{ fontSize: '12px', color: T.slate }}>to</span>
          <input
            type="date"
            className="counselor-input"
            style={{ padding: '6px 10px', fontSize: '12px', width: '130px' }}
            value={filters.dateTo}
            onChange={(e) => handleFilterChange('dateTo', e.target.value)}
          />
          <button
            className="counselor-btn counselor-btn-sm counselor-btn-ghost"
            onClick={clearFilters}
            style={{ padding: '6px 12px', fontSize: '12px' }}
          >
            <i className="fas fa-times" /> Clear
          </button>
        </div>
      </div>

      {/* Completed Students Table */}
      <div className="counselor-card">
        <div className="counselor-card-header" style={{ background: `linear-gradient(135deg, ${T.sage}, ${T.sage}cc)`, color: 'white' }}>
          <h5 style={{ color: 'white', margin: 0 }}>
            <i className="fas fa-graduation-cap" style={{ marginRight: 8 }} /> Graduated Students
          </h5>
          <Badge text={`${filteredStudents.length} Records`} variant="success" />
        </div>

        {filteredStudents.length === 0 ? (
          <div style={{ padding: 60, textAlign: 'center' }}>
            <i className="fas fa-graduation-cap" style={{ fontSize: 48, color: T.slate, marginBottom: 16, opacity: 0.3 }} />
            <h4 style={{ color: T.slate }}>No completed students yet</h4>
            <p style={{ color: T.slateLight }}>Students who complete all sessions in your branch will appear here.</p>
          </div>
        ) : (
          <>
            <div style={{ overflowX: 'auto' }}>
              <table className="counselor-table">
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
                            <Avatar name={x.first_name} size={28} />
                            <div>
                              <div style={{ fontWeight: 600, fontSize: '12px' }}>{x.first_name} {x.last_name || ''}</div>
                              <div style={{ fontSize: '9px', color: T.slate }}>{x.email?.split('@')[0] || '—'}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}><Badge text={x.student_id} variant="info" /></td>
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}>
                          <Badge text={staffName} variant="primary" />
                        </td>
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}><Badge text={x.batch_number} variant="default" /></td>
                        <td style={{ padding: '10px 8px', fontSize: '11px' }}>
                          <div><strong>{x.course_name || x.course || '—'}</strong></div>
                          <div style={{ fontSize: '9px', color: T.slate }}>{x.branch || '—'}</div>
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
                          <Badge text={new Date(x.completion_date).toLocaleDateString('en-IN')} variant="success" />
                        </td>

                        {/* ATTENDANCE COLUMN - Same as Admin */}
                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}>
                          {attendancePercentage > 0 ? (
                            <div>
                              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginBottom: '4px' }}>
                                <div style={{ width: '60px', background: '#e9ecef', borderRadius: '4px', height: '6px' }}>
                                  <div style={{
                                    height: '100%',
                                    width: `${attendancePercentage}%`,
                                    background: getAttendanceColor(attendancePercentage),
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
                            <Badge text="Not Marked" variant="warning" />
                          )}
                        </td>

                        <td style={{ padding: '10px 8px', fontSize: '11px', textAlign: 'center' }}>
                          <Badge
                            text={`${avgScore}%`}
                            variant={avgScore >= 70 ? 'success' : avgScore >= 50 ? 'warning' : 'danger'}
                          />
                        </td>
                        <td style={{ padding: '10px 8px', textAlign: 'center' }}>
                          <button
                            className="counselor-btn counselor-btn-success counselor-btn-sm"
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
                <button className="counselor-btn counselor-btn-ghost counselor-btn-sm" onClick={() => goToPage(1)} disabled={currentPage === 1} style={{ padding: '4px 8px' }}>
                  <i className="fas fa-angle-double-left" />
                </button>
                <button className="counselor-btn counselor-btn-ghost counselor-btn-sm" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1} style={{ padding: '4px 8px' }}>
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
                      className={`counselor-btn ${currentPage === pageNum ? 'counselor-btn-primary' : 'counselor-btn-ghost'} counselor-btn-sm`}
                      onClick={() => goToPage(pageNum)}
                      style={{ padding: '4px 8px', minWidth: '28px' }}
                    >
                      {pageNum}
                    </button>
                  )
                })}

                <button className="counselor-btn counselor-btn-ghost counselor-btn-sm" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages} style={{ padding: '4px 8px' }}>
                  <i className="fas fa-angle-right" />
                </button>
                <button className="counselor-btn counselor-btn-ghost counselor-btn-sm" onClick={() => goToPage(totalPages)} disabled={currentPage === totalPages} style={{ padding: '4px 8px' }}>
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
