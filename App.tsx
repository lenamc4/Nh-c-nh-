import React, { useState, useEffect } from 'react';
import { LayoutList, FileText, BarChart3, Settings, Bell, Menu, Plus, Mail, Sheet, CheckCircle2, AlertCircle, Clock, Layers } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { DataTable } from './components/DataTable';
import { AiAssistant } from './components/AiAssistant';
import { StatsCard } from './components/StatsCard';
import { ViewState, Task, NavItem } from './types';

// Mock Data specialized for Government Documents
const MOCK_TASKS: Task[] = [
  {
    id: '1',
    docNumber: '123/BC-SGD',
    agency: 'Sở giáo dục',
    content: 'Báo cáo công việc chuyển đổi số tháng 12',
    assignee: 'Nguyễn Văn B',
    assigneeEmail: 'nvb@gmail.com',
    deadline: '2025-12-02',
    status: 'overdue',
    isUrgent: true,
    notes: 'CC: A@GMAIL.COM'
  },
  {
    id: '2',
    docNumber: '45/KH-UBND',
    agency: 'UBND Huyện A',
    content: 'Kế hoạch tổ chức lễ hội văn hóa xuân 2026',
    assignee: 'Trần Thị C',
    assigneeEmail: 'ttc@gmail.com',
    deadline: '2025-12-03',
    status: 'near_deadline',
    isUrgent: true,
  },
  {
    id: '3',
    docNumber: '99/GM-MTTQ',
    agency: 'MTTQVN xã',
    content: 'Lịch Tuần làm việc ban thường vụ',
    assignee: 'Lê Văn A',
    assigneeEmail: 'lva@gmail.com',
    deadline: '2025-12-06',
    status: 'processing',
    isUrgent: false,
    notes: 'Chuẩn bị phòng họp'
  },
  {
    id: '4',
    docNumber: '102/TB-VP',
    agency: 'Văn phòng UBND',
    content: 'Thông báo nghỉ tết dương lịch',
    assignee: 'Nguyễn Văn B',
    assigneeEmail: '',
    deadline: '2025-12-01',
    status: 'completed',
    isUrgent: false,
  },
  {
    id: '5',
    docNumber: '11/CV-TNMT',
    agency: 'Phòng TNMT',
    content: 'Xử lý đơn thư kiến nghị của công dân ấp 4',
    assignee: 'Phạm Văn D',
    assigneeEmail: 'pvd@gmail.com',
    deadline: '2025-11-28',
    status: 'overdue',
    isUrgent: false,
  },
  {
    id: '6',
    docNumber: '67/QĐ-UBND',
    agency: 'UBND Xã',
    content: 'Quyết định thành lập tổ công tác',
    assignee: 'Trần Thị C',
    assigneeEmail: '',
    deadline: '2025-12-10',
    status: 'processing',
    isUrgent: false,
  },
   {
    id: '7',
    docNumber: '88/KH-DOAN',
    agency: 'Đoàn Thanh Niên',
    content: 'Ra quân dọn dẹp vệ sinh môi trường',
    assignee: 'Lê Văn A',
    assigneeEmail: '',
    deadline: '2025-12-05',
    status: 'near_deadline',
    isUrgent: false,
  }
];

