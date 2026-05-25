import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { BackendService } from '../services/backendService';
import { 
  LayoutDashboard, 
  FileText, 
  CheckSquare, 
  BarChart3, 
  Users, 
  LogOut, 
  Menu, 
  X,
  ChevronRight,
  Settings,
  Wallet,
  BookOpen,
  Building2,
  ShieldCheck,
  ClipboardList,
  Database,
  KeyRound,
  History,
  FileCode
} from 'lucide-react';
import { UserProfile } from '../types';

interface MenuItem {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  path: string;
  roles?: string[];
}

interface MenuGroup {
  title: string;
  items: MenuItem[];
}

interface LayoutProps {
  children: React.ReactNode;
}

import NotificationCenter from './NotificationCenter';

export default function Layout({ children }: LayoutProps) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [activeOrg, setActiveOrg] = useState(localStorage.getItem('sila_active_org') || 'sila');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkAuth = async () => {
      const currentUser = BackendService.getCurrentUser();
      if (currentUser) {
        if (currentUser.status !== 'approved' && location.pathname !== '/pending') {
          navigate('/pending');
        }
        setUser(currentUser);
      } else {
        if (location.pathname !== '/login' && location.pathname !== '/register') {
          navigate('/login');
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, [navigate, location.pathname]);

  const handleLogout = () => {
    BackendService.logout();
    navigate('/login');
  };

  const handleOrgChange = (val: string) => {
    localStorage.setItem('sila_active_org', val);
    setActiveOrg(val);
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-stone-50">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!user || user.status !== 'approved') {
    return null; // Don't render anything while redirecting
  }

  const menuGroups: MenuGroup[] = [
    {
      title: 'ภาพรวม',
      items: [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' }
      ]
    },
    {
      title: '5 กระบวนการหลัก',
      items: [
        { icon: ShieldCheck, label: 'P1: ประเด็นการพัฒนา', path: '/strategic-alignment' },
        { icon: FileText, label: 'P2: แปลงแผนสู่ปฏิบัติ', path: '/projects' },
        { icon: Wallet, label: 'P3: แผนดำเนินงาน', path: '/execution-plans' },
        { icon: ClipboardList, label: 'P4: ติดตามประเมินผล', path: '/tracking' },
        { icon: BarChart3, label: 'P5: รายงานสรุปผู้บริหาร', path: '/executive-report' }
      ]
    },
    {
      title: 'งบประมาณ',
      items: [
        { icon: Database, label: 'บริหารงบประมาณ', path: '/e-laas' },
        { icon: History, label: 'ประวัติการปรับงบ', path: '/budget-adjustments' }
      ]
    },
    {
      title: 'รายงานราชการ',
      items: [
        { icon: FileText, label: 'แบบ ผ.01', path: '/report-pha01' },
        { icon: FileText, label: 'แบบ ผ.02', path: '/report-pha02' },
        { icon: FileText, label: 'แบบ ผด.01', path: '/report-phad01' },
        { icon: FileText, label: 'แบบ ผด.02', path: '/report-phad02' }
      ]
    },
    {
      title: 'ผู้ดูแลระบบ',
      items: [
        { icon: Users, label: 'จัดการผู้ใช้งาน', path: '/admin', roles: ['admin'] },
        { icon: ShieldCheck, label: 'อนุมัติโครงการ', path: '/approvals', roles: ['director', 'strategy', 'executive', 'admin'] }
      ]
    },
    {
      title: 'ระบบ',
      items: [
        { icon: FileCode, label: 'Google Sheet Script', path: '/google-sheets-script' },
        { icon: BookOpen, label: 'คู่มือการใช้งานแบบละเอียด', path: '/user-manual' }
      ]
    }
  ];

  return (
    <div className="flex h-screen bg-stone-50 font-sans text-stone-900">
      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-white shadow-xl transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-stone-100 px-6 py-4">
            <div className="flex items-center gap-2">
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-white shadow-md ${
                activeOrg === 'sila' ? 'bg-emerald-600' : 'bg-blue-700'
              }`}>
                <BookOpen size={18} />
              </div>
              <span className="text-sm font-black tracking-tight text-stone-800 font-prompt">
                {activeOrg === 'sila' ? 'ทม.ศิลา DIGITAL' : 'อบจ.ชัยภูมิ PLAN'}
              </span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-4">
            {menuGroups.map((group) => {
              // Filter out items that the current user doesn't have roles for
              const activeGroupItems = group.items.filter(item => !item.roles || (user && item.roles.includes(user.role)));
              
              if (activeGroupItems.length === 0) return null;

              return (
                <div key={group.title} className="space-y-1">
                  <span className="px-4 text-[10px] font-black tracking-wider text-stone-400 uppercase block font-prompt mb-1.5">
                    {group.title}
                  </span>
                  
                  {activeGroupItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3 rounded-xl px-4 py-2 text-[12px] font-extrabold transition-all duration-150 ${
                          isActive
                            ? activeOrg === 'sila' 
                              ? 'bg-emerald-50 text-emerald-800 shadow-xs border border-emerald-100/40'
                              : 'bg-blue-50 text-blue-800 shadow-xs border border-blue-100/40'
                            : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'
                        }`}
                      >
                        <item.icon size={15} className={isActive ? activeOrg === 'sila' ? 'text-emerald-700' : 'text-blue-700' : 'text-stone-400'} />
                        <span>{item.label}</span>
                        {isActive && <ChevronRight size={12} className="ml-auto text-stone-400" />}
                      </Link>
                    );
                  })}
                </div>
              );
            })}
          </nav>

          <div className="border-t border-stone-100 p-4">
            <div className="mb-4 flex items-center gap-3 px-2">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold ${
                activeOrg === 'sila' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
              }`}>
                {user?.displayName ? user.displayName.charAt(0) : 'U'}
              </div>
              <div className="flex flex-col overflow-hidden">
                <span className="truncate text-sm font-semibold">{user?.displayName}</span>
                <span className="truncate text-xs text-stone-400 capitalize">{user?.role}</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
            >
              <LogOut size={18} />
              <span>ออกจากระบบ</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center justify-between border-b border-stone-100 bg-white px-6">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
            <Menu size={24} />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1 bg-amber-500/15 text-amber-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-500/20 shadow-xs">
              ระบบงบแผนราชการดิจิทัล
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-stone-400 font-bold block">อปท:</span>
              <select
                value={activeOrg}
                onChange={(e) => handleOrgChange(e.target.value)}
                className="rounded-xl border border-stone-200 bg-stone-50/50 px-2 py-1 text-xs font-black text-stone-850 focus:outline-none focus:ring-1 focus:ring-stone-400 cursor-pointer"
              >
                <option value="sila">🍀 เทศบาลเมืองศิลา (ขอนแก่น)</option>
                <option value="chaiyaphum">🛡️ องค์การบริหารส่วนจังหวัดชัยภูมิ</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <NotificationCenter />
            <button className="rounded-full p-2 text-stone-400 hover:bg-stone-50 hover:text-stone-600">
              <Settings size={20} />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
