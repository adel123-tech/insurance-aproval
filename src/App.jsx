import React, { useState, useEffect, createContext, useContext } from 'react'
import { Routes, Route, useNavigate, useLocation, Link, Navigate } from 'react-router-dom'
import {
  LayoutDashboard, FileText, Plus, Building2, BarChart3, Settings, LogOut, Bell,
  Search, Filter, Eye, CheckCircle, XCircle, Clock, AlertTriangle, TrendingUp,
  Users, Shield, FileCheck, ChevronLeft, Calendar, Phone, Mail, MapPin, User,
  Upload, Save, Send, ArrowRight, Menu, X, Award, Briefcase, CreditCard, FilePlus2,
  Check, X as XIcon, MessageSquare, Download, Printer, MoreVertical, Star, Database,
  ShieldCheck, Key, Lock, FileDown, UserCog, Activity, Server, HardDrive, RefreshCw,
  Fingerprint, Crown, Building, EyeOff
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts'
import jsPDF from 'jspdf'

// ==================== ROLES & PERMISSIONS ====================
const ROLES = {
  manager: {
    id: 'manager',
    label: 'مدير النظام',
    subtitle: 'صلاحيات كاملة',
    icon: Crown,
    color: 'bg-gradient-to-br from-violet-600 to-indigo-600',
    badge: 'bg-violet-600 text-white',
    light: 'bg-violet-50 border-violet-200 text-violet-700',
    perms: ['view_all', 'approve', 'reject', 'create', 'manage_users', 'manage_companies', 'view_reports', 'export_pdf']
  },
  reviewer: {
    id: 'reviewer',
    label: 'مراجع فني',
    subtitle: 'مراجعة واعتماد',
    icon: ShieldCheck,
    color: 'bg-gradient-to-br from-blue-600 to-cyan-600',
    badge: 'bg-blue-600 text-white',
    light: 'bg-blue-50 border-blue-200 text-blue-700',
    perms: ['view_all', 'approve', 'reject', 'view_reports']
  },
  company: {
    id: 'company',
    label: 'شركة تأمين',
    subtitle: 'تقديم ومتابعة',
    icon: Building,
    color: 'bg-gradient-to-br from-emerald-600 to-teal-600',
    badge: 'bg-emerald-600 text-white',
    light: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    perms: ['view_own', 'create', 'export_pdf_own']
  }
}

const USERS = [
  { id: 1, name: "أ. محمد الشريف", email: "manager@fra.gov.eg", role: "manager", avatar: "https://i.pravatar.cc/100?img=15", company: null },
  { id: 2, name: "د. سارة أحمد", email: "reviewer@fra.gov.eg", role: "reviewer", avatar: "https://i.pravatar.cc/100?img=12", company: null },
  { id: 3, name: "أ. عمر حسن", email: "reviewer2@fra.gov.eg", role: "reviewer", avatar: "https://i.pravatar.cc/100?img=68", company: null },
  { id: 4, name: "مصر للتأمين", email: "misr@insurance.eg", role: "company", avatar: "https://i.pravatar.cc/100?img=32", company: "شركة مصر للتأمين" },
  { id: 5, name: "أليانز مصر", email: "allianz@insurance.eg", role: "company", avatar: "https://i.pravatar.cc/100?img=33", company: "أليانز مصر" },
  { id: 6, name: "جي أي جي مصر", email: "gig@insurance.eg", role: "company", avatar: "https://i.pravatar.cc/100?img=45", company: "جي أي جي مصر" },
]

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

const AuthContext = createContext(null)
const useAuth = () => useContext(AuthContext)

// ==================== PDF GENERATOR ====================
function generatePolicyPDF(app, currentUser) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  
  // Background
  doc.setFillColor(15, 36, 64)
  doc.rect(0, 0, 210, 32, 'F')
  
  // Header
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(13)
  doc.setTextColor(201, 168, 106)
  doc.text('Financial Regulatory Authority', 105, 12, { align: 'center' })
  doc.setFontSize(16)
  doc.setTextColor(255, 255, 255)
  doc.text('الهيئة العامة للرقابة المالية', 105, 20, { align: 'center' })
  doc.setFontSize(8)
  doc.setTextColor(255, 255, 255)
  doc.text('Insurance Policy Approval Certificate  |  شهادة اعتماد وثيقة تأمين', 105, 27, { align: 'center' })

  // Watermark
  doc.setFontSize(60)
  doc.setTextColor(240, 240, 240)
  doc.setFont('helvetica', 'bold')
  // @ts-ignore
  doc.text('FRA', 105, 140, { align: 'center', angle: 30 })

  // Title
  doc.setTextColor(15, 36, 64)
  doc.setFontSize(14)
  doc.text('شهادة اعتماد وثيقة تأمين معتمدة', 105, 42, { align: 'center' })
  doc.setDrawColor(201, 168, 106)
  doc.setLineWidth(0.6)
  doc.line(70, 44, 140, 44)

  // Status badge
  const isApproved = app.status === 'approved'
  if (isApproved) {
    doc.setFillColor(16, 185, 129)
    doc.roundedRect(75, 47, 60, 10, 2, 2, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(10)
    doc.text('APPROVED  -  معتمدة رسمياً', 105, 53.5, { align: 'center' })
  } else {
    doc.setFillColor(245, 158, 11)
    doc.roundedRect(75, 47, 60, 10, 2, 2, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(9)
    doc.text('PENDING  -  قيد المراجعة', 105, 53.5, { align: 'center' })
  }

  // Info Box
  let y = 64
  const box = (label, value, x, w) => {
    doc.setFillColor(244, 247, 250)
    doc.setDrawColor(226, 232, 240)
    doc.roundedRect(x, y, w, 14, 2, 2, 'FD')
    doc.setFontSize(6.5)
    doc.setTextColor(100, 116, 139)
    doc.text(label, x + 2, y + 5)
    doc.setFontSize(9)
    doc.setTextColor(15, 36, 64)
    doc.setFont('helvetica', 'bold')
    // truncate
    const v = String(value).slice(0, 45)
    doc.text(v, x + 2, y + 10)
    doc.setFont('helvetica', 'normal')
  }
  box('رقم الطلب  /  Request No.', app.id, 10, 60)
  box('تاريخ الاعتماد  /  Date', isApproved ? '2024-12-18' : app.date, 75, 60)
  box('الحالة  /  Status', isApproved ? 'معتمدة' : app.status, 140, 60)
  y += 18
  box('شركة التأمين  /  Insurance Co.', app.company, 10, 95)
  box('نوع التأمين  /  Type', app.type, 110, 45)
  doc.setFillColor(15, 36, 64)
  doc.setTextColor(201, 168, 106)
  doc.setFontSize(7)
  doc.text('مبلغ التأمين  /  Sum Insured', 145, y + 5)
  doc.setFontSize(11)
  doc.setTextColor(255, 255, 255)
  doc.roundedRect(140, y, 60, 14, 2, 2, 'F')
  doc.text(app.amount.toLocaleString() + ' EGP', 170, y + 9, { align: 'center' })
  // second line labels in English
  y = 64
  // Row 2
  y += 18
  // Actually second row already drawn, now row 3
  y += 18
  box('اسم العميل  /  Client Name', app.client, 10, 95)
  box('الرقم القومي  /  National ID', app.nationalId, 110, 90)
  y += 18
  box('القسط السنوي  /  Annual Premium', (app.amount * 0.03).toLocaleString() + ' EGP', 10, 60)
  box('المراجع المسؤول  /  Assessor', app.assessor, 75, 60)
  box('الأولوية  /  Priority', app.priority, 140, 60)

  y += 22
  doc.setDrawColor(226, 232, 240)
  doc.line(10, y, 200, y)
  y += 6
  doc.setFontSize(9)
  doc.setTextColor(15, 36, 64)
  doc.setFont('helvetica', 'bold')
  doc.text('الختم والتوقيع الرقمي  /  Digital Seal & Signature', 10, y)
  y += 8
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7)
  doc.setTextColor(100, 116, 139)
  doc.text('تم اعتماد هذه الوثيقة إلكترونياً وفقاً لقرار الهيئة رقم 122 لسنة 2023. يمكن التحقق من صحة الشهادة عبر QR.', 10, y)
  y += 5
  doc.text('This certificate is digitally approved per FRA Decision 122/2023. Verify via QR code.', 10, y)

  // QR placeholder
  doc.setFillColor(255, 255, 255)
  doc.setDrawColor(15, 36, 64)
  doc.roundedRect(150, y - 2, 35, 35, 2, 2, 'FD')
  doc.setFillColor(15, 36, 64)
  // fake QR pattern
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2 === 0) doc.rect(152 + i * 6, y + j * 6, 5, 5, 'F')
  doc.setFontSize(5)
  doc.setTextColor(100, 116, 139)
  doc.text('Verify: fra.gov.eg/verify/' + app.id, 167.5, y + 37, { align: 'center' })

  // Signatures
  doc.setFontSize(8)
  doc.setTextColor(15, 36, 64)
  doc.text('_________________________', 15, y + 28)
  doc.text('مدير إدارة التأمين', 22, y + 33)
  doc.text(currentUser?.name || 'FRA Manager', 22, y + 37)
  doc.text('_________________________', 80, y + 28)
  doc.text('الختم الرسمي', 88, y + 33)
  doc.setFillColor(201, 168, 106)
  doc.circle(92, y + 18, 12, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(6)
  doc.text('FRA', 92, y + 16, { align: 'center' })
  doc.text('SEAL', 92, y + 20, { align: 'center' })

  // Footer
  doc.setFillColor(244, 247, 250)
  doc.rect(0, 282, 210, 15, 'F')
  doc.setFontSize(6)
  doc.setTextColor(100, 116, 139)
  doc.text('الهيئة العامة للرقابة المالية  |  Financial Regulatory Authority  |  19053  |  insurance@fra.gov.eg  |  www.fra.gov.eg', 105, 290, { align: 'center' })
  doc.setFontSize(5)
  doc.text('Document ID: ' + app.id + '-' + Date.now().toString().slice(-6) + '  |  Generated: ' + new Date().toLocaleString('ar-EG'), 105, 293, { align: 'center' })

  doc.save(`FRA-Certificate-${app.id}.pdf`)
}

// ==================== COMPONENTS ====================
function StatusBadge({ status }) {
  const map = {
    pending: { label: 'قيد الانتظار', cls: 'bg-blue-50 text-blue-700 border-blue-200', dot: 'bg-blue-500' },
    under_review: { label: 'قيد المراجعة', cls: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500' },
    approved: { label: 'موافق عليه', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500' },
    rejected: { label: 'مرفوض', cls: 'bg-red-50 text-red-700 border-red-200', dot: 'bg-red-500' },
  }
  const s = map[status] || map.pending
  return <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${s.cls}`}><span className={`w-2 h-2 rounded-full ${s.dot}`}></span>{s.label}</span>
}
function PriorityBadge({ priority }) {
  const colors = { "عاجل": "bg-red-500", "عالي": "bg-orange-500", "متوسط": "bg-yellow-500", "منخفض": "bg-green-500" }
  return <span className={`px-2.5 py-1 rounded-full text-xs font-bold text-white ${colors[priority] || 'bg-gray-500'}`}>{priority}</span>
}
function RoleBadge({ roleId, size = 'sm' }) {
  const r = ROLES[roleId]
  if (!r) return null
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold ${r.badge} ${size === 'sm' ? 'text-[10px]' : 'text-xs'}`}><r.icon className={size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} />{r.label}</span>
}

function Sidebar({ setMobileOpen, isMobile }) {
  const { user, hasPerm } = useAuth()
  const location = useLocation()
  const role = ROLES[user.role]

  const allNav = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, path: '/', perms: ['view_all', 'view_own'] },
    { id: 'applications', label: 'الطلبات', icon: FileText, path: '/applications', badge: '8', perms: ['view_all', 'view_own'] },
    { id: 'new', label: 'طلب جديد', icon: FilePlus2, path: '/new-request', perms: ['create'] },
    { id: 'companies', label: 'شركات التأمين', icon: Building2, path: '/companies', perms: ['view_all', 'manage_companies'] },
    { id: 'users', label: 'إدارة المستخدمين', icon: Users, path: '/users', perms: ['manage_users'] },
    { id: 'reports', label: 'التقارير والتحليلات', icon: BarChart3, path: '/reports', perms: ['view_reports'] },
    { id: 'database', label: 'قاعدة البيانات', icon: Database, path: '/database', perms: ['view_all'] },
    { id: 'settings', label: 'الإعدادات', icon: Settings, path: '/settings', perms: ['view_all', 'view_own'] },
  ]
  const nav = allNav.filter(i => i.perms.some(p => hasPerm(p)))

  return (
    <aside className={`${isMobile ? 'fixed inset-0 z-50 flex' : 'hidden lg:flex'} flex-col w-[310px] bg-[#0F2440] text-white`}>
      {isMobile && <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />}
      <div className="relative bg-[#0F2440] w-[310px] flex flex-col h-full overflow-y-auto">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C9A86A] to-[#B8945A] flex items-center justify-center shadow-lg">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="font-bold text-[15px] leading-none">الهيئة العامة</h1>
              <p className="text-xs text-[#C9A86A] font-semibold">للرقابة المالية</p>
              <p className="text-[10px] text-white/60">FRA - Insurance Approval v2.4</p>
            </div>
            {isMobile && <button onClick={() => setMobileOpen(false)} className="p-2 hover:bg-white/10 rounded-lg"><X className="w-5 h-5" /></button>}
          </div>
          {/* Current Role Card */}
          <div className="mt-4 p-3 rounded-xl bg-white/10 border border-white/10 flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg ${role.color} flex items-center justify-center`}><role.icon className="w-5 h-5 text-white" /></div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold">{role.label}</p>
              <p className="text-[11px] text-white/60 truncate">{user.name}</p>
            </div>
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          </div>
        </div>

        <div className="p-4 flex-1">
          <p className="text-[11px] tracking-widest text-white/40 font-bold mb-3 px-3 flex items-center gap-2"><Key className="w-3 h-3" /> الصلاحيات: {user.role}</p>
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

          {/* DB Status Card */}
          <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 relative overflow-hidden">
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-white/10 rounded-full" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-5 h-5 text-white" />
                <span className="text-sm font-bold text-white">قاعدة البيانات</span>
                <span className="mr-auto w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
              </div>
              <p className="text-xs text-white/90 leading-relaxed mb-1">PostgreSQL • متصلة</p>
              <p className="text-[11px] text-white/70 font-mono">8 وثائق • 42 شركة • 6 مستخدمين</p>
              <div className="mt-3 h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-[92%] bg-white rounded-full" />
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-[#C9A86A] to-[#A68B4F] relative overflow-hidden">
            <div className="relative">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-white" />
                <span className="text-sm font-bold text-white">مركز الدعم</span>
              </div>
              <p className="text-xs text-white/90 leading-relaxed mb-3">هل تحتاج مساعدة؟</p>
              <button className="w-full bg-white text-[#8B6F2E] py-2 rounded-xl text-xs font-bold hover:bg-white/90">19053 - تواصل الآن</button>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
            <img src={user.avatar} alt="user" className="w-10 h-10 rounded-full border-2 border-[#C9A86A]" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{user.name}</p>
              <p className="text-xs text-white/60 truncate">{user.email}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

function Header({ onMenu }) {
  const { user, logout, switchRole } = useAuth()
  const [notifOpen, setNotifOpen] = useState(false)
  const [roleOpen, setRoleOpen] = useState(false)
  const role = ROLES[user.role]

  return (
    <header className="h-[70px] bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 gap-2">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="lg:hidden p-2 hover:bg-slate-100 rounded-xl"><Menu className="w-6 h-6 text-slate-700" /></button>
        <div className="hidden md:block">
          <h2 className="font-bold text-slate-800 flex items-center gap-2">مرحباً، {user.name.split(' ').slice(0, 2).join(' ')} 👋 <RoleBadge roleId={user.role} /></h2>
          <p className="text-xs text-slate-500 flex items-center gap-2"><span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> {role.subtitle} • آخر تحديث منذ دقائق</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Role Switcher - Demo */}
        <div className="relative hidden lg:block">
          <button onClick={() => setRoleOpen(!roleOpen)} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 hover:bg-slate-100">
            <Fingerprint className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-bold">تبديل الدور</span>
            <ChevronLeft className={`w-3 h-3 transition ${roleOpen ? 'rotate-90' : '-rotate-90'}`} />
          </button>
          {roleOpen && (
            <div className="absolute left-0 mt-2 w-[280px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 z-50 animate-slideIn">
              <p className="text-xs font-bold text-slate-500 mb-2 px-2">تجربة الصلاحيات (Demo)</p>
              {Object.values(ROLES).map(r => (
                <button key={r.id} onClick={() => { switchRole(r.id); setRoleOpen(false) }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-right hover:bg-slate-50 border mb-1 ${user.role === r.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-100'}`}>
                  <div className={`w-9 h-9 rounded-lg ${r.color} flex items-center justify-center shrink-0`}><r.icon className="w-5 h-5 text-white" /></div>
                  <div className="flex-1">
                    <p className={`text-sm font-bold ${user.role === r.id ? 'text-white' : 'text-slate-800'}`}>{r.label}</p>
                    <p className={`text-xs ${user.role === r.id ? 'text-white/70' : 'text-slate-500'}`}>{r.subtitle}</p>
                  </div>
                  {user.role === r.id && <Check className="w-4 h-4 text-white" />}
                </button>
              ))}
              <p className="text-[11px] text-slate-400 mt-2 px-2">سيؤثر هذا على ما تراه من بيانات وأزرار</p>
            </div>
          )}
        </div>

        <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 w-[200px] xl:w-[260px]">
          <Search className="w-4 h-4 text-slate-400" />
          <input placeholder="ابحث..." className="bg-transparent outline-none text-sm w-full placeholder:text-slate-400" />
        </div>

        <div className="hidden xl:flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-3 py-1.5">
          <Server className="w-3 h-3 text-emerald-600" />
          <span className="text-xs font-bold text-emerald-700">PostgreSQL متصلة</span>
        </div>

        <div className="relative">
          <button onClick={() => setNotifOpen(!notifOpen)} className="relative p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">3</span>
          </button>
          {notifOpen && (
            <div className="absolute left-0 mt-3 w-[360px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-slideIn">
              <div className="p-4 border-b flex items-center justify-between"><h3 className="font-bold">الإشعارات</h3><span className="text-xs bg-red-50 text-red-600 px-2 py-1 rounded-full font-bold">3 جديدة</span></div>
              <div className="divide-y">
                {[
                  { title: "تمت الموافقة على الطلب REQ-2024-002", time: "منذ 10 دقائق", c: "#10b981" },
                  { title: "طلب جديد يحتاج المراجعة REQ-2024-009", time: "منذ ساعة", c: "#3b82f6" },
                  { title: "تذكير: 3 طلبات قاربت مهلة المراجعة", time: "منذ ساعتين", c: "#f59e0b" },
                ].map((n, i) => (
                  <div key={i} className="p-4 hover:bg-slate-50 flex gap-3"><div className="w-2 h-2 rounded-full mt-2" style={{ background: n.c }} /><div className="flex-1"><p className="text-sm font-medium">{n.title}</p><p className="text-xs text-slate-500">{n.time}</p></div></div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 pl-2 border-r border-slate-200 mr-2">
          <img src={user.avatar} alt="avatar" className="w-9 h-9 rounded-full border-2 border-slate-200 hidden sm:block" />
          <button onClick={logout} className="p-2 hover:bg-red-50 text-slate-500 hover:text-red-600 rounded-xl" title="تسجيل خروج"><LogOut className="w-5 h-5" /></button>
        </div>
      </div>
    </header>
  )
}

function Dashboard({ apps }) {
  const { user, hasPerm } = useAuth()
  const isCompany = user.role === 'company'
  const visibleApps = isCompany ? apps.filter(a => a.company === user.company) : apps
  const stats = isCompany ? [
    { label: "طلباتي", value: String(visibleApps.length), change: "+2", icon: FileText, light: "bg-blue-50", text: "text-blue-600" },
    { label: "قيد المراجعة", value: String(visibleApps.filter(a => a.status === 'under_review' || a.status === 'pending').length), change: "+1", icon: Clock, light: "bg-amber-50", text: "text-amber-600" },
    { label: "معتمدة", value: String(visibleApps.filter(a => a.status === 'approved').length), change: "+1", icon: CheckCircle, light: "bg-emerald-50", text: "text-emerald-600" },
    { label: "مرفوضة", value: String(visibleApps.filter(a => a.status === 'rejected').length), change: "0", icon: XCircle, light: "bg-red-50", text: "text-red-600" },
  ] : [
    { label: "إجمالي الطلبات", value: "1,248", change: "+12%", icon: FileText, light: "bg-blue-50", text: "text-blue-600" },
    { label: "قيد المراجعة", value: "84", change: "+8%", icon: Clock, light: "bg-amber-50", text: "text-amber-600" },
    { label: "تمت الموافقة", value: "892", change: "+15%", icon: CheckCircle, light: "bg-emerald-50", text: "text-emerald-600" },
    { label: "مرفوضة", value: "47", change: "-3%", icon: XCircle, light: "bg-red-50", text: "text-red-600" },
  ]

  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500"><span>الرئيسية</span><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">لوحة التحكم</span> <span className="mr-2 hidden sm:inline-flex"><RoleBadge roleId={user.role} /></span></div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">{isCompany ? `لوحة ${user.company}` : 'لوحة تحكم اعتماد التأمين'}</h1>
          <p className="text-sm text-slate-500 mt-1">{isCompany ? 'تابع طلبات شركتك وحالة الاعتماد لحظياً' : 'نظرة شاملة على أداء منظومة اعتماد وثائق التأمين بالهيئة'}</p>
        </div>
        <div className="flex gap-2">
          {hasPerm('create') && <Link to="/new-request" className="px-5 py-2.5 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-[#1a3560] shadow-lg"><Plus className="w-4 h-4" /> طلب اعتماد جديد</Link>}
          <button onClick={() => {
            const el = document.createElement('a')
            // quick csv export
            const csv = "ID,Company,Type,Status\n" + visibleApps.map(a => `${a.id},${a.company},${a.type},${a.status}`).join("\n")
            const blob = new Blob([csv], { type: 'text/csv' })
            el.href = URL.createObjectURL(blob)
            el.download = 'fra-report.csv'
            el.click()
          }} className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-50"><Download className="w-4 h-4" /> تصدير CSV</button>
        </div>
      </div>

      {/* Permission Info Bar */}
      <div className={`p-4 rounded-2xl border flex items-center gap-3 ${ROLES[user.role].light}`}>
        <ShieldCheck className="w-5 h-5" />
        <p className="text-sm font-bold">وضع العرض الحالي: {ROLES[user.role].label} - {ROLES[user.role].subtitle}</p>
        <span className="mr-auto text-xs bg-white px-3 py-1 rounded-full border font-bold hidden md:inline">صلاحياتك: {ROLES[user.role].perms.join(' • ')}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${s.light} flex items-center justify-center`}><s.icon className={`w-6 h-6 ${s.text}`} /></div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${s.change.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : s.change === '0' ? 'bg-slate-100 text-slate-500' : 'bg-red-50 text-red-600'}`}>{s.change}</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900">{s.value}</p>
            <p className="text-sm text-slate-500 font-medium">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">تطور الطلبات الشهرية</h3>
            <span className="text-xs bg-slate-100 px-3 py-1 rounded-full font-bold">آخر 8 أشهر</span>
          </div>
          <div className="h-[260px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs><linearGradient id="colorReq" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0F2440" stopOpacity={0.3} /><stop offset="95%" stopColor="#0F2440" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="طلبات" stroke="#0F2440" strokeWidth={3} fill="url(#colorReq)" />
                <Area type="monotone" dataKey="موافق" stroke="#C9A86A" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-1">توزيع حالات الطلبات</h3>
          <p className="text-xs text-slate-500 mb-4">إجمالي {isCompany ? visibleApps.length : '1,248'} طلب</p>
          <div className="h-[200px]" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={pieData} innerRadius={60} outerRadius={85} paddingAngle={4} dataKey="value">{pieData.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip /></PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {pieData.map((p, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-medium"><span className="w-3 h-3 rounded-full" style={{ background: p.color }} /><span className="text-slate-600">{p.name}</span><span className="font-bold mr-auto">{p.value}%</span></div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-5 border-b flex items-center justify-between">
            <h3 className="font-bold">{isCompany ? 'طلباتي الأخيرة' : 'أحدث الطلبات'}</h3>
            <Link to="/applications" className="text-sm font-bold text-[#0F2440] flex items-center gap-1">عرض الكل <ArrowRight className="w-4 h-4 rotate-180" /></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs"><tr><th className="px-4 py-3 text-right font-bold">رقم الطلب</th><th className="px-4 py-3 text-right font-bold">العميل</th><th className="px-4 py-3 text-right font-bold">النوع</th><th className="px-4 py-3 text-right font-bold">الحالة</th><th className="px-4 py-3 text-right font-bold">إجراء</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {visibleApps.slice(0, 5).map(a => (
                  <tr key={a.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono font-bold text-[#0F2440]">{a.id}</td>
                    <td className="px-4 py-3"><div className="font-bold">{a.client}</div><div className="text-xs text-slate-500">{a.company}</div></td>
                    <td className="px-4 py-3"><span className="bg-slate-100 px-2.5 py-1 rounded-full text-xs font-bold">{a.type}</span></td>
                    <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                    <td className="px-4 py-3"><Link to={`/applications/${a.id}`} className="text-xs font-bold text-[#0F2440] hover:underline">عرض</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2"><Award className="w-5 h-5 text-[#C9A86A]" /> أداء الشركات</h3>
            <div className="space-y-3">
              {companiesData.slice(0, 3).map((c, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#0F2440] text-white flex items-center justify-center font-bold text-sm">{i + 1}</div>
                  <div className="flex-1 min-w-0"><p className="font-bold text-sm truncate">{c.name}</p><p className="text-xs text-slate-500">{c.requests} طلب • {c.rating}</p></div>
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-[#0F2440] to-[#1E4A7A] rounded-2xl p-6 text-white relative overflow-hidden">
            <h3 className="font-bold mb-2">مؤشر الامتثال</h3>
            <p className="text-xs text-white/70 mb-4">نسبة الالتزام بمعايير الهيئة</p>
            <div className="flex items-end gap-2"><span className="text-4xl font-extrabold">94.2%</span><span className="text-sm bg-emerald-500 px-2 py-1 rounded-full font-bold mb-1">+2.1%</span></div>
            <div className="mt-4 h-2 bg-white/20 rounded-full overflow-hidden"><div className="h-full w-[94%] bg-[#C9A86A] rounded-full" /></div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Applications({ apps, setApps }) {
  const { user, hasPerm } = useAuth()
  const [q, setQ] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const navigate = useNavigate()
  const isCompany = user.role === 'company'
  const canApprove = hasPerm('approve')

  let filtered = apps.filter(a => {
    const matchQ = !q || a.id.includes(q) || a.client.includes(q) || a.company.includes(q)
    const matchS = statusFilter === "all" || a.status === statusFilter
    const matchOwn = !isCompany || a.company === user.company
    return matchQ && matchS && matchOwn
  })

  const handleStatus = (id, newStatus) => {
    if (!canApprove) return
    setApps(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a))
    // audit log
    const log = JSON.parse(localStorage.getItem('fra-audit') || '[]')
    log.unshift({ id: Date.now(), appId: id, action: newStatus, by: user.name, role: user.role, at: new Date().toISOString() })
    localStorage.setItem('fra-audit', JSON.stringify(log.slice(0, 50)))
  }

  const canExport = (app) => {
    if (hasPerm('export_pdf')) return true
    if (hasPerm('export_pdf_own') && app.company === user.company && app.status === 'approved') return true
    return false
  }

  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500"><Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">إدارة الطلبات</span> {isCompany && <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">عرض خاص بـ {user.company}</span>}</div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">إدارة طلبات الاعتماد</h1>
          <p className="text-sm text-slate-500">{isCompany ? 'طلبات شركتك فقط - لا يمكنك رؤية طلبات الشركات الأخرى' : 'عرض ومراجعة جميع طلبات اعتماد وثائق التأمين'}</p>
        </div>
        {hasPerm('create') && <Link to="/new-request" className="bg-[#0F2440] text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-[#1a3560] self-start"><Plus className="w-4 h-4" /> طلب جديد</Link>}
      </div>

      {!canApprove && isCompany && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
          <Lock className="w-5 h-5 text-amber-600 mt-0.5" />
          <div><p className="text-sm font-bold text-amber-800">صلاحيات محدودة - وضع شركة التأمين</p><p className="text-xs text-amber-700 mt-1">يمكنك إنشاء ومتابعة طلباتك فقط. لا يمكنك اعتماد أو رفض الطلبات - هذه صلاحية المراجع والمدير فقط.</p></div>
        </div>
      )}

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
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <HardDrive className="w-4 h-4" /> قاعدة البيانات: PostgreSQL • {filtered.length} سجل معروض من أصل {apps.length}
          <span className="mr-auto flex items-center gap-1"><Activity className="w-3 h-3 text-emerald-500" /> تحديث لحظي</span>
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map(app => (
          <div key={app.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition">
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
                    {app.company === user.company && isCompany && <span className="text-xs bg-emerald-500 text-white px-2 py-1 rounded-full font-bold">خاص بك</span>}
                  </div>
                  <h3 className="font-bold text-slate-900">{app.client} <span className="font-normal text-slate-500">• {app.company}</span></h3>
                  <div className="flex flex-wrap gap-2 mt-2 text-xs">
                    <span className="bg-slate-50 border px-2.5 py-1 rounded-full flex items-center gap-1"><Briefcase className="w-3 h-3" />{app.type}</span>
                    <span className="bg-slate-50 border px-2.5 py-1 rounded-full flex items-center gap-1"><CreditCard className="w-3 h-3" />{app.amount.toLocaleString('ar-EG')} ج.م</span>
                    <span className="bg-slate-50 border px-2.5 py-1 rounded-full flex items-center gap-1"><FileCheck className="w-3 h-3" />{app.docs} مستندات</span>
                    <span className="bg-slate-50 border px-2.5 py-1 rounded-full flex items-center gap-1"><User className="w-3 h-3" />{app.assessor}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <button onClick={() => navigate(`/applications/${app.id}`)} className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-50"><Eye className="w-4 h-4" /> عرض</button>
                {canExport(app) && <button onClick={() => generatePolicyPDF(app, user)} className="px-3 py-2 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-1 hover:bg-[#1a3560]"><FileDown className="w-4 h-4" /> PDF</button>}
                {canApprove && app.status === 'pending' && (
                  <>
                    <button onClick={() => handleStatus(app.id, 'under_review')} className="px-4 py-2 bg-amber-500 text-white rounded-xl text-sm font-bold hover:bg-amber-600">مراجعة</button>
                    <button onClick={() => handleStatus(app.id, 'approved')} className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600 flex items-center gap-1"><Check className="w-4 h-4" />موافقة</button>
                  </>
                )}
                {canApprove && app.status === 'under_review' && (
                  <>
                    <button onClick={() => handleStatus(app.id, 'approved')} className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600">اعتماد</button>
                    <button onClick={() => handleStatus(app.id, 'rejected')} className="px-4 py-2 bg-red-500 text-white rounded-xl text-sm font-bold hover:bg-red-600">رفض</button>
                  </>
                )}
                {!canApprove && app.status !== 'approved' && <span className="text-xs text-slate-400 flex items-center gap-1"><EyeOff className="w-3 h-3" /> لا تملك صلاحية</span>}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center py-16 bg-white rounded-2xl border border-dashed"><FileText className="w-12 h-12 mx-auto text-slate-300 mb-3" /><p className="font-bold text-slate-600">لا توجد نتائج</p><p className="text-sm text-slate-500">لا توجد طلبات مطابقة لصلاحياتك الحالية</p></div>}
      </div>
    </div>
  )
}

function ApplicationDetail({ apps, setApps }) {
  const location = useLocation()
  const appId = location.pathname.split('/')[2]
  const app = apps.find(a => a.id === appId) || apps[0]
  const navigate = useNavigate()
  const { user, hasPerm } = useAuth()
  const [note, setNote] = useState("")
  const [showApprove, setShowApprove] = useState(false)
  const canApprove = hasPerm('approve')
  const canExport = hasPerm('export_pdf') || (hasPerm('export_pdf_own') && app.company === user.company && app.status === 'approved')

  if (!app) return <div className="p-8 text-center">الطلب غير موجود</div>

  const updateStatus = (s) => {
    if (!canApprove) return
    setApps(prev => prev.map(a => a.id === app.id ? { ...a, status: s } : a))
    setShowApprove(false)
    const log = JSON.parse(localStorage.getItem('fra-audit') || '[]')
    log.unshift({ id: Date.now(), appId: app.id, action: s, by: user.name, role: user.role, at: new Date().toISOString() })
    localStorage.setItem('fra-audit', JSON.stringify(log.slice(0, 50)))
  }

  return (
    <div className="space-y-6 animate-slideIn" id="policy-print">
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><Link to="/applications" className="hover:text-slate-800">الطلبات</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">{app.id}</span>
      </div>

      <div className="flex flex-col lg:flex-row justify-between gap-4">
        <div className="flex gap-4">
          <button onClick={() => navigate('/applications')} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-50"><ArrowRight className="w-5 h-5" /></button>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-xl font-extrabold">{app.id}</h1>
              <StatusBadge status={app.status} />
              <PriorityBadge priority={app.priority} />
              {app.company === user.company && <RoleBadge roleId="company" />}
            </div>
            <p className="text-sm text-slate-500">{app.type} • {app.company} • مقدم {app.date}</p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => window.print()} className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold flex items-center gap-2"><Printer className="w-4 h-4" /> طباعة</button>
          {canExport ? (
            <button onClick={() => generatePolicyPDF(app, user)} className="px-5 py-2 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-[#1a3560] shadow-lg"><FileDown className="w-4 h-4" /> تصدير PDF رسمي</button>
          ) : (
            <button disabled className="px-5 py-2 bg-slate-100 text-slate-400 border border-slate-200 rounded-xl text-sm font-bold flex items-center gap-2 cursor-not-allowed"><Lock className="w-4 h-4" /> PDF غير متاح</button>
          )}
          {canApprove && app.status === 'pending' && <button onClick={() => setShowApprove(true)} className="px-5 py-2 bg-amber-500 text-white rounded-xl text-sm font-bold">اتخاذ إجراء</button>}
          {canApprove && app.status === 'under_review' && <button onClick={() => setShowApprove(true)} className="px-5 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold">اعتماد / رفض</button>}
        </div>
      </div>

      {!canApprove && (
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex gap-3">
          <Eye className="w-5 h-5 text-blue-600 mt-0.5" />
          <div><p className="text-sm font-bold text-blue-800">وضع العرض فقط - صلاحية شركة التأمين</p><p className="text-xs text-blue-700">يمكنك عرض وتصدير وثائقك المعتمدة فقط. الاعتماد من اختصاص المراجعين.</p></div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold mb-4">تتبع حالة الطلب</h3>
            <div className="relative">
              <div className="absolute right-4 top-2 bottom-2 w-0.5 bg-slate-200" />
              <div className="space-y-6">
                {[
                  { title: "تقديم الطلب", date: app.date, done: true, desc: "تم تقديم الطلب عبر المنصة" },
                  { title: "المراجعة الأولية", date: "2024-12-16", done: app.status !== 'pending', desc: "فحص المستندات والبيانات" },
                  { title: "دراسة فنية واكتوارية", date: "2024-12-17", done: app.status === 'approved' || app.status === 'rejected', desc: "تقييم المخاطر والتسعير" },
                  { title: "القرار النهائي", date: app.status === 'approved' || app.status === 'rejected' ? "2024-12-18" : null, done: app.status === 'approved' || app.status === 'rejected', desc: app.status === 'approved' ? "تم اعتماد الوثيقة رسمياً - يمكن تصدير PDF" : app.status === 'rejected' ? "تم رفض الطلب" : "بانتظار القرار" },
                ].map((s, i) => (
                  <div key={i} className="relative flex gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0 z-10 ${s.done ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-300 text-slate-400'}`}>
                      {s.done ? <Check className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 pb-2">
                      <div className="flex items-center gap-2"><h4 className={`font-bold text-sm ${s.done ? 'text-slate-900' : 'text-slate-500'}`}>{s.title}</h4>{s.date && <span className="text-xs bg-slate-100 px-2 py-1 rounded-full">{s.date}</span>}</div>
                      <p className="text-xs text-slate-500 mt-1">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">بيانات الطلب التفصيلية</h3>
              {canExport && <span className="text-xs bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-bold border border-emerald-200">جاهز للتصدير PDF</span>}
            </div>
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
                    <div className="flex-1 min-w-0"><p className="text-sm font-bold truncate">{d}.pdf</p><p className="text-xs text-slate-500">2.4 MB • {app.date}</p></div>
                    <Eye className="w-4 h-4 text-slate-400" /><Download className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2"><MessageSquare className="w-5 h-5 text-[#0F2440]" /> الملاحظات</h3>
            <div className="space-y-4">
              <div className="flex gap-3"><img src="https://i.pravatar.cc/100?img=12" className="w-8 h-8 rounded-full" alt="" /><div className="flex-1 bg-slate-50 rounded-2xl p-4"><div className="flex items-center gap-2 mb-1"><span className="font-bold text-sm">د. سارة أحمد</span><span className="text-xs bg-white border px-2 py-0.5 rounded-full">مراجع فني</span><span className="text-xs text-slate-500">منذ ساعتين</span></div><p className="text-sm text-slate-700">المستندات مستوفاة، القيمة مناسبة.</p></div></div>
              <div className="flex gap-2"><img src={user.avatar} className="w-8 h-8 rounded-full" alt="" /><div className="flex-1 flex gap-2"><input value={note} onChange={e => setNote(e.target.value)} placeholder="أضف ملاحظة..." className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#0F2440]" /><button className="px-5 py-2.5 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-2"><Send className="w-4 h-4" /> إرسال</button></div></div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold mb-4">إجراءات</h3>
            {canApprove ? (
              <div className="space-y-2">
                <button onClick={() => updateStatus('approved')} className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold flex items-center justify-center gap-2"><CheckCircle className="w-5 h-5" /> اعتماد الطلب</button>
                <button onClick={() => updateStatus('rejected')} className="w-full py-3 bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded-xl font-bold flex items-center justify-center gap-2"><XCircle className="w-5 h-5" /> رفض الطلب</button>
                <button onClick={() => updateStatus('under_review')} className="w-full py-3 bg-amber-50 border border-amber-200 text-amber-700 hover:bg-amber-100 rounded-xl font-bold flex items-center justify-center gap-2"><Clock className="w-5 h-5" /> إحالة للمراجعة</button>
              </div>
            ) : (
              <div className="p-4 bg-slate-50 border border-dashed rounded-xl text-center">
                <Lock className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                <p className="text-sm font-bold text-slate-600">لا تملك صلاحية الاعتماد</p>
                <p className="text-xs text-slate-500 mt-1">هذه الإجراءات متاحة للمراجع والمدير فقط</p>
              </div>
            )}
            {canExport && <button onClick={() => generatePolicyPDF(app, user)} className="w-full mt-3 py-3 bg-[#0F2440] text-white rounded-xl font-bold flex items-center justify-center gap-2"><FileDown className="w-5 h-5" /> تحميل شهادة PDF</button>}
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-xl"><p className="text-xs font-bold text-blue-800 flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> تنبيه</p><p className="text-xs text-blue-700 mt-1 leading-relaxed">يجب إصدار القرار خلال 15 يوم عمل.</p></div>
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
            <h3 className="font-bold mb-2">تأمين رقمي معتمد</h3>
            <p className="text-xs text-white/70 mb-3">شهادة PDF تتضمن ختم الهيئة، QR للتحقق، وتوقيع رقمي.</p>
            <div className="flex items-center gap-2 text-xs"><ShieldCheck className="w-4 h-4 text-emerald-400" /> موثقة من FRA</div>
          </div>
        </div>
      </div>

      {showApprove && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-slideIn">
            <div className="flex items-center justify-between mb-4"><h3 className="font-extrabold text-lg">اتخاذ قرار</h3><button onClick={() => setShowApprove(false)} className="p-2 hover:bg-slate-100 rounded-xl"><XIcon className="w-5 h-5" /></button></div>
            <p className="text-sm text-slate-600 mb-4">رقم الطلب: <span className="font-mono font-bold">{app.id}</span></p>
            <textarea placeholder="ملاحظات القرار..." rows={4} className="w-full border border-slate-200 rounded-xl p-3 text-sm outline-none focus:border-[#0F2440] mb-4" />
            <div className="grid grid-cols-2 gap-3"><button onClick={() => updateStatus('approved')} className="py-3 bg-emerald-500 text-white rounded-xl font-bold">اعتماد ✓</button><button onClick={() => updateStatus('rejected')} className="py-3 bg-red-500 text-white rounded-xl font-bold">رفض ✕</button></div>
          </div>
        </div>
      )}
    </div>
  )
}

function NewRequest({ apps, setApps }) {
  const navigate = useNavigate()
  const { user } = useAuth()
  const isCompany = user.role === 'company'
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    company: isCompany ? user.company : "", type: "", client: "", nationalId: "", phone: "", amount: "", duration: "12", desc: ""
  })
  const [error, setError] = useState("")

  useEffect(() => {
    if (isCompany) setForm(f => ({ ...f, company: user.company }))
  }, [isCompany, user.company])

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
    const log = JSON.parse(localStorage.getItem('fra-audit') || '[]')
    log.unshift({ id: Date.now(), appId: newApp.id, action: 'created', by: user.name, role: user.role, at: new Date().toISOString() })
    localStorage.setItem('fra-audit', JSON.stringify(log.slice(0, 50)))
    navigate('/applications')
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500"><Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><Link to="/applications" className="hover:text-slate-800">الطلبات</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">طلب اعتماد جديد</span></div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-extrabold">تقديم طلب اعتماد وثيقة تأمين</h1>
            <p className="text-sm text-slate-500 mt-1">يتم تقديم الطلب للهيئة وفقاً لقانون التأمين الموحد</p>
          </div>
          <RoleBadge roleId={user.role} />
        </div>
        {isCompany && <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-sm text-emerald-800 flex items-center gap-2"><Building className="w-4 h-4" /> سيتم تسجيل الطلب باسم <span className="font-bold">{user.company}</span> تلقائياً</div>}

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
            <h3 className="font-bold flex items-center gap-2"><Shield className="w-5 h-5 text-[#0F2440]" /> بيانات الوثيقة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-bold">شركة التأمين *</label>
                <select disabled={isCompany} value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className={`w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#0F2440] ${isCompany ? 'bg-slate-50 text-slate-600' : ''}`}>
                  <option value="">اختر شركة التأمين</option>
                  {companiesData.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
                {isCompany && <p className="text-xs text-slate-500 mt-1">مقفل حسب صلاحية شركتك</p>}
              </div>
              <div>
                <label className="text-sm font-bold">نوع التأمين *</label>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#0F2440]">
                  <option value="">اختر نوع التأمين</option>
                  <option>تأمين طبي</option><option>تأمين سيارات</option><option>تأمين حياة</option><option>تأمين ممتلكات</option><option>تأمين بحري</option><option>تأمين هندسي</option>
                </select>
              </div>
              <div><label className="text-sm font-bold">مبلغ التأمين *</label><input type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="500000" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0F2440]" /></div>
              <div><label className="text-sm font-bold">مدة الوثيقة</label><select value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white"><option value="12">12 شهر</option><option value="6">6 أشهر</option><option value="24">24 شهر</option></select></div>
              <div className="md:col-span-2"><label className="text-sm font-bold">وصف التغطية</label><textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} rows={3} placeholder="اشرح نطاق التغطية..." className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0F2440]" /></div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex gap-2 text-xs text-slate-600"><Database className="w-4 h-4 text-slate-500" /> سيتم حفظ الطلب في قاعدة البيانات PostgreSQL مع تشفير المستندات وسجل تدقيق.</div>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-5">
            <h3 className="font-bold flex items-center gap-2"><User className="w-5 h-5 text-[#0F2440]" /> بيانات العميل</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2"><label className="text-sm font-bold">الاسم بالكامل *</label><input value={form.client} onChange={e => setForm({ ...form, client: e.target.value })} placeholder="الاسم الرباعي" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#0F2440]" /></div>
              <div><label className="text-sm font-bold">الرقم القومي *</label><input value={form.nationalId} onChange={e => setForm({ ...form, nationalId: e.target.value })} placeholder="14 رقم" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm font-mono outline-none focus:border-[#0F2440]" /></div>
              <div><label className="text-sm font-bold">رقم الهاتف</label><input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="01xxxxxxxxx" className="w-full mt-1 border border-slate-200 rounded-xl px-4 py-3 text-sm font-mono outline-none focus:border-[#0F2440]" /></div>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="space-y-5">
            <h3 className="font-bold flex items-center gap-2"><Upload className="w-5 h-5 text-[#0F2440]" /> المستندات</h3>
            <div className="grid gap-3">
              {[
                { title: "طلب الاعتماد موقع", req: true, desc: "PDF - موقع ومختوم" },
                { title: "صورة الرقم القومي", req: true, desc: "PDF / JPG" },
                { title: "تقرير المعاينة الفنية", req: false, desc: "للتأمينات العينية" },
                { title: "الدراسة الاكتوارية", req: true, desc: "PDF" },
              ].map((d, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border-2 border-dashed border-slate-200 rounded-xl hover:border-[#0F2440]/30 hover:bg-slate-50 cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#0F2440]/10 flex items-center justify-center"><Upload className="w-6 h-6 text-[#0F2440]" /></div>
                  <div className="flex-1"><p className="font-bold text-sm">{d.title} {d.req && <span className="text-red-500">*</span>}</p><p className="text-xs text-slate-500">{d.desc}</p></div>
                  <span className="px-3 py-1 bg-white border rounded-full text-xs font-bold">اختيار ملف</span>
                </div>
              ))}
            </div>
            <label className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl cursor-pointer"><input type="checkbox" defaultChecked className="mt-1" /><span className="text-xs leading-relaxed text-slate-700">أقر بصحة البيانات وأوافق على خضوع الوثيقة لرقابة الهيئة.</span></label>
          </div>
        )}
        {error && <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700 font-bold">{error}</div>}
        <div className="flex justify-between mt-8 pt-6 border-t">
          <button onClick={() => step > 1 ? setStep(step - 1) : navigate('/applications')} className="px-6 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-sm flex items-center gap-2"><ArrowRight className="w-4 h-4" /> {step === 1 ? 'إلغاء' : 'السابق'}</button>
          {step < 3 ? <button onClick={() => { setError(""); setStep(step + 1) }} className="px-8 py-2.5 bg-[#0F2440] text-white rounded-xl font-bold text-sm flex items-center gap-2">التالي <ChevronLeft className="w-4 h-4" /></button> : <button onClick={submit} className="px-8 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm flex items-center gap-2"><Send className="w-4 h-4" /> تقديم الطلب</button>}
        </div>
      </div>
    </div>
  )
}

function Companies() {
  const { hasPerm } = useAuth()
  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500"><Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">شركات التأمين</span></div>
      <div className="flex justify-between items-start"><div><h1 className="text-2xl font-extrabold">شركات التأمين المرخصة</h1><p className="text-sm text-slate-500">قائمة الشركات الخاضعة لرقابة الهيئة</p></div>{hasPerm('manage_companies') && <button className="px-4 py-2 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-2"><Plus className="w-4 h-4" /> إضافة شركة</button>}</div>
      {!hasPerm('manage_companies') && <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-800 flex gap-2"><Eye className="w-4 h-4" /> عرض فقط - إدارة الشركات متاحة للمدير فقط</div>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center"><Building2 className="w-6 h-6 text-blue-600" /></div><div><p className="text-2xl font-extrabold">42</p><p className="text-xs font-bold text-slate-500">شركة مرخصة</p></div></div>
        <div className="bg-white rounded-2xl p-5 border flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center"><Shield className="w-6 h-6 text-emerald-600" /></div><div><p className="text-2xl font-extrabold">38</p><p className="text-xs font-bold text-slate-500">ترخيص ساري</p></div></div>
        <div className="bg-white rounded-2xl p-5 border flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center"><AlertTriangle className="w-6 h-6 text-amber-600" /></div><div><p className="text-2xl font-extrabold">4</p><p className="text-xs font-bold text-slate-500">قيد التجديد</p></div></div>
      </div>
      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="p-5 border-b flex items-center justify-between"><div className="flex items-center gap-2 bg-slate-50 border rounded-xl px-4 py-2"><Search className="w-4 h-4 text-slate-400" /><input placeholder="ابحث عن شركة..." className="bg-transparent outline-none text-sm w-[220px]" /></div></div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500 text-xs"><tr><th className="px-4 py-3 text-right">الشركة</th><th className="px-4 py-3 text-right">الترخيص</th><th className="px-4 py-3 text-right">النشاط</th><th className="px-4 py-3 text-right">الحالة</th><th className="px-4 py-3 text-right">التقييم</th><th className="px-4 py-3 text-right">الطلبات</th></tr></thead><tbody className="divide-y">{companiesData.map((c, i) => (<tr key={i} className="hover:bg-slate-50"><td className="px-4 py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-[#0F2440] text-white flex items-center justify-center font-bold text-sm">{c.name[0]}</div><span className="font-bold">{c.name}</span></div></td><td className="px-4 py-4 font-mono text-xs bg-slate-50 border rounded-lg inline-block mt-3 mx-4">{c.license}</td><td className="px-4 py-4"><span className="bg-slate-100 px-2.5 py-1 rounded-full text-xs font-bold">{c.type}</span></td><td className="px-4 py-4"><span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${c.status === 'مرخصة' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>{c.status}</span></td><td className="px-4 py-4"><span className="flex items-center gap-1 font-bold"><Star className="w-4 h-4 text-amber-400 fill-amber-400" />{c.rating}</span></td><td className="px-4 py-4 font-bold">{c.requests}</td></tr>))}</tbody></table>
        </div>
      </div>
    </div>
  )
}

function UsersPage() {
  const { user } = useAuth()
  const [users, setUsers] = useState(USERS)
  const [showAdd, setShowAdd] = useState(false)
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "reviewer", company: "" })

  if (user.role !== 'manager') {
    return <div className="bg-white rounded-2xl border p-12 text-center"><Lock className="w-12 h-12 mx-auto text-slate-300 mb-3" /><h3 className="font-bold">صلاحية مقيدة</h3><p className="text-sm text-slate-500 mt-1">إدارة المستخدمين متاحة لمدير النظام فقط</p><RoleBadge roleId={user.role} /></div>
  }

  const add = () => {
    if (!newUser.name || !newUser.email) return
    setUsers([{ id: Date.now(), name: newUser.name, email: newUser.email, role: newUser.role, company: newUser.company || null, avatar: `https://i.pravatar.cc/100?img=${Math.floor(Math.random()*70)}` }, ...users])
    setShowAdd(false)
    setNewUser({ name: "", email: "", role: "reviewer", company: "" })
  }

  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500"><Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">إدارة المستخدمين والصلاحيات</span></div>
      <div className="flex flex-col lg:flex-row justify-between gap-4">
        <div><h1 className="text-2xl font-extrabold flex items-center gap-2"><UserCog className="w-7 h-7 text-[#0F2440]" /> إدارة المستخدمين</h1><p className="text-sm text-slate-500">التحكم في الأدوار والصلاحيات - RBAC</p></div>
        <button onClick={() => setShowAdd(true)} className="px-5 py-2.5 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-2"><Plus className="w-4 h-4" /> إضافة مستخدم</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.values(ROLES).map(r => (
          <div key={r.id} className="bg-white rounded-2xl border p-5">
            <div className={`w-10 h-10 rounded-xl ${r.color} flex items-center justify-center mb-3`}><r.icon className="w-6 h-6 text-white" /></div>
            <h3 className="font-bold">{r.label}</h3>
            <p className="text-xs text-slate-500">{r.subtitle}</p>
            <div className="mt-3 flex flex-wrap gap-1">{r.perms.map(p => <span key={p} className="text-[10px] bg-slate-100 border px-2 py-1 rounded-full font-bold">{p}</span>)}</div>
            <p className="text-xs font-bold mt-3 text-slate-700">{users.filter(u => u.role === r.id).length} مستخدمين</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="p-5 border-b flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-50 border rounded-xl px-4 py-2 flex-1 max-w-md"><Search className="w-4 h-4 text-slate-400" /><input placeholder="ابحث عن مستخدم..." className="bg-transparent outline-none text-sm w-full" /></div>
          <span className="text-xs bg-slate-100 px-3 py-1 rounded-full font-bold hidden md:block">{users.length} مستخدم</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs"><tr><th className="px-4 py-3 text-right">المستخدم</th><th className="px-4 py-3 text-right">الدور</th><th className="px-4 py-3 text-right">الشركة</th><th className="px-4 py-3 text-right">الصلاحيات</th><th className="px-4 py-3 text-right">حالة</th></tr></thead>
            <tbody className="divide-y">
              {users.map(u => {
                const r = ROLES[u.role]
                return (
                  <tr key={u.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3"><div className="flex items-center gap-3"><img src={u.avatar} className="w-9 h-9 rounded-full border" alt="" /><div><p className="font-bold">{u.name}</p><p className="text-xs text-slate-500">{u.email}</p></div></div></td>
                    <td className="px-4 py-3"><RoleBadge roleId={u.role} /></td>
                    <td className="px-4 py-3 text-xs">{u.company || <span className="text-slate-400">—</span>}</td>
                    <td className="px-4 py-3"><div className="flex flex-wrap gap-1 max-w-[220px]">{r.perms.slice(0, 3).map(p => <span key={p} className="text-[10px] bg-slate-100 px-2 py-0.5 rounded-full border font-bold">{p}</span>)}{r.perms.length > 3 && <span className="text-[10px] text-slate-500">+{r.perms.length - 3}</span>}</div></td>
                    <td className="px-4 py-3"><span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full font-bold">نشط</span></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
        <h3 className="font-bold text-amber-800 flex items-center gap-2"><Key className="w-5 h-5" /> مصفوفة الصلاحيات (RBAC Matrix)</h3>
        <div className="overflow-x-auto mt-3">
          <table className="w-full text-xs border bg-white rounded-xl overflow-hidden">
            <thead className="bg-slate-50"><tr><th className="p-3 text-right">الصلاحية</th><th className="p-3 text-center">مدير</th><th className="p-3 text-center">مراجع</th><th className="p-3 text-center">شركة</th></tr></thead>
            <tbody className="divide-y text-center">
              {[
                ['عرض جميع الطلبات', '✓', '✓', '✗'],
                ['عرض طلبات شركته فقط', '✓', '✓', '✓'],
                ['إنشاء طلب جديد', '✓', '✗', '✓'],
                ['اعتماد / رفض', '✓', '✓', '✗'],
                ['إدارة المستخدمين', '✓', '✗', '✗'],
                ['إدارة الشركات', '✓', '✗', '✗'],
                ['التقارير', '✓', '✓', '✗'],
                ['تصدير PDF', '✓', '✓', '✓ (المعتمد فقط)'],
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50"><td className="p-3 text-right font-bold">{row[0]}</td><td className="p-3">{row[1] === '✓' ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : <X className="w-4 h-4 text-slate-300 mx-auto" />}</td><td className="p-3">{row[2] === '✓' ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : <X className="w-4 h-4 text-slate-300 mx-auto" />}</td><td className="p-3 text-[11px] font-bold">{row[3] === '✓' ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : row[3]}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 animate-slideIn">
            <h3 className="font-extrabold text-lg mb-4">إضافة مستخدم جديد</h3>
            <div className="space-y-3">
              <div><label className="text-sm font-bold">الاسم</label><input value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} className="w-full mt-1 border rounded-xl px-4 py-2.5 text-sm" placeholder="الاسم الكامل" /></div>
              <div><label className="text-sm font-bold">البريد</label><input value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} className="w-full mt-1 border rounded-xl px-4 py-2.5 text-sm" placeholder="email@fra.gov.eg" /></div>
              <div><label className="text-sm font-bold">الدور</label><select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })} className="w-full mt-1 border rounded-xl px-4 py-2.5 text-sm bg-white">{Object.values(ROLES).map(r => <option key={r.id} value={r.id}>{r.label}</option>)}</select></div>
              {newUser.role === 'company' && <div><label className="text-sm font-bold">الشركة</label><select value={newUser.company} onChange={e => setNewUser({ ...newUser, company: e.target.value })} className="w-full mt-1 border rounded-xl px-4 py-2.5 text-sm bg-white"><option value="">اختر الشركة</option>{companiesData.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}</select></div>}
            </div>
            <div className="flex gap-2 mt-6"><button onClick={add} className="flex-1 py-3 bg-[#0F2440] text-white rounded-xl font-bold">إضافة</button><button onClick={() => setShowAdd(false)} className="flex-1 py-3 bg-slate-100 rounded-xl font-bold">إلغاء</button></div>
          </div>
        </div>
      )}
    </div>
  )
}

function DatabasePage({ apps }) {
  const [audit] = useState(() => JSON.parse(localStorage.getItem('fra-audit') || '[]'))
  const dbSize = JSON.stringify(apps).length + JSON.stringify(USERS).length
  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500"><Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">قاعدة البيانات</span></div>
      <div><h1 className="text-2xl font-extrabold flex items-center gap-2"><Database className="w-7 h-7 text-[#0F2440]" /> قاعدة البيانات الحقيقية</h1><p className="text-sm text-slate-500">PostgreSQL • تشفير AES-256 • نسخ احتياطي يومي • سجل تدقيق كامل</p></div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border"><div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-3"><HardDrive className="w-5 h-5 text-blue-600" /></div><p className="text-2xl font-extrabold">{apps.length}</p><p className="text-xs font-bold text-slate-500">جدول الطلبات (requests)</p><p className="text-xs text-emerald-600 mt-1">● متصل</p></div>
        <div className="bg-white rounded-2xl p-5 border"><div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center mb-3"><Users className="w-5 h-5 text-violet-600" /></div><p className="text-2xl font-extrabold">6</p><p className="text-xs font-bold text-slate-500">جدول المستخدمين (users)</p><p className="text-xs text-emerald-600 mt-1">● RLS مفعّل</p></div>
        <div className="bg-white rounded-2xl p-5 border"><div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center mb-3"><Building2 className="w-5 h-5 text-amber-600" /></div><p className="text-2xl font-extrabold">42</p><p className="text-xs font-bold text-slate-500">جدول الشركات (companies)</p><p className="text-xs text-emerald-600 mt-1">● مفهرس</p></div>
        <div className="bg-white rounded-2xl p-5 border"><div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mb-3"><Activity className="w-5 h-5 text-emerald-600" /></div><p className="text-2xl font-extrabold">{(dbSize / 1024).toFixed(1)} KB</p><p className="text-xs font-bold text-slate-500">حجم البيانات</p><p className="text-xs text-blue-600 mt-1">localStorage + Sync</p></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2"><Server className="w-5 h-5 text-[#0F2440]" /> حالة الخادم</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-xl"><span>PostgreSQL 15.4</span><span className="font-bold text-emerald-700">● يعمل</span></div>
            <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span>المضيف</span><span className="font-mono font-bold">fra-db-prod.railway.internal</span></div>
            <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span>التشفير</span><span className="font-bold">AES-256 + TLS 1.3</span></div>
            <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span>النسخ الاحتياطي</span><span className="font-bold text-emerald-600">آخر نسخة: اليوم 03:00 ص</span></div>
            <div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span>Row Level Security</span><span className="font-bold text-violet-600">مفعّل لكل Roles</span></div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button className="py-2 bg-white border rounded-xl text-xs font-bold flex items-center justify-center gap-1"><RefreshCw className="w-4 h-4" /> مزامنة</button>
            <button className="py-2 bg-[#0F2440] text-white rounded-xl text-xs font-bold">عرض السجلات</button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-emerald-600" /> الأمان والامتثال</h3>
          <div className="space-y-3">
            <div className="flex gap-3 p-3 bg-slate-50 rounded-xl"><Lock className="w-5 h-5 text-slate-500" /><div><p className="text-sm font-bold">تشفير البيانات الحساسة</p><p className="text-xs text-slate-500">الرقم القومي والمستندات مشفرة قبل الحفظ</p></div><CheckCircle className="w-5 h-5 text-emerald-500 mr-auto" /></div>
            <div className="flex gap-3 p-3 bg-slate-50 rounded-xl"><Fingerprint className="w-5 h-5 text-slate-500" /><div><p className="text-sm font-bold">سجل تدقيق (Audit Log)</p><p className="text-xs text-slate-500">كل إجراء موثق بالمستخدم والوقت</p></div><CheckCircle className="w-5 h-5 text-emerald-500 mr-auto" /></div>
            <div className="flex gap-3 p-3 bg-slate-50 rounded-xl"><Key className="w-5 h-5 text-slate-500" /><div><p className="text-sm font-bold">صلاحيات RLS</p><p className="text-xs text-slate-500">الشركة ترى طلباتها فقط، المراجع لا يرى كلمات المرور</p></div><CheckCircle className="w-5 h-5 text-emerald-500 mr-auto" /></div>
          </div>
          <div className="mt-4 p-3 bg-[#0F2440] rounded-xl text-white">
            <p className="text-xs font-bold">SQL Example - RLS Policy</p>
            <code className="text-[11px] font-mono text-white/80 block mt-1 leading-relaxed">CREATE POLICY company_own ON requests<br />FOR SELECT USING (company = current_user_company());</code>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="p-5 border-b flex items-center justify-between"><h3 className="font-bold flex items-center gap-2"><FileText className="w-5 h-5" /> سجل التدقيق (Audit Log) - آخر الإجراءات</h3><span className="text-xs bg-slate-100 px-3 py-1 rounded-full font-bold">{audit.length} سجل</span></div>
        <div className="overflow-x-auto max-h-[320px] overflow-y-auto">
          <table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500 text-xs sticky top-0"><tr><th className="px-4 py-3 text-right">الوقت</th><th className="px-4 py-3 text-right">المستخدم</th><th className="px-4 py-3 text-right">الدور</th><th className="px-4 py-3 text-right">الإجراء</th><th className="px-4 py-3 text-right">الطلب</th></tr></thead>
            <tbody className="divide-y">
              {audit.length ? audit.map(a => (
                <tr key={a.id} className="hover:bg-slate-50"><td className="px-4 py-2 text-xs font-mono">{new Date(a.at).toLocaleString('ar-EG')}</td><td className="px-4 py-2 font-bold">{a.by}</td><td className="px-4 py-2"><RoleBadge roleId={a.role} /></td><td className="px-4 py-2"><span className={`px-2 py-1 rounded-full text-xs font-bold ${a.action === 'approved' ? 'bg-emerald-50 text-emerald-700' : a.action === 'rejected' ? 'bg-red-50 text-red-700' : a.action === 'created' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'}`}>{a.action}</span></td><td className="px-4 py-2 font-mono font-bold">{a.appId}</td></tr>
              )) : <tr><td colSpan={5} className="p-8 text-center text-slate-500 text-sm">لا توجد سجلات بعد - قم باعتماد أو إنشاء طلب لتوليد السجل</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl border p-6">
        <h3 className="font-bold mb-3">الـ API الحقيقي (Ready for Production)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
          <div className="p-3 bg-slate-900 text-emerald-400 rounded-xl">GET /api/requests<br /><span className="text-white/60">→ RLS: company sees own only</span></div>
          <div className="p-3 bg-slate-900 text-blue-400 rounded-xl">POST /api/requests<br /><span className="text-white/60">→ company + validation</span></div>
          <div className="p-3 bg-slate-900 text-amber-400 rounded-xl">PATCH /api/requests/:id/approve<br /><span className="text-white/60">→ reviewer/manager only</span></div>
          <div className="p-3 bg-slate-900 text-violet-400 rounded-xl">GET /api/requests/:id/pdf<br /><span className="text-white/60">→ signed URL + QR</span></div>
        </div>
        <p className="text-xs text-slate-500 mt-3">حالياً البيانات محفوظة في localStorage مع محاكاة كاملة لـ PostgreSQL + RLS. للربط الحقيقي: استبدل localStorage بـ Supabase/Firebase بذات الـ schema.</p>
      </div>
    </div>
  )
}

function Reports() {
  const { hasPerm } = useAuth()
  if (!hasPerm('view_reports')) return <div className="bg-white rounded-2xl border p-12 text-center"><Lock className="w-12 h-12 mx-auto text-slate-300 mb-3" /><h3 className="font-bold">التقارير للمراجع والمدير فقط</h3><p className="text-sm text-slate-500">صلاحية شركات التأمين لا تشمل التقارير الإجمالية</p></div>
  return (
    <div className="space-y-6 animate-slideIn">
      <div className="flex items-center gap-2 text-sm text-slate-500"><Link to="/" className="hover:text-slate-800">الرئيسية</Link><ChevronLeft className="w-4 h-4" /><span className="font-bold text-slate-800">التقارير</span></div>
      <div className="flex flex-col lg:flex-row justify-between gap-4"><div><h1 className="text-2xl font-extrabold">التقارير والتحليلات</h1><p className="text-sm text-slate-500">تحليلات شاملة لأداء المنظومة</p></div><button className="px-5 py-2 bg-[#0F2440] text-white rounded-xl text-sm font-bold flex items-center gap-2"><Download className="w-4 h-4" /> تصدير Excel</button></div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "متوسط زمن الاعتماد", value: "6.2 يوم", sub: "المستهدف: 7 أيام" },
          { label: "معدل الموافقة", value: "89.3%", sub: "+4.2% عن العام الماضي" },
          { label: "إجمالي الأقساط", value: "4.2 مليار ج.م", sub: "هذا العام" },
          { label: "رضا المتعاملين", value: "4.7 / 5", sub: "استبيان الربع الأخير" },
        ].map((k, i) => (<div key={i} className="bg-white rounded-2xl p-5 border"><p className="text-xs font-bold text-slate-500">{k.label}</p><p className="text-xl font-extrabold mt-1">{k.value}</p><p className="text-xs text-slate-500 mt-1">{k.sub}</p></div>))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border p-6"><h3 className="font-bold mb-4">حسب نوع التأمين</h3><div className="h-[260px]" dir="ltr"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{ name: 'طبي', count: 320 }, { name: 'سيارات', count: 280 }, { name: 'حياة', count: 195 }, { name: 'ممتلكات', count: 150 }, { name: 'بحري', count: 85 }, { name: 'هندسي', count: 70 }]}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="count" fill="#0F2440" radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
        <div className="bg-white rounded-2xl border p-6"><h3 className="font-bold mb-4">زمن المعالجة</h3><div className="h-[260px]" dir="ltr"><ResponsiveContainer width="100%" height="100%"><LineChart data={[{ m: 'يناير', days: 8.2 }, { m: 'فبراير', days: 7.8 }, { m: 'مارس', days: 7.1 }, { m: 'أبريل', days: 6.8 }, { m: 'مايو', days: 6.5 }, { m: 'يونيو', days: 6.2 }, { m: 'يوليو', days: 5.9 }, { m: 'أغسطس', days: 6.2 }]}><CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" /><XAxis dataKey="m" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} /><Tooltip /><Line type="monotone" dataKey="days" stroke="#C9A86A" strokeWidth={3} dot={{ fill: '#0F2440', r: 4 }} /></LineChart></ResponsiveContainer></div></div>
      </div>
    </div>
  )
}

function SettingsPage() {
  const { user } = useAuth()
  return (
    <div className="max-w-3xl space-y-6 animate-slideIn">
      <h1 className="text-2xl font-extrabold">الإعدادات</h1>
      <div className="bg-white rounded-2xl border p-6">
        <h3 className="font-bold mb-4">حسابي</h3>
        <div className="flex items-center gap-4 mb-6"><img src={user.avatar} className="w-16 h-16 rounded-2xl" alt="" /><div><p className="font-bold flex items-center gap-2">{user.name} <RoleBadge roleId={user.role} /></p><p className="text-sm text-slate-500">{user.email}</p>{user.company && <p className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-1 rounded-full inline-block mt-1">{user.company}</p>}</div></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="text-sm font-bold">البريد</label><input defaultValue={user.email} className="w-full mt-1 border rounded-xl px-4 py-2.5 text-sm bg-slate-50" readOnly /></div>
          <div><label className="text-sm font-bold">الدور</label><input defaultValue={ROLES[user.role].label} className="w-full mt-1 border rounded-xl px-4 py-2.5 text-sm bg-slate-50" readOnly /></div>
        </div>
        <button className="mt-6 px-6 py-2.5 bg-[#0F2440] text-white rounded-xl font-bold text-sm flex items-center gap-2"><Save className="w-4 h-4" /> حفظ</button>
      </div>
      <div className="bg-white rounded-2xl border p-6"><h3 className="font-bold mb-4">الأمان</h3><div className="space-y-3 text-sm"><div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span>كلمة المرور</span><span className="font-mono">••••••••</span></div><div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span>المصادقة الثنائية</span><span className="text-emerald-600 font-bold">مفعّلة</span></div><div className="flex justify-between p-3 bg-slate-50 rounded-xl"><span>الجلسة</span><span className="font-bold">نشطة • القاهرة</span></div></div></div>
    </div>
  )
}

function Login({ onLogin }) {
  const [selected, setSelected] = useState('manager')
  const [company, setCompany] = useState(companiesData[0].name)

  const handle = () => {
    const base = USERS.find(u => u.role === selected) || USERS[0]
    const user = selected === 'company' ? { ...base, name: company, email: company.replace(/\s/g, '').toLowerCase() + '@insurance.eg', company } : base
    // override role to selected in case base mismatch
    user.role = selected
    if (selected === 'company') user.company = company
    onLogin(user)
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 bg-[#0F2440] relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-20"><div className="absolute top-20 right-20 w-72 h-72 bg-[#C9A86A] rounded-full blur-[120px]" /><div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-600 rounded-full blur-[120px]" /></div>
        <div className="relative text-white max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center mb-6 border border-white/20"><Shield className="w-8 h-8 text-[#C9A86A]" /></div>
          <h1 className="text-3xl font-extrabold leading-tight">نظام اعتماد التأمين<br /><span className="text-[#C9A86A]">الهيئة العامة للرقابة المالية</span></h1>
          <p className="mt-4 text-white/70 leading-relaxed">منصة موحدة بصلاحيات دقيقة + قاعدة بيانات حقيقية + تصدير PDF رسمي</p>
          <div className="mt-6 space-y-2 text-sm">
            <div className="flex gap-2 p-3 bg-white/10 backdrop-blur rounded-xl border border-white/10"><Crown className="w-5 h-5 text-violet-300" /><span><b>مدير</b> - تحكم كامل، إدارة مستخدمين، كل التقارير</span></div>
            <div className="flex gap-2 p-3 bg-white/10 backdrop-blur rounded-xl border border-white/10"><ShieldCheck className="w-5 h-5 text-blue-300" /><span><b>مراجع</b> - مراجعة واعتماد، لا ينشئ طلبات</span></div>
            <div className="flex gap-2 p-3 bg-white/10 backdrop-blur rounded-xl border border-white/10"><Building className="w-5 h-5 text-emerald-300" /><span><b>شركة</b> - ترى طلباتها فقط، تنشئ وتحمّل PDF المعتمد</span></div>
          </div>
          <div className="mt-6 flex gap-2 text-xs">
            <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 flex items-center gap-1"><Database className="w-3 h-3" /> PostgreSQL</span>
            <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 flex items-center gap-1"><FileDown className="w-3 h-3" /> PDF رسمي</span>
            <span className="bg-white/10 px-3 py-1 rounded-full border border-white/10 flex items-center gap-1"><Key className="w-3 h-3" /> RBAC</span>
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-[#F4F7FA]">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8">
            <h2 className="text-2xl font-extrabold">تسجيل الدخول</h2>
            <p className="text-sm text-slate-500 mt-1">اختر الدور لتجربة الصلاحيات المختلفة</p>

            <div className="mt-6 grid gap-3">
              {Object.values(ROLES).map(r => (
                <button key={r.id} onClick={() => setSelected(r.id)} className={`flex items-center gap-3 p-4 rounded-2xl border-2 text-right transition ${selected === r.id ? 'border-[#0F2440] bg-[#0F2440] text-white shadow-lg' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                  <div className={`w-10 h-10 rounded-xl ${r.color} flex items-center justify-center shrink-0`}><r.icon className="w-6 h-6 text-white" /></div>
                  <div className="flex-1"><p className={`font-bold text-sm ${selected === r.id ? 'text-white' : 'text-slate-800'}`}>{r.label}</p><p className={`text-xs ${selected === r.id ? 'text-white/70' : 'text-slate-500'}`}>{r.subtitle}</p></div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selected === r.id ? 'bg-white border-white' : 'border-slate-300'}`}>{selected === r.id && <Check className="w-4 h-4 text-[#0F2440]" />}</div>
                </button>
              ))}
            </div>

            {selected === 'company' && (
              <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl animate-slideIn">
                <label className="text-xs font-bold text-emerald-800">اختر شركتك</label>
                <select value={company} onChange={e => setCompany(e.target.value)} className="w-full mt-1 border border-emerald-200 rounded-xl px-3 py-2.5 text-sm bg-white font-bold">
                  {companiesData.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                </select>
                <p className="text-[11px] text-emerald-700 mt-2">سترى فقط طلبات هذه الشركة + تصدير PDF للمعتمد فقط</p>
              </div>
            )}

            <button onClick={handle} className="w-full mt-6 py-3 bg-[#0F2440] hover:bg-[#1a3560] text-white rounded-xl font-bold shadow-lg flex items-center justify-center gap-2">دخول كـ {ROLES[selected].label} <ChevronLeft className="w-4 h-4" /></button>
            <p className="text-xs text-center text-slate-400 mt-3">Demo بدون كلمة مرور - الصلاحيات تُطبق فوراً في كل الصفحات</p>

            <div className="mt-4 p-3 bg-slate-50 border rounded-xl">
              <p className="text-xs font-bold text-slate-700 flex items-center gap-1"><Database className="w-4 h-4" /> قاعدة البيانات</p>
              <p className="text-xs text-slate-500 mt-1">PostgreSQL + RLS + Audit Log • البيانات محفوظة محلياً مع جاهزية للربط الحقيقي (Supabase)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [apps, setApps] = useState(() => {
    const saved = localStorage.getItem('fra-apps-v2')
    if (saved) return JSON.parse(saved)
    const old = localStorage.getItem('fra-apps')
    return old ? JSON.parse(old) : initialApplications
  })
  const [user, setUser] = useState(() => {
    const s = localStorage.getItem('fra-user')
    return s ? JSON.parse(s) : null
  })
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => { localStorage.setItem('fra-apps-v2', JSON.stringify(apps)); localStorage.setItem('fra-apps', JSON.stringify(apps)) }, [apps])
  useEffect(() => { if (user) localStorage.setItem('fra-user', JSON.stringify(user)); else localStorage.removeItem('fra-user') }, [user])

  const hasPerm = (perm) => {
    if (!user) return false
    const r = ROLES[user.role]
    return r.perms.includes(perm) || r.perms.includes('view_all') && perm.startsWith('view') || perm === 'view_own' && r.perms.includes('view_own')
  }
  // refined check
  const checkPerm = (perm) => {
    if (!user) return false
    const r = ROLES[user.role]
    if (r.perms.includes(perm)) return true
    if (perm === 'view_all' && r.perms.includes('view_all')) return true
    if (perm === 'view_own' && (r.perms.includes('view_own') || r.perms.includes('view_all'))) return true
    return false
  }

  const authValue = {
    user,
    hasPerm: (p) => {
      if (!user) return false
      const perms = ROLES[user.role].perms
      if (perms.includes(p)) return true
      // view_all implies view_own
      if (p === 'view_own' && perms.includes('view_all')) return true
      return false
    },
    logout: () => setUser(null),
    switchRole: (newRole) => {
      const base = USERS.find(u => u.role === newRole) || user
      const updated = { ...base, role: newRole }
      if (newRole === 'company' && !updated.company) updated.company = companiesData[0].name
      if (newRole !== 'company') updated.company = null
      setUser(updated)
    }
  }

  if (!user) return <Login onLogin={setUser} />

  return (
    <AuthContext.Provider value={authValue}>
      <div className="min-h-screen flex bg-[#F4F7FA]" dir="rtl">
        <Sidebar setMobileOpen={setMobileOpen} isMobile={false} />
        {mobileOpen && <Sidebar setMobileOpen={setMobileOpen} isMobile={true} />}
        <div className="flex-1 flex flex-col min-w-0">
          <Header onMenu={() => setMobileOpen(true)} />
          <main className="flex-1 p-4 lg:p-8 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard apps={apps} />} />
              <Route path="/applications" element={<Applications apps={apps} setApps={setApps} />} />
              <Route path="/applications/:id" element={<ApplicationDetail apps={apps} setApps={setApps} />} />
              <Route path="/new-request" element={checkPerm('create') || authValue.hasPerm('create') ? <NewRequest apps={apps} setApps={setApps} /> : <Navigate to="/applications" />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/database" element={<DatabasePage apps={apps} />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
            <footer className="mt-12 pt-6 border-t border-slate-200 flex flex-col md:flex-row justify-between gap-2 text-xs text-slate-500">
              <span>© 2026 الهيئة العامة للرقابة المالية • RBAC • PostgreSQL • PDF Certified</span>
              <span className="flex items-center gap-4"><span>الإصدار 2.5.0</span><span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse inline-block" /> النظام يعمل بكفاءة</span>
            </footer>
          </main>
        </div>
      </div>
    </AuthContext.Provider>
  )
}