const NAV_ITEMS: NavItem[] = [
  { id: ViewState.TASK_LIST, label: 'Danh sách công việc', icon: <LayoutList className="w-5 h-5" /> },
  { id: ViewState.CALENDAR, label: 'Lịch công tác', icon: <FileText className="w-5 h-5" /> },
  { id: ViewState.REPORTS, label: 'Báo cáo thống kê', icon: <BarChart3 className="w-5 h-5" /> },
  { id: ViewState.SETTINGS, label: 'Cấu hình hệ thống', icon: <Settings className="w-5 h-5" /> },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.TASK_LIST);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [tasks] = useState<Task[]>(MOCK_TASKS);

  // Compute Stats
  const stats = {
    total: tasks.length,
    processing: tasks.filter(t => t.status === 'processing').length,
    overdue: tasks.filter(t => t.status === 'overdue').length,
    completed: tasks.filter(t => t.status === 'completed').length,
    near: tasks.filter(t => t.status === 'near_deadline').length,
  };

  return (
    <div className="min-h-screen bg-slate-100 flex font-sans text-slate-800">
      
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:translate-x-0 flex flex-col
      `}>
        <div className="h-20 flex items-center px-6 border-b border-slate-100">
           <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hệ Thống</span>
              <h1 className="text-lg font-bold text-slate-800 uppercase leading-tight">Nhắc Hạn Văn Bản</h1>
           </div>
        </div>

        <div className="p-4">
            <button 
                onClick={() => setIsAiModalOpen(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors font-semibold mb-2"
            >
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                     <FileText className="w-5 h-5" />
                </div>
                <div className="text-left flex-1 pl-2">
                    <p className="text-xs text-blue-500 uppercase font-bold">Trợ lý ảo</p>
                    <p className="text-sm font-bold">UBND XÃ A</p>
                </div>
            </button>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-medium
                ${currentView === item.id 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100">
            <p className="text-xs text-slate-400">
                UBND XÃ A<br/>
                Hệ thống nhắc hạn văn bản v2.0
            </p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Top Header Bar */}
        <header className="h-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md flex items-center justify-between px-6 z-30 shrink-0">
          <div className="flex items-center gap-4">
             <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-1 hover:bg-white/20 rounded"
              >
                <Menu className="w-6 h-6" />
              </button>
            <div className="flex flex-col">
                <h2 className="text-lg font-bold leading-none">UBND XÃ A</h2>
                <p className="text-xs text-blue-100 opacity-90 mt-1">NHẮC HẠN VĂN BẢN - Hệ thống làm việc nội bộ</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-green-500 hover:bg-green-600 rounded text-xs font-bold transition-colors shadow-sm">
                <Sheet className="w-4 h-4" /> Xuất Excel
             </button>
             <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 rounded text-xs font-bold transition-colors shadow-sm">
                <Mail className="w-4 h-4" /> Gửi mail nhắc
             </button>
             <button className="flex items-center gap-2 px-3 py-1.5 bg-white text-blue-700 hover:bg-slate-100 rounded text-xs font-bold transition-colors shadow-sm">
                <Plus className="w-4 h-4" /> Thêm việc
             </button>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth">
          <div className="max-w-[1600px] mx-auto space-y-6">
            
            {/* Breadcrumb / Title */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h3 className="text-xl font-bold text-slate-800">Quản lý công việc / Nhắc hạn văn bản</h3>
                    <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                        Hôm nay: Thứ Tư, 3 tháng 12, 2025
                    </p>
                </div>
                <div className="flex items-center text-xs font-medium text-amber-600 bg-amber-50 px-3 py-2 rounded-lg border border-amber-100">
                    <Bell className="w-4 h-4 mr-2" />
                    Gần hết hạn màu vàng, quá hạn màu đỏ; ưu tiên/khẩn có nhãn riêng.
                </div>
            </div>

            {/* View Content */}
            {currentView === ViewState.TASK_LIST && (
                <>
                    {/* Stats Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatsCard 
                            title="Tổng Số Công Việc" 
                            value={stats.total} 
                            icon={<Layers className="w-6 h-6 text-blue-600"/>} 
                            colorClass="bg-blue-100"
                        />
                         <StatsCard 
                            title="Đang Xử Lý" 
                            value={stats.processing} 
                            icon={<Clock className="w-6 h-6 text-indigo-600"/>} 
                            colorClass="bg-indigo-100"
                        />
                         <StatsCard 
                            title="Quá Hạn" 
                            value={stats.overdue} 
                            icon={<AlertCircle className="w-6 h-6 text-red-600"/>} 
                            colorClass="bg-red-100"
                        />
                         <StatsCard 
                            title="Hoàn Thành" 
                            value={stats.completed} 
                            icon={<CheckCircle2 className="w-6 h-6 text-emerald-600"/>} 
                            colorClass="bg-emerald-100"
                        />
                    </div>

                    {/* Main Table & Filter */}
                    <DataTable data={tasks} />
                </>
            )}

            {currentView === ViewState.REPORTS && (
                <Dashboard data={tasks} />
            )}
            
            {(currentView === ViewState.CALENDAR || currentView === ViewState.SETTINGS) && (
                <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl border border-slate-200 shadow-sm">
                    <Settings className="w-16 h-16 text-slate-200 mb-4" />
                    <h3 className="text-lg font-medium text-slate-500">Chức năng đang phát triển</h3>
                    <p className="text-slate-400">Vui lòng quay lại sau.</p>
                </div>
            )}
            
          </div>
        </main>
      </div>

      {/* AI Modal */}
      <AiAssistant 
        isOpen={isAiModalOpen} 
        onClose={() => setIsAiModalOpen(false)} 
        data={tasks}
      />
    </div>
  );
};

export default App;