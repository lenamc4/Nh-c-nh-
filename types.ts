import React from 'react';

export interface Task {
  id: string;
  docNumber: string; // Số VB (e.g., 123/BC-UBND)
  agency: string; // Cơ quan ban hành (e.g., Sở GD&ĐT)
  content: string; // Trích yếu nội dung
  assignee: string; // Người phụ trách
  assigneeEmail: string;
  deadline: string; // Hạn xử lý
  status: 'processing' | 'overdue' | 'completed' | 'near_deadline';
  isUrgent: boolean;
  notes?: string;
}

export interface DashboardStats {
  total: number;
  processing: number;
  overdue: number;
  completed: number;
  nearDeadline: number;
}

export enum ViewState {
  TASK_LIST = 'TASK_LIST',
  CALENDAR = 'CALENDAR',
  REPORTS = 'REPORTS',
  SETTINGS = 'SETTINGS'
}

export interface NavItem {
  id: ViewState;
  label: string;
  icon: React.ReactNode;
}