import React from 'react';
import { Award, Calendar, BookOpen, CheckCircle } from 'lucide-react';
import { Scholarship, SavedScholarship } from '../types';

interface KPICardsProps {
  totalCount: number;
  savedCount: number;
  upcomingCount: number;
  savedList: SavedScholarship[];
}

export function KPICards({ totalCount, savedCount, upcomingCount, savedList }: KPICardsProps) {
  // Calculate completion progress: (completed tasks / total tasks)
  const totalTasks = savedList.reduce((acc, item) => acc + item.tasks.length, 0);
  const completedTasks = savedList.reduce((acc, item) => acc + item.tasks.filter(t => t.completed).length, 0);
  
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const submittedCount = savedList.filter(item => item.status === 'submitted' || item.status === 'accepted').length;

  return (
    <div id="dashboard-kpis" className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div id="kpi-available" className="bg-white p-5 rounded-2xl shadow-xs border border-slate-100 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Indexed Funds</p>
          <h3 className="text-2xl font-bold font-sans text-slate-900 mt-0.5">{totalCount}</h3>
        </div>
      </div>

      <div id="kpi-deadlines" className="bg-white p-5 rounded-2xl shadow-xs border border-slate-100 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-rose-50 text-rose-600">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Urgent Deadlines</p>
          <h3 className="text-2xl font-bold font-sans text-slate-900 mt-0.5">{upcomingCount}</h3>
        </div>
      </div>

      <div id="kpi-saved" className="bg-white p-5 rounded-2xl shadow-xs border border-slate-100 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
          <Award className="w-5 h-5" />
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Tracking List</p>
          <h3 className="text-2xl font-bold font-sans text-slate-900 mt-0.5">{savedCount}</h3>
        </div>
      </div>

      <div id="kpi-progress" className="bg-white p-5 rounded-2xl shadow-xs border border-slate-100 flex items-center space-x-4">
        <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
          <CheckCircle className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Application Prep</p>
          <div className="flex items-baseline space-x-2 mt-0.5">
            <h3 className="text-2xl font-bold font-sans text-slate-900">{submittedCount}</h3>
            <span className="text-xs text-slate-500">submitted ({completionRate}% tasks)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
