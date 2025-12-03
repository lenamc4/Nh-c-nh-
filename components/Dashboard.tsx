import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Task } from '../types';

interface DashboardProps {
  data: Task[];
}

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  // Aggregate data for charts
  const statusCounts = {
    processing: data.filter(t => t.status === 'processing').length,
    overdue: data.filter(t => t.status === 'overdue').length,
    completed: data.filter(t => t.status === 'completed').length,
    near: data.filter(t => t.status === 'near_deadline').length,
  };

  const pieData = [
    { name: 'Đang xử lý', value: statusCounts.processing, color: '#3b82f6' },
    { name: 'Quá hạn', value: statusCounts.overdue, color: '#ef4444' },
    { name: 'Hoàn thành', value: statusCounts.completed, color: '#22c55e' },
    { name: 'Sắp hết hạn', value: statusCounts.near, color: '#f59e0b' },
  ].filter(d => d.value > 0);

  // Tasks by Assignee (Top 5)
  const assigneeCounts: {[key: string]: number} = {};
  data.forEach(t => {
    assigneeCounts[t.assignee] = (assigneeCounts[t.assignee] || 0) + 1;
  });
  
  const barData = Object.keys(assigneeCounts)
    .map(key => ({ name: key, count: assigneeCounts[key] }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in p-2">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-xl font-bold text-slate-800 mb-2">Báo Cáo Thống Kê Tình Hình Xử Lý Văn Bản</h3>
        <p className="text-slate-500 mb-6">Tổng hợp số liệu xử lý công việc theo trạng thái và cán bộ phụ trách.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Status Distribution */}
          <div className="h-80">
            <h4 className="text-sm font-semibold text-slate-600 mb-4 text-center">Tỷ lệ Trạng thái Công việc</h4>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Tasks by Assignee */}
          <div className="h-80">
             <h4 className="text-sm font-semibold text-slate-600 mb-4 text-center">Top Cán bộ có nhiều việc nhất</h4>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={20} name="Số lượng công việc" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};