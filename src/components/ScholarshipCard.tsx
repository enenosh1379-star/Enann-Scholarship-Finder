import React from 'react';
import { Calendar, DollarSign, Award, ExternalLink, Bookmark, BookmarkCheck, BookOpen, GraduationCap } from 'lucide-react';
import { Scholarship } from '../types';

interface ScholarshipCardProps {
  key?: string;
  scholarship: Scholarship;
  isSaved: boolean;
  onSaveToggle: (s: Scholarship) => void;
}

export function ScholarshipCard({ scholarship, isSaved, onSaveToggle }: ScholarshipCardProps) {
  const isSeminary = scholarship.category === 'seminary';

  return (
    <div 
      id={`scholarship-${scholarship.id}`}
      className={`relative bg-white rounded-2xl border-l-4 p-5 hover:shadow-md transition-all duration-200 border border-slate-100 flex flex-col justify-between ${
        isSeminary ? 'border-l-amber-500 hover:border-l-amber-600' : 'border-l-indigo-600 hover:border-l-indigo-700'
      }`}
    >
      <div className="flex-1">
        {/* Top Badges */}
        <div className="flex items-center justify-between mb-3 gap-2">
          <div className="flex items-center space-x-2">
            <span 
              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                isSeminary 
                  ? 'bg-amber-50 text-amber-800 border border-amber-100' 
                  : 'bg-indigo-50 text-indigo-800 border border-indigo-100'
              }`}
            >
              {isSeminary ? 'Seminary / Theology' : 'Academic Study'}
            </span>
            {scholarship.scope && (
              <span 
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                  scholarship.scope === 'International'
                    ? 'bg-blue-50 text-blue-800 border border-blue-100'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                }`}
              >
                {scholarship.scope === 'International' ? '🌐 International' : '📍 Local / US'}
              </span>
            )}
            {scholarship.religionOrDenomination && scholarship.religionOrDenomination !== 'General' && (
              <span className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                {scholarship.religionOrDenomination}
              </span>
            )}
          </div>

          <button
            onClick={() => onSaveToggle(scholarship)}
            className={`p-1.5 rounded-lg transition-colors duration-150 ${
              isSaved 
                ? 'text-indigo-600 bg-indigo-50 hover:bg-indigo-100' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
            }`}
            title={isSaved ? "Remove from Tracker" : "Track Scholarship"}
          >
            {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
          </button>
        </div>

        {/* Title & Sponsoring Provider */}
        <h3 className="text-base font-bold text-slate-800 font-sans tracking-tight mb-1 line-clamp-2">
          {scholarship.title}
        </h3>
        <p className="text-xs text-slate-500 font-medium mb-3">
          Presented by <span className="text-slate-700">{scholarship.provider}</span>
        </p>

        {/* Key Info row: Worth & Deadline */}
        <div className="grid grid-cols-2 gap-2 mb-3 bg-slate-50 p-2.5 rounded-xl text-xs">
          <div className="flex items-center space-x-1.5 text-slate-600">
            <DollarSign className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold text-emerald-700 truncate" title={scholarship.amount}>
              {scholarship.amount}
            </span>
          </div>
          <div className="flex items-center space-x-1.5 text-slate-600">
            <Calendar className="w-4 h-4 text-rose-500 shrink-0" />
            <span className="font-medium text-slate-700 truncate" title={scholarship.deadline}>
              {scholarship.deadline}
            </span>
          </div>
        </div>

        {/* Description & Eligibility details */}
        <p className="text-xs text-slate-600 line-clamp-3 mb-3 leading-relaxed">
          {scholarship.description}
        </p>

        {/* Eligibility Criteria section */}
        <div className="mb-4">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Eligibility Parameters</h4>
          <p className="text-xs text-slate-700 line-clamp-2 leading-relaxed">
            {scholarship.eligibility}
          </p>
        </div>
      </div>

      {/* Card Footer: Level Badges & CTA Link */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-50 mt-auto">
        <div className="flex flex-wrap gap-1">
          {scholarship.level.slice(0, 2).map((lvl, index) => (
            <span 
              key={index}
              className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium"
            >
              {lvl}
            </span>
          ))}
          {scholarship.level.length > 2 && (
            <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md font-medium">
              +{scholarship.level.length - 2}
            </span>
          )}
        </div>

        <a
          href={scholarship.officialUrl}
          target="_blank"
          referrerPolicy="no-referrer"
          className="flex items-center space-x-1 text-xs text-indigo-600 hover:text-indigo-800 font-bold hover:underline transition-colors ml-2 shrink-0"
        >
          <span>Portals</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
