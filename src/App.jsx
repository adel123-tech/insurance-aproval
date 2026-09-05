import React, { useState, useEffect } from 'react'
import { Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom'
import {
  LayoutDashboard, FileText, Plus, Building2, BarChart3, Settings, LogOut, Bell,
  Search, Filter, Eye, CheckCircle, XCircle, Clock, AlertTriangle, TrendingUp,
  Users, Shield, FileCheck, ChevronLeft, Calendar, Phone, Mail, MapPin, User,
  Upload, Save, Send, ArrowRight, Menu, X, Award, Briefcase, CreditCard, FilePlus2,
  Check, X as XIcon, MessageSquare, Download, Printer, MoreVertical, Star
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts'

// Mock Data
const initialApplications = [
  { id: "REQ-2024-001", company: "شركة مصر للتأمين", type: "تأمين طبي", client: "أحمد محمد علي", nationalId: "29001010123456", amount: 450000, date: "2024-12-15", status: "pending", priority: "عالي", assessor: "د. سارة أحمد", docs: 4 },
  { id: "REQ-2024-002", company: "أليانز مصر", type: "تأمين سيارات", client: "منى حسين إبراهيم", nationalId: "28505020234567", amount: 180000, date: "2024-12-14", status: "approved", priority: "متوسط", assessor: "أ. محمد كمال", docs: 5 },
  { id: "REQ-2024-003", company: "شركة ثروة للتأمين", type: "تأمين حياة", client: "خالد عبدالله يوسف", nationalId: "29211130345678", amount: 750000, date: "2024-12-13", status: "under_review", priority: "عالي", assessor: "د. ليلى فؤاد", docs: 3 },
  { id: "REQ-2024-004", company: "جي أي جي مصر", type: "تأمين ممتلكات", client: "شركة النور للتجارة", nationalId: "30102040456789", amount: 1200000, date: "2024-12-12", status: "rejected", priority: "عاجل", assessor: "أ. عمر حسن", docs: 6 },
  { id: "REQ-2024-005", company: "شركة قناة السويس", type: "تأمين طبي", client: "نورا سمير محمود", nationalId: "29508050567890", amount: 320000, date: "2024-12-11", status: "pending", priority: "متوسط", assessor: "د. سارة أحمد", docs: 4 },
  { id: "REQ-2024-006", company: "مصر للتأمين التكافلي", type: "تأمين بحري", client: "شركة الملاحة المتحدة", nationalId: "31001060678901", amount: 2500000, date: "2024-12-10", status: "under_review", priority: "عالي", assessor: "أ. محمد كمال", docs: 7 },
  { id: "REQ-2024-007", company: "أكسا مصر", type: "تأمين سيارات", client: "يوسف أحمد خالد", nationalId: "29903070789012", amount: 95000, date: "2024-12-09", status: "approved", priority: "منخفض", assessor: "د. ليلى فؤاد", docs: 3 },
  { id: "REQ-2024-008", company: "المهندس للتأمين", type: "تأمين هندسي", client: "مجموعة البناء الحديث", nationalId: "30504080890123", amount: 1800000, date: "2024-12-08", status: "pending", priority: "عاجل", assessor: "أ. عمر حسن", docs: 5 },
]

const chartData = [
  { name: 'يناير', طلبات: 45, موافق: 32 },
  { name: 'فبراير', طلبات: 52, موافق: 40 },
  { name: 'مارس', طلبات: 48, موافق: 35 },
  { name: 'أبريل', طلبات: 61, موافق: 48 },
  { name: 'مايو', طلبات: 55, موافق: 42 },
  { name: 'يونيو', طلبات: 67, موافق: 55 },
  { name: 'يوليو', طلبات: 72, موافق: 60 },
  { name: 'أغسطس', طلبات: 68, موافق: 54 },
]

const pieData = [
  { name: 'موافق عليه', value: 42, color: '#10B981' },
  { name: 'قيد المراجعة', value: 28, color: '#F59E0B' },
  { name: 'قيد الانتظار', value: 18, color: '#3B82F6' },
  { name: 'مرفوض', value: 12, color: '#EF4444' },
]

const companiesData = [
  { name: "شركة مصر للتأمين", license: "FRA-001-2020", type: "تأمين عام", status: "مرخصة", rating: 4.8, requests: 342 },
  { name: "أليانز مصر", license: "FRA-002-2019", type: "تأمين عام وحياة", status: "مرخصة", rating: 4.9, requests: 298 },
  { name: "جي أي جي مصر", license: "FRA-003-2021", type: "تأمين عام", status: "مرخصة", rating: 4.6, requests: 187 },
  { name: "شركة ثروة للتأمين", license: "FRA-004-2020", type: "تأمين حياة", status: "مرخصة", rating: 4.5, requests: 165 },
  { name: "أكسا مصر", license: "FRA-005-2018", type: "تأمين عام", status: "مرخصة", rating: 4.7, requests: 210 },
  { name: "المهندس للتأمين", license: "FRA-006-2022", type: "تأمين متخصص", status: "قيد التجديد", rating: 4.3, requests: 98 },
]

function StatusBadge({ status }) {
  const map = {
    pending: { label: 'قيد الانتظار', cls: 'bg-blue-50 text-blue-700 border-blue-200', dot: 'bg-blue-500' },
    under_review: { label: 'قيد المراجعة', cls: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500' },
    approved: { label: 'موافق عليه', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
    rejected: { label: 'مرفوض', cls: 'bg-red-50 text-red-700 border-red-200', dot: 'bg-red-500' },
  }
  const s = map[status] || map.pending
  return <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${s.cls}`}><span className={`w-2 h-2 rounded-full ${s.dot}`}></span>{s.label}</span>
}

function PriorityBadge({ priority }) {
  const colors = { "عاجل": "bg-red-500", "عالي": "bg-orange-500", "متوسط": "bg-yellow-500", "منخفض": "bg-green-500" }
  return <span className={`px-2.5 py-1 rounded-full text-xs font-bold text-white ${colors[priority] || 'bg-gray-500'}`}>{priority}</span>
}

function Sidebar({ active, setMobileOpen, isMobile }) {
  const nav = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, path: '/' },
    { id: 'applications', label: 'الطلبات', icon: FileText, path: '/applications', badge: '8' },
    { id: 'new', label: 'طلب جديد', icon: FilePlus2, path: '/new-request' },
    { id: 'companies', label: 'شركات التأمين', icon: Building2, path: '/companies' },
    { id: 'reports', label: 'التقارير والتحليلات', icon: BarChart3, path: '/reports' },
    { id: 'settings', label: 'الإعدادات', icon: Settings, path: '/settings' },
  ]
  const location = useLocation()
  return (
    <aside className={`${isMobile ? 'fixed inset-0 z-50 flex' : 'hidden lg:flex'} flex-col w-[300px] bg-[#0F2440] text-white`}>
      {isMobile && <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />}
      <div className="relative bg-[#0F2440] w-[300px] flex flex-col h-full overflow-y-auto scrollbar-thin">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C9A86A] to-[#B8945A] flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-[15px] leading-none">الهيئة العامة</h1>
                <p className="text-xs text-[#C9A86A] font-semibold">للرقابة المالية</p>
                <p className="text-[10px] text-white/60">FRA - Insurance Approval</p>
              </div>
            </div>
            {isMobile && <button onClick={() => setMobileOpen(false)} className="p-2 hover:bg-white/10 rounded-lg"><X className="w-5 h-5" /></button>}
          </div>
        </div>

        <div className="p-4 flex-1">
          <p className="text-[11px] tracking-widest text-white/40 font-bold mb-3 px-3">القائمة الرئيسية</p>
          <nav className="space-y-1">
            {nav.map(item => {
              const isActive = location.pathname === item.path
              return (
                <Link key={item.id} to={item.path} onClick={() => isMobile && setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? 'bg-white text-[#0F2440] shadow-lg' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}>
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-[#0F2440]' : 'text-white/70'}`} />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${isActive ? 'bg-[#0F2440] text-white' : 'bg-[#C9A86A] text-white'}`}>{item.badge}</span>}
                  {isActive && <ChevronLeft className="w-4 h-4 text-[#0F2440]/50" />}
                </Link>
              )
            })}
          </nav>

          <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-[#C9A86A] to-[#A68B4F] relative overflow-hidden">
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-white/10 rounded-full" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-white" />
                <span className="text-sm font-bold text-white">مركز الدعم</span>
              </div>
              <p className="text-xs text-white/90 leading-relaxed mb-3">هل تحتاج مساعدة في اعتماد وثيقة تأمين؟ تواصل مع الدعم الفني</p>
              <button className="w-full bg-white text-[#8B6F2E] py-2 rounded-xl text-xs font-bold hover:bg-white/90 transition">تواصل الآن</button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
            <img src="https://i.pravatar.cc/100?img=15" alt="user" className="w-10 h-10 rounded-full border-2 border-[#C9A86A]" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">أ. محمد الشريف</p>
              <p className="text-xs text-white/60">مدير إدارة التأمين</p>
            </div>
            <LogOut className="w-4 h-4 text-white/40 hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>
    </aside>
  )
}

function Header({ onMenu }) {
  const [notifOpen, setNotifOpen] = useState(false)
  return (
    <header className="h-[70px] bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button onClick={onMenu} className="lg:hidden p-2 hover:bg-slate-100 rounded-xl"><Menu className="w-6 h-6 text-slate-700" /></button>
        <div className="hidden md:block">
          <h2 className="font-bold text-slate-800 text-lg">مرحباً، أ. محمد 👋</h2>
          <p className="text-xs text-slate-500">السبت، 5 سبتمبر 2026 • آخر تحديث منذ دقائق</p>
        </div>
      </div>
      <div className="flex items-center gap-2 lg:gap-3">
        <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 w-[280px]">
          <Search className="w-4 h-4 text-slate-400" />
          <input placeholder="ابحث عن طلب، شركة، عميل..." className="bg-transparent outline-none text-sm w-full placeholder:text-slate-400" />
        </div>
        <div className="hidden lg:flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1.5">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-xs font-bold text-emerald-700">النظام متصل</span>
        </div>
        <div className="relative">
          <button onClick={() => setNotifOpen(!notifOpen)} className="relative p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">3</span>
          </button>
          {notifOpen && (
            <div className="absolute left-0 mt-3 w-[360px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-slideIn">
              <div className="p-4 border-b flex items-center justify-between">
                <h3 className="font-bold">الإشعارات</h3>
                <span className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded-full font-bold">3 جديدة</span>
              </div>
              <div className="divide-y">
                {[
                  { title: "تمت الموافقة على الطلب REQ-2024-002", time: "منذ 10 دقائق", color: "emerald" },
                  { title: "طلب جديد يحتاج المراجعة REQ-2024-009", time: "منذ ساعة", color: "blue" },
                  { title: "تذكير: 3 طلبات قاربت مهلة المراجعة", time: "منذ ساعتين", color: "amber" },
                ].map((n, i) => (
                  <div key={i} className="p-4 hover:bg-slate-50 flex gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 bg-${n.color}-500`} style={{ background: n.color === 'emerald' ? '#10b981' : n.color === 'blue' ? '#3b82f6' : '#f59e0b' }} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{n.title}</p>
                      <p className="text-xs text-slate-500">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 bg-slate-50 text-center">
                <button className="text-sm font-bold text-[#0F2440]">عرض كل الإشعارات</button>
              </div>
            </div>
          )}
        </div>
        <div className="w-px h-8 bg-slate-200 hidden lg:block" />
        <img src="https://i.pravatar.cc/100?img=15" alt="avatar" className="w-9 h-9 rounded-full border-2 border-slate-200" />
      </div>
    </header>
  )
}

function Dashboard({ apps }) {
  const stats = [
    { label: "إجمالي الطلبات", value: "1,248", change: "+12%", icon: FileText, color: "bg-blue-500", light: "bg-blue-50", text: "text-blue-600" },
    { label: "قيد المراجعة", value: "84", change: "+8%", icon: Clock, color: "bg-amber-500", light: "bg-amber-50", text: "text-amber-600" },
    { label: "تمت الموافقة", value: "892", change: "+15%", icon: CheckCircle, color: "bg-emerald-500", light: "bg-emerald-50", text: "text-emerald-600" },
    { label: "مرفوضة", value: "47", change: "-3%", icon: XCircle, color: "bg-red-500", light: "bg-red-50", text: "text-red-600" },
  ]
  return (
    <div className="space-y-6 animate-slideIn">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <span>الرئيسية</span><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">لوحة التحكم</span>
      </div>

      {/* Title */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">لوحة تحكم اعتماد التأمين</h1>
          <p className="text-sm text-slate-500 mt-1">نظرة شاملة على أداء منظومة اعتماد وثائق التأمين بالهيئة العامة للرقابة المالية</p>
        </div>
        <div className="flex gap-2">
          <button className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-50"><Download className="w-4 h-4" /> تصدير التقرير</button>
          <Link to="/new-request" className="px-5 py-2.5 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-[#1a3560] shadow-lg"><Plus className="w-4 h-4" /> طلب اعتماد جديد</Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${s.light} flex items-center justify-center`}><s.icon className={`w-6 h-6 ${s.text}`} /></div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${s.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>{s.change}</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
            <p className="text-sm text-slate-500 font-medium">{s.label}</p>
            <div className="mt-3 flex items-center gap-1 text-xs text-slate-400"><TrendingUp className="w-3 h-3" /> مقارنة بالشهر الماضي</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">تطور الطلبات الشهرية</h3>
            <select className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 bg-white font-medium">
              <option>آخر 8 أشهر</option>
              <option>هذا العام</option>
            </select>
          </div>
          <div className="h-[260px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0F2440" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0F2440" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="طلبات" stroke="#0F2440" strokeWidth={3} fill="url(#colorReq)" />
                <Area type="monotone" dataKey="موافق" stroke="#C9A86A" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-2 text-xs font-bold">
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#0F2440]" /> إجمالي الطلبات</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#C9A86A]" /> موافق عليها</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-1">توزيع حالات الطلبات</h3>
          <p className="text-xs text-slate-500 mb-4">إجمالي 1,248 طلب حتى الآن</p>
          <div className="h-[200px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} innerRadius={60} outerRadius={85} paddingAngle={4} dataKey="value">
                  {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {pieData.map((p, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-medium">
                <span className="w-3 h-3 rounded-full" style={{ background: p.color }} />
                <span className="text-slate-600">{p.name}</span>
                <span className="font-bold mr-auto">{p.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent + Right panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b flex items-center justify-between">
            <h3 className="font-bold">أحدث الطلبات</h3>
            <Link to="/applications" className="text-sm font-bold text-[#0F2440] flex items-center gap-1 hover:gap-2 transition-all">عرض الكل <ArrowRight className="w-4 h-4 rotate-180" /></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs">
                <tr>
                  <th className="px-4 py-3 text-right font-bold">رقم الطلب</th>
                  <th className="px-4 py-3 text-right font-bold">العميل</th>
                  <th className="px-4 py-3 text-right font-bold">النوع</th>
                  <th className="px-4 py-3 text-right font-bold">الحالة</th>
                  <th className="px-4 py-3 text-right font-bold">الأولوية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {apps.slice(0, 5).map(a => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-bold text-[#0F2440]">{a.id}</td>
                    <td className="px-4 py-3">
                      <div className="font-bold">{a.client}</div>
                      <div className="text-xs text-slate-500">{a.company}</div>
                    </td>
                    <td className="px-4 py-3"><span className="bg-slate-100 px-2.5 py-1 rounded-full text-xs font-bold">{a.type}</span></td>
                    <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                    <td className="px-4 py-3"><PriorityBadge priority={a.priority} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2"><Award className="w-5 h-5 text-[#C9A86A]" /> أداء شركات التأمين</h3>
            <div className="space-y-3">
              {companiesData.slice(0, 3).map((c, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#0F2440] text-white flex items-center justify-center font-bold text-sm">{i + 1}</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate">{c.name}</p>
                    <p className="text-xs text-slate-500">{c.requests} طلب • تقييم {c.rating}</p>
                  </div>
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#0F2440] to-[#1E4A7A] rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            <h3 className="font-bold mb-2 relative">مؤشر الامتثال التنظيمي</h3>
            <p className="text-xs text-white/70 mb-4 relative">نسبة الالتزام بمعايير الهيئة</p>
            <div className="flex items-end gap-2 relative">
              <span className="text-4xl font-extrabold">94.2%</span>
              <span className="text-sm bg-emerald-500 px-2 py-1 rounded-full font-bold mb-1">+2.1%</span>
            </div>
            <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full w-[94%] bg-[#C9A86A] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Applications({ apps, setApps }) {
  const [q, setQ] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const navigate = useNavigate()
  const filtered = apps.filter(a => {
    const matchQ = !q || a.id.includes(q) || a.client.includes(q) || a.company.includes(q)
    const matchS = statusFilter === "all" || a.status === statusFilter
    return matchQ && matchS
  })

  const handleStatus = (id, newStatus) => {
    setApps(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a))
  }

  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">إدارة الطلبات</span>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">إدارة طلبات الاعتماد</h1>
          <p className="text-sm text-slate-500">عرض ومراجعة جميع طلبات اعتماد وثائق التأمين المقدمة للهيئة</p>
        </div>
        <Link to="/new-request" className="bg-[#0F2440] text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-[#1a3560] self-start"><Plus className="w-4 h-4" /> طلب جديد</Link>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="flex-1 flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
            <Search className="w-5 h-5 text-slate-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="ابحث برقم الطلب، اسم العميل، أو شركة التأمين..." className="flex-1 bg-transparent outline-none text-sm" />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {[
              { id: 'all', label: 'الكل' },
              { id: 'pending', label: 'انتظار' },
              { id: 'under_review', label: 'مراجعة' },
              { id: 'approved', label: 'موافق' },
              { id: 'rejected', label: 'مرفوض' },
            ].map(f => (
              <button key={f.id} onClick={() => setStatusFilter(f.id)} className={`px-4 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap border ${statusFilter === f.id ? 'bg-[#0F2440] text-white border-[#0F2440]' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}>{f.label}</button>
            ))}
            <button className="p-2.5 bg-white border border-slate-200 rounded-xl hover:bg-slate-50"><Filter className="w-5 h-5 text-slate-600" /></button>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map(app => (
          <div key={app.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition group">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex gap-4 flex-1">
                <div className="hidden md:flex w-14 h-14 rounded-xl bg-[#0F2440] items-center justify-center text-white font-mono font-bold text-xs shrink-0">
                  {app.id.split('-').pop()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono font-extrabold text-[#0F2440]">{app.id}</span>
                    <StatusBadge status={app.status} />
                    <PriorityBadge priority={app.priority} />
                    <span className="text-xs text-slate-500 flex items-center gap-1"><Calendar className="w-3 h-3" />{app.date}</span>
                  </div>
                  <h3 className="font-bold text-slate-900">{app.client} <span className="font-normal text-slate-500">• {app.company}</span></h3>
                  <div className="flex flex-wrap gap-2 mt-2 text-xs">
                    <span className="bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full flex items-center gap-1"><Briefcase className="w-3 h-3" />{app.type}</span>
                    <span className="bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full flex items-center gap-1"><CreditCard className="w-3 h-3" />{app.amount.toLocaleString('ar-EG')} ج.م</span>
                    <span className="bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full flex items-center gap-1"><FileCheck className="w-3 h-3" />{app.docs} مستندات</span>
                    <span className="bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full flex items-center gap-1"><User className="w-3 h-3" />{app.assessor}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 lg:flex-col xl:flex-row">
                <button onClick={() => navigate(`/applications/${app.id}`)} className="flex-1 lg:flex-none px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-50"><Eye className="w-4 h-4" /> عرض</button>
                {app.status === 'pending' && (
                  <>
                    <button onClick={() => handleStatus(app.id, 'under_review')} className="px-4 py-2 bg-amber-500 text-white rounded-xl text-sm font-bold hover:bg-amber-600">مراجعة</button>
                    <button onClick={() => handleStatus(app.id, 'approved')} className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600 flex items-center gap-1"><Check className="w-4 h-4" />موافقة</button>
                  </>
                )}
                {app.status === 'under_review' && (
                  <>
                    <button onClick={() => handleStatus(app.id, 'approved')} className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600">اعتماد</button>
                    <button onClick={() => handleStatus(app.id, 'rejected')} className="px-4 py-2 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600">رفض</button>
                  </>
                )}
                <button className="p-2 hover:bg-slate-50 rounded-xl"><MoreVertical className="w-5 h-5 text-slate-400" /></button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center py-16 bg-white rounded-2xl border border-dashed"><FileText className="w-12 h-12 mx-auto text-slate-300 mb-3" /><p className="font-bold text-slate-600">لا توجد نتائج</p><p className="text-sm text-slate-500">جرب تغيير كلمات البحث أو الفلتر</p></div>}
      </div>
    </div>
  )
}

function ApplicationDetail({ apps, setApps }) {
  const { id } = { id: window.location.pathname.split('/').pop() } // fallback, but we will get via router param manually? We'll parse from location
  const location = useLocation()
  const appId = location.pathname.split('/')[2]
  const app = apps.find(a => a.id === appId) || apps[0]
  const navigate = useNavigate()
  const [note, setNote] = useState("")
  const [showApprove, setShowApprove] = useState(false)

  if (!app) return <div className="p-8 text-center">الطلب غير موجود</div>

  const steps = [
    { title: "تقديم الطلب", date: app.date, done: true, desc: "تم تقديم الطلب عبر المنصة" },
    { title: "المراجعة الأولية", date: "2024-12-16", done: app.status !== 'pending', desc: "فحص المستندات والبيانات" },
    { title: "دراسة فنية واكتوارية", date: "2024-12-17", done: app.status === 'approved' || app.status === 'rejected', desc: "تقييم المخاطر والتسعير" },
    { title: "القرار النهائي", date: app.status === 'approved' || app.status === 'rejected' ? "2024-12-18" : null, done: app.status === 'approved' || app.status === 'rejected', desc: app.status === 'approved' ? "تم اعتماد الوثيقة" : app.status === 'rejected' ? "تم رفض الطلب" : "بانتظار القرار" },
  ]

  const updateStatus = (s) => {
    setApps(prev => prev.map(a => a.id === app.id ? { ...a, status: s } : a))
    setShowApprove(false)
  }

  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><Link to="/applications" className="hover:text-slate-800">الطلبات</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">{app.id}</span>
      </div>

      <div className="flex flex-col lg:flex-row justify-between gap-4">
        <div className="flex gap-4">
          <button onClick={() => navigate('/applications')} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50"><ArrowRight className="w-5 h-5" /></button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-extrabold">{app.id}</h1>
              <StatusBadge status={app.status} />
              <PriorityBadge priority={app.priority} />
            </div>
            <p className="text-sm text-slate-500">{app.type} • {app.company} • مقدم بتاريخ {app.date}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold flex items-center gap-2"><Printer className="w-4 h-4" /> طباعة</button>
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold flex items-center gap-2"><Download className="w-4 h-4" /> تحميل</button>
          {app.status === 'pending' && <button onClick={() => setShowApprove(true)} className="px-5 py-2 bg-[#0F2440] text-white rounded-xl text-sm font-bold">اتخاذ إجراء</button>}
          {app.status === 'under_review' && <button onClick={() => setShowApprove(true)} className="px-5 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold">اعتماد / رفض</button>}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold mb-4">تتبع حالة الطلب</h3>
            <div className="relative">
              <div className="absolute right-4 top-2 bottom-2 w-0.5 bg-slate-200" />
              <div className="space-y-6">
                {steps.map((s, i) => (
                  <div key={i} className="relative flex gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0 z-10 ${s.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-300 text-slate-400'}`}>
                      {s.done ? <Check className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="flex items-center gap-2">
                        <h4 className={`font-bold text-sm ${s.done ? 'text-slate-900' : 'text-slate-500'}`}>{s.title}</h4>
                        {s.date && <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">{s.date}</span>}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold mb-4">بيانات الطلب التفصيلية</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-xs font-bold tracking-widest text-slate-400">بيانات العميل</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span className="text-slate-500">الاسم</span><span className="font-bold">{app.client}</span></div>
                  <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span className="text-slate-500">الرقم القومي</span><span className="font-mono font-bold">{app.nationalId}</span></div>
                  <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span className="text-slate-500">شركة التأمين</span><span className="font-bold">{app.company}</span></div>
                  <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span className="text-slate-500">نوع التأمين</span><span className="font-bold">{app.type}</span></div>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-xs font-bold tracking-widest text-slate-400">بيانات الوثيقة</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span className="text-slate-500">مبلغ التأمين</span><span className="font-bold text-[#0F2440]">{app.amount.toLocaleString('ar-EG')} ج.م</span></div>
                  <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span className="text-slate-500">القسط السنوي</span><span className="font-bold">{(app.amount * 0.03).toLocaleString('ar-EG')} ج.م</span></div>
                  <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span className="text-slate-500">مدة الوثيقة</span><span className="font-bold">12 شهر</span></div>
                  <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span className="text-slate-500">المسؤول</span><span className="font-bold">{app.assessor}</span></div>
                </div>
              </div>
            </div>
            <div className="mt-6">
              <h4 className="font-bold text-sm mb-3">المستندات المرفقة ({app.docs})</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {['طلب الاعتماد موقع', 'صورة الرقم القومي', 'تقرير المعاينة', 'عرض السعر الاكتواري'].slice(0, app.docs).map((d, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl hover:bg-slate-50">
                    <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center"><FileText className="w-5 h-5 text-red-500" /></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate">{d}.pdf</p>
                      <p className="text-xs text-slate-500">2.4 MB • تم الرفع {app.date}</p>
                    </div>
                    <Eye className="w-4 h-4 text-slate-400" />
                    <Download className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-[#0F2440]" /> الملاحظات والمراسلات</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <img src="https://i.pravatar.cc/100?img=12" className="w-8 h-8 rounded-full" alt="" />
                <div className="flex-1 bg-slate-50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-1"><span className="font-bold text-sm">د. سارة أحمد</span><span className="text-xs bg-white border px-2 py-0.5 rounded-full">مراجع فني</span><span className="text-xs text-slate-500">منذ ساعتين</span></div>
                  <p className="text-sm text-slate-700">المستندات مستوفاة، يرجى مراجعة تقرير المعاينة قبل الاعتماد النهائي. القيمة التأمينية مناسبة لنوع الخطر.</p>
                </div>
              </div>
              <div className="flex gap-2">
                <img src="https://i.pravatar.cc/100?img=15" className="w-8 h-8 rounded-full" alt="" />
                <div className="flex-1 flex gap-2">
                  <input value={note} onChange={e => setNote(e.target.value)} placeholder="أضف ملاحظة أو استفسار..." className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#0F2440]" />
                  <button className="px-5 py-2.5 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-2"><Send className="w-4 h-4" /> إرسال</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold mb-4">إجراءات سريعة</h3>
            <div className="space-y-2">
              <button onClick={() => updateStatus('approved')} className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2"><CheckCircle className="w-5 h-5" /> اعتماد الطلب</button>
              <button onClick={() => updateStatus('rejected')} className="w-full py-3 bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded-xl font-bold flex items-center justify-center gap-2"><XCircle className="w-5 h-5" /> رفض الطلب</button>
              <button onClick={() => updateStatus('under_review')} className="w-full py-3 bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100 rounded-xl font-bold flex items-center justify-center gap-2"><Clock className="w-5 h-5" /> إحالة للمراجعة</button>
            </div>
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-xs font-bold text-blue-800 flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> تنبيه تنظيمي</p>
              <p className="text-xs text-blue-700 mt-1 leading-relaxed">يجب إصدار القرار خلال 15 يوم عمل من تاريخ الاستيفاء طبقاً لقرار الهيئة 122 لسنة 2023.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold mb-3">معلومات التواصل</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><Phone className="w-4 h-4" /></div><span className="font-mono">0100 123 4567</span></div>
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><Mail className="w-4 h-4" /></div><span>client@example.com</span></div>
              <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><MapPin className="w-4 h-4" /></div><span>القاهرة، مصر</span></div>
            </div>
          </div>

          <div className="bg-[#0F2440] rounded-2xl p-6 text-white">
            <h3 className="font-bold mb-2">هل تحتاج مساعدة؟</h3>
            <p className="text-xs text-white/70 mb-4">تواصل مع إدارة الرقابة على التأمين للاستفسار عن إجراءات الاعتماد.</p>
            <div className="text-xs space-y-1 text-white/90">
              <p>📞 19053 - الخط الساخن للهيئة</p>
              <p>✉️ insurance@fra.gov.eg</p>
            </div>
          </div>
        </div>
      </div>

      {showApprove && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-slideIn">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-extrabold text-lg">اتخاذ قرار بشأن الطلب</h3>
              <button onClick={() => setShowApprove(false)} className="p-2 hover:bg-slate-100 rounded-xl"><XIcon className="w-5 h-5" /></button>
            </div>
            <p className="text-sm text-slate-600 mb-4">رقم الطلب: <span className="font-mono font-bold">{app.id}</span></p>
            <textarea placeholder="أضف ملاحظات القرار (اختياري)..." rows={4} className="w-full border border-slate-200 rounded-xl p-3 text-sm outline-none focus:border-[#0F2440] mb-4" />
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => updateStatus('approved')} className="py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600">اعتماد ✓</button>
              <button onClick={() => updateStatus('rejected')} className="py-3 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600">رفض ✕</button>
            </div>
            <button onClick={() => setShowApprove(false)} className="w-full mt-3 py-2.5 bg-slate-100 rounded-xl font-bold text-sm">إلغاء</button>
          </div>
        </div>
      )}
    </div>
  )
}

function NewRequest({ apps, setApps }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    company: "", type: "", client: "", nationalId: "", phone: "", amount: "", duration: "12", desc: ""
  })
  const [error, setError] = useState("")

  const submit = () => {
    if (!form.client || !form.nationalId || !form.company || !form.type || !form.amount) {
      setError("يرجى ملء جميع الحقول المطلوبة")
      return
    }
    const newApp = {
      id: `REQ-2024-${String(apps.length + 9).padStart(3, '0')}`,
      company: form.company,
      type: form.type,
      client: form.client,
      nationalId: form.nationalId,
      amount: parseInt(form.amount) || 0,
      date: new Date().toISOString().slice(0, 10),
      status: "pending",
      priority: "متوسط",
      assessor: "لم يُعين بعد",
      docs: 2
    }
    setApps([newApp, ...apps])
    navigate('/applications')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><Link to="/applications" className="hover:text-slate-800">الطلبات</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">طلب اعتماد جديد</span>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <h1 className="text-xl font-extrabold">تقديم طلب اعتماد وثيقة تأمين</h1>
        <p className="text-sm text-slate-500 mt-1">يتم تقديم الطلب للهيئة العامة للرقابة المالية وفقاً لأحكام قانون التأمين الموحد</p>

        <div className="flex items-center gap-2 mt-6">
          {[
            { n: 1, label: "بيانات الوثيقة" },
            { n: 2, label: "بيانات العميل" },
            { n: 3, label: "المستندات" },
          ].map(s => (
            <React.Fragment key={s.n}>
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${step >= s.n ? 'bg-[#0F2440] border-[#0F2440] text-white' : 'bg-white border-slate-200 text-slate-400'}`}>{s.n}</div>
                <span className={`text-sm font-bold hidden sm:block ${step >= s.n ? 'text-[#0F2440]' : 'text-slate-400'}`}>{s.label}</span>
              </div>
              {s.n < 3 && <div className={`flex-1 h-0.5 mx-2 ${step > s.n ? 'bg-[#0F2440]' : 'bg-slate-200'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        {step === 1 && (
          <div className="space-y-5">
            <h3 className="font-bold flex items-center gap-2"><Shield className="w-5 h-5 text-[#0F2440]" /> بيانات الوثيقة التأمينية</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold text-slate-700">شركة التأمين *</label>
                <select value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#0F2440]">
                  <option value="">اختر شركة التأمين</option>
                  {companiesData.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700">نوع التأمين *</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#0F2440]">
                  <option value="">اختر نوع التأمين</option>
                  <option>تأمين طبي</option>
                  <option>تأمين سيارات</option>
                  <option>تأمين حياة</option>
                  <option>تأمين ممتلكات</option>
                  <option>تأمين بحري</option>
                  <option>تأمين هندسي</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700">مبلغ التأمين (ج.م) *</label>
                <input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="مثال: 500000" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0F2440]" />
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700">مدة الوثيقة</label>
                <select value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#0F2440]">
                  <option value="12">12 شهر</option>
                  <option value="6">6 أشهر</option>
                  <option value="24">24 شهر</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-bold text-slate-700">وصف التغطية التأمينية</label>
                <textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} rows={3} placeholder="اشرح نطاق التغطية والأخطار المؤمن ضدها..." className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0F2440]" />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h3 className="font-bold flex items-center gap-2"><User className="w-5 h-5 text-[#0F2440]" /> بيانات العميل / المؤمن له</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="text-sm font-bold">الاسم بالكامل *</label>
                <input value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} placeholder="الاسم الرباعي كما في الرقم القومي" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0F2440]" />
              </div>
              <div>
                <label className="text-sm font-bold">الرقم القومي / السجل التجاري *</label>
                <input value={form.nationalId} onChange={e => setForm({ ...form, nationalId: e.target.value })} placeholder="14 رقم" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0F2440] font-mono" />
              </div>
              <div>
                <label className="text-sm font-bold">رقم الهاتف</label>
                <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="01xxxxxxxxx" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0F2440] font-mono" />
              </div>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <p className="text-xs font-bold text-amber-800">تنبيه</p>
              <p className="text-xs text-amber-700 mt-1">يجب أن تكون بيانات العميل مطابقة للمستندات الرسمية، وأي اختلاف قد يؤدي لتأخير الاعتماد.</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h3 className="font-bold flex items-center gap-2"><Upload className="w-5 h-5 text-[#0F2440]" /> المستندات المطلوبة</h3>
            <div className="grid gap-3">
              {[
                { title: "طلب الاعتماد موقع من الشركة", req: true, desc: "PDF - موقع ومختوم" },
                { title: "صورة الرقم القومي / السجل التجاري", req: true, desc: "PDF / JPG" },
                { title: "تقرير المعاينة الفنية", req: false, desc: "للتأمينات العينية والهندسية" },
                { title: "الدراسة الاكتوارية وعرض السعر", req: true, desc: "PDF" },
              ].map((d, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border-2 border-dashed border-slate-200 rounded-xl hover:border-[#0F2440]/30 hover:bg-slate-50 transition cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#0F2440]/10 flex items-center justify-center"><Upload className="w-6 h-6 text-[#0F2440]" /></div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">{d.title} {d.req && <span className="text-red-500">*</span>}</p>
                    <p className="text-xs text-slate-500">{d.desc}</p>
                  </div>
                  <span className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold">اختيار ملف</span>
                </div>
              ))}
            </div>
            <label className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl cursor-pointer">
              <input type="checkbox" className="mt-1" defaultChecked />
              <span className="text-xs leading-relaxed text-slate-700">أقر بأن جميع البيانات والمستندات المقدمة صحيحة وأتحمل المسؤولية القانونية عن أي بيانات غير صحيحة، وأوافق على خضوع الوثيقة لرقابة الهيئة العامة للرقابة المالية.</span>
            </label>
          </div>
        )}

        {error && <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 font-bold">{error}</div>}

        <div className="flex justify-between mt-8 pt-6 border-t">
          <button onClick={() => step > 1 ? setStep(step - 1) : navigate('/applications')} className="px-6 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-sm flex items-center gap-2"><ArrowRight className="w-4 h-4" /> {step === 1 ? 'إلغاء' : 'السابق'}</button>
          {step < 3 ? (
            <button onClick={() => { setError(""); setStep(step + 1) }} className="px-8 py-2.5 bg-[#0F2440] text-white rounded-xl font-bold text-sm flex items-center gap-2">التالي <ChevronLeft className="w-4 h-4" /></button>
          ) : (
            <button onClick={submit} className="px-8 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm flex items-center gap-2"><Send className="w-4 h-4" /> تقديم الطلب</button>
          )}
        </div>
      </div>
    </div>
  )
}

function Companies() {
  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">شركات التأمين</span>
      </div>
      <div>
        <h1 className="text-2xl font-extrabold">شركات التأمين المرخصة</h1>
        <p className="text-sm text-slate-500">قائمة الشركات الخاضعة لرقابة الهيئة العامة للرقابة المالية</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center"><Building2 className="w-6 h-6 text-blue-600" /></div>
          <div><p className="text-2xl font-extrabold">42</p><p className="text-xs text-slate-500 font-bold">شركة مرخصة</p></div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center"><Shield className="w-6 h-6 text-emerald-600" /></div>
          <div><p className="text-2xl font-extrabold">38</p><p className="text-xs text-slate-500 font-bold">ترخيص ساري</p></div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center"><AlertTriangle className="w-6 h-6 text-amber-600" /></div>
          <div><p className="text-2xl font-extrabold">4</p><p className="text-xs text-slate-500 font-bold">قيد التجديد</p></div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b flex items-center justify-between">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2">
            <Search className="w-4 h-4 text-slate-400" /><input placeholder="ابحث عن شركة..." className="bg-transparent outline-none text-sm w-[220px]" />
          </div>
          <button className="hidden md:flex px-4 py-2 bg-[#0F2440] text-white rounded-xl text-sm font-bold items-center gap-2"><Plus className="w-4 h-4" /> إضافة شركة</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs">
              <tr>
                <th className="px-4 py-3 text-right">الشركة</th>
                <th className="px-4 py-3 text-right">رقم الترخيص</th>
                <th className="px-4 py-3 text-right">النشاط</th>
                <th className="px-4 py-3 text-right">الحالة</th>
                <th className="px-4 py-3 text-right">التقييم</th>
                <th className="px-4 py-3 text-right">الطلبات</th>
                <th className="px-4 py-3 text-right">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {companiesData.map((c, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#0F2440] text-white flex items-center justify-center font-bold text-sm">{c.name[0]}</div>
                      <span className="font-bold">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4 font-mono text-xs bg-slate-50 rounded-lg inline-block mt-3 mx-4 border">{c.license}</td>
                  <td className="px-4 py-4"><span className="bg-slate-100 px-2.5 py-1 rounded-full text-xs font-bold">{c.type}</span></td>
                  <td className="px-4 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${c.status === 'مرخصة' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>{c.status}</span></td>
                  <td className="px-4 py-4"><span className="flex items-center gap-1 font-bold"><Star className="w-4 h-4 text-amber-400 fill-amber-400" />{c.rating}</span></td>
                  <td className="px-4 py-4 font-bold">{c.requests}</td>
                  <td className="px-4 py-4"><button className="p-2 hover:bg-slate-100 rounded-lg"><Eye className="w-4 h-4 text-slate-500" /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function Reports() {
  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">التقارير والتحليلات</span>
      </div>
      <div className="flex flex-col lg:flex-row justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">التقارير والتحليلات</h1>
          <p className="text-sm text-slate-500">تحليلات شاملة لأداء منظومة اعتماد التأمين</p>
        </div>
        <div className="flex gap-2">
          <select className="border border-slate-200 rounded-xl px-4 py-2 text-sm bg-white font-bold"><option>2024</option><option>2023</option></select>
          <button className="px-5 py-2 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-2"><Download className="w-4 h-4" /> تصدير Excel</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "متوسط زمن الاعتماد", value: "6.2 يوم", sub: "المستهدف: 7 أيام", color: "emerald" },
          { label: "معدل الموافقة", value: "89.3%", sub: "+4.2% عن العام الماضي", color: "blue" },
          { label: "إجمالي الأقساط المعتمدة", value: "4.2 مليار ج.م", sub: "هذا العام", color: "amber" },
          { label: "رضا المتعاملين", value: "4.7 / 5", sub: "استبيان الربع الأخير", color: "violet" },
        ].map((k, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200">
            <p className="text-xs font-bold text-slate-500">{k.label}</p>
            <p className="text-xl font-extrabold mt-1">{k.value}</p>
            <p className="text-xs text-slate-500 mt-1">{k.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="font-bold mb-4">الطلبات حسب نوع التأمين</h3>
          <div className="h-[260px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'طبي', count: 320 },
                { name: 'سيارات', count: 280 },
                { name: 'حياة', count: 195 },
                { name: 'ممتلكات', count: 150 },
                { name: 'بحري', count: 85 },
                { name: 'هندسي', count: 70 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0F2440" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h3 className="font-bold mb-4">اتجاه زمن المعالجة (بالأيام)</h3>
          <div className="h-[260px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={[
                { m: 'يناير', days: 8.2 },
                { m: 'فبراير', days: 7.8 },
                { m: 'مارس', days: 7.1 },
                { m: 'أبريل', days: 6.8 },
                { m: 'مايو', days: 6.5 },
                { m: 'يونيو', days: 6.2 },
                { m: 'يوليو', days: 5.9 },
                { m: 'أغسطس', days: 6.2 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="m" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="days" stroke="#C9A86A" strokeWidth={3} dot={{ fill: '#0F2440', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-center text-slate-500 mt-2">يشهد زمن الاعتماد انخفاضاً مستمراً بفضل الأتمتة</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-bold mb-4">تقرير الأداء الشهري - أغسطس 2024</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr className="text-slate-500 text-xs">
                <th className="px-4 py-3 text-right">المؤشر</th>
                <th className="px-4 py-3 text-center">المستهدف</th>
                <th className="px-4 py-3 text-center">المحقق</th>
                <th className="px-4 py-3 text-center">النسبة</th>
                <th className="px-4 py-3 text-center">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {[
                { k: "إجمالي الطلبات المعالجة", t: 70, a: 68, p: "97%" },
                { k: "الطلبات المعتمدة", t: 60, a: 54, p: "90%" },
                { k: "متوسط زمن الرد", t: "7 أيام", a: "6.2 يوم", p: "112%" },
                { k: "الالتزام بالضوابط", t: "100%", a: "98.5%", p: "98.5%" },
              ].map((r, i) => (
                <tr key={i}>
                  <td className="px-4 py-3 font-bold">{r.k}</td>
                  <td className="px-4 py-3 text-center">{r.t}</td>
                  <td className="px-4 py-3 text-center font-bold">{r.a}</td>
                  <td className="px-4 py-3 text-center"><span className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-bold text-xs">{r.p}</span></td>
                  <td className="px-4 py-3 text-center"><CheckCircle className="w-5 h-5 text-emerald-500 mx-auto" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function SettingsPage() {
  return (
    <div className="max-w-3xl space-y-6 animate-slideIn">
      <h1 className="text-2xl font-extrabold">الإعدادات</h1>
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-bold mb-4">إعدادات الحساب</h3>
        <div className="flex items-center gap-4 mb-6">
          <img src="https://i.pravatar.cc/100?img=15" className="w-16 h-16 rounded-2xl" alt="" />
          <div>
            <p className="font-bold">أ. محمد الشريف</p>
            <p className="text-sm text-slate-500">مدير إدارة التأمين - الهيئة العامة للرقابة المالية</p>
            <button className="text-xs font-bold text-[#0F2440] mt-1">تغيير الصورة</button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="text-sm font-bold">البريد الإلكتروني</label><input defaultValue="m.elsherif@fra.gov.eg" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm" /></div>
          <div><label className="text-sm font-bold">رقم الهاتف</label><input defaultValue="0100 123 4567" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-mono" /></div>
          <div><label className="text-sm font-bold">اللغة</label><select className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white"><option>العربية</option><option>English</option></select></div>
          <div><label className="text-sm font-bold">المنطقة الزمنية</label><select className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm bg-white"><option>القاهرة (GMT+2)</option></select></div>
        </div>
        <button className="mt-6 px-6 py-2.5 bg-[#0F2440] text-white rounded-xl font-bold text-sm flex items-center gap-2"><Save className="w-4 h-4" /> حفظ التغييرات</button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-bold mb-4">إعدادات النظام</h3>
        <div className="space-y-4">
          {[
            { title: "إشعارات البريد للطلبات الجديدة", desc: "استقبال تنبيه عند تقديم طلب جديد", on: true },
            { title: "الموافقة التلقائية للطلبات المستوفاة", desc: "تفعيل الاعتماد الآلي للحالات البسيطة", on: false },
            { title: "التدقيق اللغوي للمستندات", desc: "فحص المستندات تلقائياً", on: true },
          ].map((s, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div><p className="font-bold text-sm">{s.title}</p><p className="text-xs text-slate-500">{s.desc}</p></div>
              <div className={`w-12 h-6 rounded-full p-1 flex items-center transition ${s.on ? 'bg-[#0F2440] justify-end' : 'bg-slate-300 justify-start'}`}><div className="w-4 h-4 bg-white rounded-full" /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Login({ onLogin }) {
  const [u, setU] = useState("admin@fra.gov.eg")
  const [p, setP] = useState("123456")
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 bg-[#0F2440] relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-72 h-72 bg-[#C9A86A] rounded-full blur-[120px]" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-600 rounded-full blur-[120px]" />
        </div>
        <div className="relative text-white max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center mb-6 border border-white/20"><Shield className="w-8 h-8 text-[#C9A86A]" /></div>
          <h1 className="text-3xl font-extrabold leading-tight">نظام اعتماد التأمين<br /><span className="text-[#C9A86A]">الهيئة العامة للرقابة المالية</span></h1>
          <p className="mt-4 text-white/70 leading-relaxed">منصة موحدة لاعتماد وثائق التأمين ومتابعة الطلبات وفقاً لأحكام قانون التأمين الموحد ولائحته التنفيذية.</p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10"><p className="text-2xl font-extrabold">42</p><p className="text-xs text-white/60">شركة مرخصة</p></div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10"><p className="text-2xl font-extrabold">1.2k</p><p className="text-xs text-white/60">طلب معتمد</p></div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10"><p className="text-2xl font-extrabold">6.2</p><p className="text-xs text-white/60">أيام متوسط</p></div>
          </div>
          <p className="mt-8 text-xs text-white/40">© 2026 Financial Regulatory Authority - Egypt. جميع الحقوق محفوظة.</p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-[#F4F7FA]">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 justify-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-[#0F2440] flex items-center justify-center"><Shield className="w-7 h-7 text-[#C9A86A]" /></div>
            <div className="text-right"><p className="font-extrabold leading-none">الهيئة العامة للرقابة المالية</p><p className="text-xs text-slate-500">نظام اعتماد التأمين</p></div>
          </div>
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
            <h2 className="text-2xl font-extrabold text-slate-900">تسجيل الدخول</h2>
            <p className="text-sm text-slate-500 mt-1">ادخل بياناتك للوصول إلى لوحة التحكم</p>
            <div className="mt-6 space-y-4">
              <div>
                <label className="text-sm font-bold text-slate-700">البريد الإلكتروني</label>
                <div className="relative mt-1">
                  <Mail className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                  <input value={u} onChange={e => setU(e.target.value)} className="w-full border border-slate-200 rounded-xl pr-10 pl-4 py-3 text-sm outline-none focus:border-[#0F2440] focus:ring-2 focus:ring-[#0F2440]/10" placeholder="name@fra.gov.eg" />
                </div>
              </div>
              <div>
                <label className="text-sm font-bold text-slate-700">كلمة المرور</label>
                <div className="relative mt-1">
                  <input type="password" value={p} onChange={e => setP(e.target.value)} className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0F2440] focus:ring-2 focus:ring-[#0F2440]/10" placeholder="••••••••" />
                </div>
                <div className="flex justify-between mt-2">
                  <label className="flex items-center gap-2 text-xs"><input type="checkbox" defaultChecked /> تذكرني</label>
                  <a className="text-xs font-bold text-[#0F2440]">نسيت كلمة المرور؟</a>
                </div>
              </div>
              <button onClick={onLogin} className="w-full py-3 bg-[#0F2440] hover:bg-[#1a3560] text-white rounded-xl font-bold shadow-lg flex items-center justify-center gap-2">دخول النظام <ChevronLeft className="w-4 h-4" /></button>
              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200" /></div>
                <div className="relative flex justify-center"><span className="bg-white px-3 text-xs text-slate-400">أو</span></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button className="py-2.5 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50">دخول كمراجع</button>
                <button className="py-2.5 border border-slate-200 rounded-xl text-xs font-bold hover:bg-slate-50">دخول كشركة تأمين</button>
              </div>
              <p className="text-xs text-center text-slate-400">للتجربة: اضغط دخول مباشرة (أي بيانات تعمل)</p>
            </div>
          </div>
          <p className="text-center text-xs text-slate-500 mt-6">تواجه مشكلة؟ تواصل مع الدعم الفني 19053</p>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [apps, setApps] = useState(() => {
    const saved = localStorage.getItem('fra-apps')
    return saved ? JSON.parse(saved) : initialApplications
  })
  const [isLogged, setIsLogged] = useState(() => localStorage.getItem('fra-logged') === '1')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem('fra-apps', JSON.stringify(apps))
  }, [apps])
  useEffect(() => {
    localStorage.setItem('fra-logged', isLogged ? '1' : '0')
  }, [isLogged])

  if (!isLogged) return <Login onLogin={() => setIsLogged(true)} />

  return (
    <div className="min-h-screen flex bg-[#F4F7FA]" dir="rtl">
      <Sidebar active="dashboard" setMobileOpen={setMobileOpen} isMobile={false} />
      {mobileOpen && <Sidebar setMobileOpen={setMobileOpen} isMobile={true} />}

      <div className="flex-1 flex flex-col min-w-0">
        <Header onMenu={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard apps={apps} />} />
            <Route path="/applications" element={<Applications apps={apps} setApps={setApps} />} />
            <Route path="/applications/:id" element={<ApplicationDetail apps={apps} setApps={setApps} />} />
            <Route path="/new-request" element={<NewRequest apps={apps} setApps={setApps} />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>

          <footer className="mt-12 pt-6 border-t border-slate-200 flex flex-col md:flex-row justify-between gap-2 text-xs text-slate-500">
            <span>© 2026 الهيئة العامة للرقابة المالية - جمهورية مصر العربية. جميع الحقوق محفوظة.</span>
            <span className="flex items-center gap-4">
              <span>الإصدار 2.4.0</span>
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse inline-block" /> النظام يعمل بكفاءة
            </span>
          </footer>
        </main>
      </div>
    </div>
  )
}
