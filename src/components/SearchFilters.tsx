import React from 'react';
import { Search, Filter, RefreshCw, Layers } from 'lucide-react';
import { ScholarshipCategory } from '../types';

interface SearchFiltersProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  categoryFilter: 'all' | ScholarshipCategory;
  setCategoryFilter: (val: 'all' | ScholarshipCategory) => void;
  levelFilter: string;
  setLevelFilter: (val: string) => void;
  minAwardType: string;
  setMinAwardType: (val: string) => void;
  religionFilter: string;
  setReligionFilter: (val: string) => void;
  scopeFilter: string;
  setScopeFilter: (val: string) => void;
  sortBy: 'deadline' | 'amount' | 'title';
  setSortBy: (val: 'deadline' | 'amount' | 'title') => void;
  onReset: () => void;
  resultCount: number;
}

export function SearchFilters({
  searchQuery,
  setSearchQuery,
  categoryFilter,
  setCategoryFilter,
  levelFilter,
  setLevelFilter,
  minAwardType,
  setMinAwardType,
  religionFilter,
  setReligionFilter,
  scopeFilter,
  setScopeFilter,
  sortBy,
  setSortBy,
  onReset,
  resultCount
}: SearchFiltersProps) {
  return (
    <div id="filter-panel" className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5 pb-5 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Filter className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-800 font-sans">Browse & Filter Scholarships</h2>
          <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-semibold">
            {resultCount} found
          </span>
        </div>
        
        <button
          onClick={onReset}
          className="flex items-center space-x-1.5 text-xs text-slate-500 hover:text-indigo-600 font-medium transition-colors"
          title="Reset all filters"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Search Input */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Search Keywords</label>
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Oxford, FTE, Gates..."
              className="w-full text-sm pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-slate-700 placeholder-slate-400"
            />
          </div>
        </div>

        {/* Category: Academic vs Seminary */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Focus Category</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as any)}
            className="w-full text-sm px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-slate-700 bg-white"
          >
            <option value="all">All Education Types</option>
            <option value="academic">Traditional Academic Studies</option>
            <option value="seminary">Theological seminaries & Ministries</option>
          </select>
        </div>

        {/* Study Level */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Study Level</label>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="w-full text-sm px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-slate-700 bg-white"
          >
            <option value="all">All Study Levels</option>
            <option value="Undergraduate">Undergraduate Students</option>
            <option value="Graduate">Graduate (Master/MTS)</option>
            <option value="M.Div">M.Div / Rabbinical Ministry</option>
            <option value="Doctoral">Doctoral (PhD/ThD)</option>
          </select>
        </div>

        {/* Funding Scope */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Funding Amount</label>
          <select
            value={minAwardType}
            onChange={(e) => setMinAwardType(e.target.value)}
            className="w-full text-sm px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-slate-700 bg-white"
          >
            <option value="all">Any Funding Size</option>
            <option value="full">Full Tuition / Fully Funded</option>
            <option value="stipend">Includes Living Stipend</option>
            <option value="partial">Helper grants / Custom Varies</option>
          </select>
        </div>

        {/* Regional Scope */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Regional Scope</label>
          <select
            value={scopeFilter}
            onChange={(e) => setScopeFilter(e.target.value)}
            className="w-full text-sm px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-slate-700 bg-white"
          >
            <option value="all">Local & International</option>
            <option value="Local">Local US / Regional</option>
            <option value="International">International Scholars</option>
          </select>
        </div>

        {/* Religion Focus */}
        <div className="flex flex-col">
          <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Religious Affiliation</label>
          <select
            value={religionFilter}
            onChange={(e) => setReligionFilter(e.target.value)}
            className="w-full text-sm px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-slate-700 bg-white"
          >
            <option value="all">Any / General</option>
            <option value="Christian">Christian / Evangelical</option>
            <option value="Jewish">Jewish Theological</option>
            <option value="Interfaith">Interfaith / Ecumenical</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-4 mt-4 pt-4 border-t border-slate-50">
        <div id="active-pills" className="flex flex-wrap gap-2 text-xs">
          {categoryFilter !== 'all' && (
            <span className="bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-lg font-medium flex items-center space-x-1">
              <span>Focus: {categoryFilter === 'academic' ? 'Academic' : 'Seminary'}</span>
            </span>
          )}
          {levelFilter !== 'all' && (
            <span className="bg-amber-50 text-amber-700 px-2.5 py-1 rounded-lg font-medium flex items-center space-x-1">
              <span>Level: {levelFilter}</span>
            </span>
          )}
          {minAwardType !== 'all' && (
            <span className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg font-medium flex items-center space-x-1">
              <span>Funding: {minAwardType === 'full' ? 'Full Tuition' : 'Includes Stipend'}</span>
            </span>
          )}
          {scopeFilter !== 'all' && (
            <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg font-medium flex items-center space-x-1">
              <span>Scope: {scopeFilter}</span>
            </span>
          )}
          {religionFilter !== 'all' && (
            <span className="bg-rose-50 text-rose-700 px-2.5 py-1 rounded-lg font-medium flex items-center space-x-1">
              <span>Affiliation: {religionFilter}</span>
            </span>
          )}
        </div>

        {/* Sort Controls */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 font-medium ml-auto">
          <span>Sort By:</span>
          <button
            onClick={() => setSortBy('deadline')}
            className={`px-2.5 py-1 rounded-lg transition-colors ${sortBy === 'deadline' ? 'bg-slate-100 text-slate-800 font-semibold' : 'hover:bg-slate-50'}`}
          >
            Deadline
          </button>
          <button
            onClick={() => setSortBy('amount')}
            className={`px-2.5 py-1 rounded-lg transition-colors ${sortBy === 'amount' ? 'bg-slate-100 text-slate-800 font-semibold' : 'hover:bg-slate-50'}`}
          >
            Award Value
          </button>
          <button
            onClick={() => setSortBy('title')}
            className={`px-2.5 py-1 rounded-lg transition-colors ${sortBy === 'title' ? 'bg-slate-100 text-slate-800 font-semibold' : 'hover:bg-slate-50'}`}
          >
            Title
          </button>
        </div>
      </div>
    </div>
  );
}
