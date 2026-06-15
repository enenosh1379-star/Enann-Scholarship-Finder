import React, { useState } from 'react';
import { CheckSquare, Square, Trash2, Save, FileText, ClipboardList, CheckCircle2, ChevronDown, Plus, ExternalLink, Award } from 'lucide-react';
import { SavedScholarship, Scholarship, ScholarshipTask } from '../types';

interface ApplicationTrackerProps {
  savedList: SavedScholarship[];
  onUpdateStatus: (id: string, status: SavedScholarship['status']) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onAddTask: (id: string, taskText: string) => void;
  onToggleTask: (id: string, taskId: string) => void;
  onRemoveTask: (id: string, taskId: string) => void;
  onRemoveFromTracker: (id: string) => void;
}

export function ApplicationTracker({
  savedList,
  onUpdateStatus,
  onUpdateNotes,
  onAddTask,
  onToggleTask,
  onRemoveTask,
  onRemoveFromTracker
}: ApplicationTrackerProps) {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [newTaskTexts, setNewTaskTexts] = useState<{ [key: string]: string }>({});

  const handleAddTaskSubmit = (e: React.FormEvent, id: string) => {
    e.preventDefault();
    const txt = newTaskTexts[id]?.trim();
    if (!txt) return;
    onAddTask(id, txt);
    setNewTaskTexts({ ...newTaskTexts, [id]: '' });
  };

  const getStatusBadgeClass = (status: SavedScholarship['status']) => {
    switch (status) {
      case 'saved':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'interested':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'preparing':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'submitted':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'accepted':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  if (savedList.length === 0) {
    return (
      <div id="no-tracked-items" className="bg-slate-50 border border-dashed border-slate-200 p-12 text-center rounded-3xl">
        <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h3 className="text-lg font-bold text-slate-700 font-sans">No saved programs yet</h3>
        <p className="text-slate-500 text-sm max-w-sm mx-auto mt-1 leading-relaxed">
          Browse our Curated Directory or launch the AI Matchmaker to discover funding options. Click the bookmark icon relative to any card to track progress.
        </p>
      </div>
    );
  }

  return (
    <div id="tracker-root" className="space-y-6">
      <div className="flex items-center space-x-2.5 mb-2">
        <ClipboardList className="w-5.5 h-5.5 text-indigo-600" />
        <h2 className="text-lg font-bold font-sans text-slate-800 m-0">My Applications Strategy Tracker</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: List of applications with quick stats */}
        <div className="lg:col-span-5 space-y-3">
          {savedList.map((item) => {
            const completed = item.tasks.filter(t => t.completed).length;
            const total = item.tasks.length;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
            const isSelected = activeItem === item.scholarshipId || (activeItem === null && savedList[0].scholarshipId === item.scholarshipId);
            
            // Sync default active item
            if (activeItem === null) {
              setActiveItem(item.scholarshipId);
            }

            return (
              <div
                key={item.scholarshipId}
                onClick={() => setActiveItem(item.scholarshipId)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                  isSelected 
                    ? 'bg-white border-indigo-600 shadow-md ring-2 ring-indigo-50/50' 
                    : 'bg-white border-slate-100 hover:border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeClass(item.status)}`}>
                      {item.status.toUpperCase()}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold whitespace-nowrap">
                      Worth: {item.scholarship.amount}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-800 line-clamp-1 mb-0.5" title={item.scholarship.title}>
                    {item.scholarship.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-1">{item.scholarship.provider}</p>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-50 text-[10px] text-slate-500 font-semibold">
                  <div className="flex items-center space-x-1.5">
                    <span className="bg-slate-100 text-slate-600 rounded-sm px-1.5 py-0.5 font-bold">
                      {completed}/{total} tasks
                    </span>
                    <span>({pct}% done)</span>
                  </div>
                  <span className="text-rose-500 font-semibold">{item.scholarship.deadline}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right column: Active detail editor and checklist */}
        <div className="lg:col-span-7">
          {savedList.map((item) => {
            const isSelected = activeItem === item.scholarshipId || (activeItem === null && savedList[0].scholarshipId === item.scholarshipId);
            if (!isSelected) return null;

            return (
              <div 
                key={item.scholarshipId} 
                className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs space-y-6"
              >
                {/* Header info */}
                <div className="pb-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex-1">
                    <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider block mb-1">
                      {item.scholarship.category === 'seminary' ? 'Theological Seminary' : 'Traditional Academic'}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800 leading-tight mb-1">
                      {item.scholarship.title}
                    </h3>
                    <p className="text-xs text-slate-500">Presented by <span className="text-slate-700 font-medium">{item.scholarship.provider}</span></p>
                  </div>

                  <button
                    onClick={() => onRemoveFromTracker(item.scholarshipId)}
                    className="flex items-center space-x-1 text-xs text-rose-500 hover:text-rose-700 font-semibold shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete</span>
                  </button>
                </div>

                {/* Status selector & Link */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Application Status</label>
                    <div className="relative">
                      <select
                        value={item.status}
                        onChange={(e) => onUpdateStatus(item.scholarshipId, e.target.value as any)}
                        className={`w-full text-sm pl-3 pr-8 py-2 border rounded-xl appearance-none font-bold bg-white focus:outline-hidden ring-offset-2 focus:ring-2 focus:ring-indigo-100 ${
                          item.status === 'accepted' ? 'border-emerald-300 text-emerald-800' : 'border-slate-200 text-slate-700'
                        }`}
                      >
                        <option value="saved">Bookmarked / Saved</option>
                        <option value="interested">High Interest</option>
                        <option value="preparing">Preparing Materials</option>
                        <option value="submitted">Submitted Application</option>
                        <option value="accepted">Accepted 🎉</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex flex-col justify-end">
                    <a
                      href={item.scholarship.officialUrl}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="inline-flex items-center justify-center space-x-2 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold py-2 px-4 rounded-xl text-xs border border-slate-200 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0 text-slate-500" />
                      <span>Official Submission Portal</span>
                    </a>
                  </div>
                </div>

                {/* Checklists */}
                <div>
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-50">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center space-x-1.5">
                      <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                      <span>Application Checklist</span>
                    </h4>
                    <span className="text-[10px] text-slate-400 font-semibold">
                      {item.tasks.filter(t => t.completed).length} of {item.tasks.length} done
                    </span>
                  </div>

                  {/* Tasks List */}
                  <div className="space-y-2 mb-3">
                    {item.tasks.map((task) => (
                      <div 
                        key={task.id} 
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 group border border-slate-100/40"
                      >
                        <button
                          onClick={() => onToggleTask(item.scholarshipId, task.id)}
                          className="flex items-center space-x-3 text-left flex-1"
                        >
                          {task.completed ? (
                            <CheckSquare className="w-4.5 h-4.5 text-indigo-600 shrink-0" />
                          ) : (
                            <Square className="w-4.5 h-4.5 text-slate-300 shrink-0" />
                          )}
                          <span className={`text-xs text-slate-700 ${task.completed ? 'line-through text-slate-400' : ''}`}>
                            {task.text}
                          </span>
                        </button>

                        <button
                          onClick={() => onRemoveTask(item.scholarshipId, task.id)}
                          className="text-slate-300 hover:text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                          title="Delete Milestone"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add fresh task form */}
                  <form onSubmit={(e) => handleAddTaskSubmit(e, item.scholarshipId)} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={newTaskTexts[item.scholarshipId] || ''}
                      onChange={(e) => setNewTaskTexts({ ...newTaskTexts, [item.scholarshipId]: e.target.value })}
                      placeholder="Add draft requirements, pastor notes, or transcript steps..."
                      className="flex-1 text-xs px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 outline-hidden focus:border-indigo-600 text-slate-700 placeholder-slate-400 bg-white"
                    />
                    <button
                      type="submit"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-xl shrink-0 transition-colors"
                      title="Add milestone"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </form>
                </div>

                {/* Personal Notes */}
                <div className="flex flex-col">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                    <FileText className="w-4 h-4 text-indigo-500" />
                    <span>Private Research & Essay Drafting Notes</span>
                  </label>
                  <textarea
                    value={item.notes}
                    onChange={(e) => onUpdateNotes(item.scholarshipId, e.target.value)}
                    placeholder="Enter deadline info, logins, requirements, contact names, or draft parts of your essay here..."
                    className="w-full h-28 text-xs p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 outline-hidden focus:border-indigo-600 text-slate-700 placeholder-slate-400 leading-relaxed"
                  />
                  <span className="text-[10px] text-slate-400 italic mt-1.5 text-right font-medium">Notes preserve locally and auto-save on change.</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
