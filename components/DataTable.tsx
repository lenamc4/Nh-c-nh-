import React, { useState } from 'react';
import { Task } from '../types';
import { MoreHorizontal, Filter, Search, Calendar, User, Trash2, Edit, CheckCircle, MessageSquare, Zap, AlertCircle, Clock } from 'lucide-react';

interface DataTableProps {
  data: Task[];
}

export const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const [filterText, setFilterText] = useState('');
  const [filterAssignee, setFilterAssignee] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  // Extract unique assignees for filter
  const assignees = Array.from(new Set(data.map(d => d.assignee)));

  const filteredData = data.filter(item => {
    const matchesText = 
      item.content.toLowerCase().includes(filterText.toLowerCase()) || 
      item.docNumber.toLowerCase().includes(filterText.toLowerCase()) ||
      item.agency.toLowerCase().includes(filterText.toLowerCase());
    
    const matchesAssignee = filterAssignee ? item.assignee === filterAssignee : true;
    const matchesStatus = filterStatus ? item.status === filterStatus : true;

    return matchesText && matchesAssignee && matchesStatus;
  });

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Filter Section */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-4">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input 
                  type="text"
                  placeholder="Tên việc / số VB / cơ quan..." 
                  className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  value={filterText}
                  onChange={(e) => setFilterText(e.target.value)}
                />
             </div>
          </div>
          
          <div className="md:col-span-2">
            <div className="relative">
              <input type="date" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
           <div className="md:col-span-2">
            <div className="relative">
              <input type="date" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <div className="md:col-span-2">
            <select 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              value={filterAssignee}
              onChange={(e) => setFilterAssignee(e.target.value)}
            >
              <option value="">-- Tất cả nhân viên --</option>
              {assignees.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>

          <div className="md:col-span-2 flex gap-2">
             <select 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm text-slate-600 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="">-- Trạng thái --</option>
              <option value="processing">Đang xử lý</option>
              <option value="overdue">Quá hạn</option>
              <option value="near_deadline">Sắp hết hạn</option>
              <option value="completed">Hoàn thành</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-100">
             <button className="px-6 py-1.5 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors">
                Lọc
             </button>
             <button 
                onClick={() => {setFilterText(''); setFilterAssignee(''); setFilterStatus('')}}
                className="px-6 py-1.5 bg-slate-100 text-slate-600 text-sm font-medium rounded hover:bg-slate-200 transition-colors"
             >
                Xóa
             </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 text-xs font-bold uppercase text-slate-500 tracking-wider w-16 text-center">STT</th>
                <th className="p-4 text-xs font-bold uppercase text-slate-500 tracking-wider w-24">Số VB</th>
                <th className="p-4 text-xs font-bold uppercase text-slate-500 tracking-wider w-32">Cơ quan</th>
                <th className="p-4 text-xs font-bold uppercase text-slate-500 tracking-wider">Công việc / Trích yếu</th>
                <th className="p-4 text-xs font-bold uppercase text-slate-500 tracking-wider w-40">Người phụ trách</th>
                <th className="p-4 text-xs font-bold uppercase text-slate-500 tracking-wider w-32">Hạn xử lý</th>
                <th className="p-4 text-xs font-bold uppercase text-slate-500 tracking-wider w-36 text-center">Trạng thái</th>
                <th className="p-4 text-xs font-bold uppercase text-slate-500 tracking-wider w-32 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredData.map((row, index) => (
                <tr key={row.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="p-4 text-sm text-slate-500 text-center">{index + 1}</td>
                  <td className="p-4 text-sm font-medium text-blue-600">
                    <div className="flex flex-col">
                        <span>{row.docNumber}</span>
                        <span className="text-slate-400 text-xs">Link</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-slate-700">{row.agency}</td>
                  <td className="p-4">
                    <div className="text-sm font-semibold text-slate-800">{row.content}</div>
                    {row.notes && <div className="text-xs text-slate-500 mt-1 flex items-center gap-1"><MessageSquare className="w-3 h-3"/> {row.notes}</div>}
                  </td>
                  <td className="p-4 text-sm font-medium text-slate-700">
                    {row.assignee}
                    {row.assigneeEmail && <div className="text-xs text-slate-400 font-normal">CC: {row.assigneeEmail}</div>}
                  </td>
                  <td className="p-4 text-sm text-slate-600">{row.deadline}</td>
                  <td className="p-4 text-center">
                    <div className="flex flex-col gap-1 items-center">
                        {row.status === 'overdue' && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-600">
                                Quá hạn
                            </span>
                        )}
                        {row.status === 'near_deadline' && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">
                                Gần hết hạn
                            </span>
                        )}
                        {row.status === 'processing' && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-600">
                                Đang xử lý
                            </span>
                        )}
                        {row.status === 'completed' && (
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-600">
                                Hoàn thành
                            </span>
                        )}
                        
                        {row.isUrgent && (
                             <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-red-200 text-[10px] font-bold text-red-600 bg-red-50 mt-1">
                                <Zap className="w-3 h-3 fill-red-600" /> KHẨN
                            </span>
                        )}
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center items-center gap-2">
                      <button className="p-1.5 text-blue-500 hover:bg-blue-50 rounded transition-colors" title="Trao đổi">
                        <MessageSquare className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-500 hover:bg-slate-100 rounded transition-colors" title="Chỉnh sửa">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-emerald-500 hover:bg-emerald-50 rounded transition-colors" title="Hoàn thành">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-rose-500 hover:bg-rose-50 rounded transition-colors" title="Xóa">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                  <tr>
                      <td colSpan={8} className="p-8 text-center text-slate-500 italic">
                          Không tìm thấy công việc nào phù hợp với bộ lọc.
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 flex justify-between items-center text-sm text-slate-500">
            <span>Hiển thị 1-{filteredData.length} trong tổng số {data.length} công việc</span>
             <div className="flex gap-1">
                <button className="px-3 py-1 border rounded hover:bg-slate-50">Trước</button>
                <button className="px-3 py-1 bg-blue-600 text-white rounded">1</button>
                <button className="px-3 py-1 border rounded hover:bg-slate-50">2</button>
                <button className="px-3 py-1 border rounded hover:bg-slate-50">Sau</button>
             </div>
        </div>
      </div>
    </div>
  );
};