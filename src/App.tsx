/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Award, ClipboardList, BookOpen, GraduationCap, Compass, Layers, Library, Handshake } from 'lucide-react';
import { Scholarship, SavedScholarship, ScholarshipTask } from './types';
import { CURATED_SCHOLARSHIPS } from './scholarshipData';
import { KPICards } from './components/KPICards';
import { SearchFilters } from './components/SearchFilters';
import { ScholarshipCard } from './components/ScholarshipCard';
import { MatchmakerForm } from './components/MatchmakerForm';
import { ApplicationTracker } from './components/ApplicationTracker';
import { SponsorsHub } from './components/SponsorsHub';

export default function App() {
  // Current active viewport tab
  const [currentTab, setCurrentTab] = useState<'browse' | 'copilot' | 'tracker' | 'support'>('browse');

  // Core database of scholarships (loaded with curated ones, and expanded if AI matches are found)
  const [scholarships, setScholarships] = useState<Scholarship[]>(() => {
    const savedCustom = localStorage.getItem('schol_finder_custom_scholarships');
    if (savedCustom) {
      try {
        const parsed = JSON.parse(savedCustom);
        return [...CURATED_SCHOLARSHIPS, ...parsed];
      } catch (e) {
        return CURATED_SCHOLARSHIPS;
      }
    }
    return CURATED_SCHOLARSHIPS;
  });

  // Track user-saved applications, status, and custom tasks
  const [savedScholarships, setSavedScholarships] = useState<SavedScholarship[]>(() => {
    const saved = localStorage.getItem('schol_finder_saved_scholarships');
    return saved ? JSON.parse(saved) : [];
  });

  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'academic' | 'seminary'>('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [minAwardType, setMinAwardType] = useState('all'); // 'all', 'full', 'stipend', 'partial'
  const [religionFilter, setReligionFilter] = useState('all');
  const [scopeFilter, setScopeFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'deadline' | 'amount' | 'title'>('deadline');

  // Notification / Alert Banner state
  const [alertMsg, setAlertMsg] = useState<{ type: 'success' | 'info'; text: string } | null>({
    type: 'info',
    text: "AI capabilities are active on the server. Try our AI Interactive Matchmaker with real-time browser grounding!"
  });

  // Persist saved list changes to local storage
  useEffect(() => {
    localStorage.setItem('schol_finder_saved_scholarships', JSON.stringify(savedScholarships));
  }, [savedScholarships]);

  // Handle dynamic matched entries from AI
  const handleAIMatchesFound = (newMatches: Scholarship[]) => {
    // Collect only matched items that are not already present in our current state array
    const filteredNew = newMatches.filter(n => !scholarships.some(s => s.title.toLowerCase() === n.title.toLowerCase()));
    
    if (filteredNew.length > 0) {
      const updatedList = [...scholarships, ...filteredNew];
      setScholarships(updatedList);
      
      // Persist client discoveries
      const onlyCustom = updatedList.filter(u => !CURATED_SCHOLARSHIPS.some(c => c.id === u.id));
      localStorage.setItem('schol_finder_custom_scholarships', JSON.stringify(onlyCustom));
    }

    setAlertMsg({
      type: 'success',
      text: `Gemini successfully discovered ${newMatches.length} real scholarships matching your criteria!`
    });
    
    // Auto shift to browse tab to let the user explore
    setCurrentTab('browse');
    // Set focus filter to see new results
    setCategoryFilter('all');
  };

  // Toggle saving / tracking standard scholarships
  const handleSaveToggle = (sch: Scholarship) => {
    const exists = savedScholarships.some(item => item.scholarshipId === sch.id);
    if (exists) {
      // Remove from tracker
      setSavedScholarships(prev => prev.filter(item => item.scholarshipId !== sch.id));
      setAlertMsg({
        type: 'info',
        text: `Removed "${sch.title}" from your tracking list.`
      });
    } else {
      // Save to tracker with initial default tasks
      const defaultTasks: ScholarshipTask[] = [
        { id: `t1-${Date.now()}`, text: "Read eligibility, rules, and rules of trust on official portal", completed: false },
        { id: `t2-${Date.now()}`, text: "Draft core scholarship essay & personal statement", completed: false },
        { id: `t3-${Date.now()}`, text: "Request official recommendation letters", completed: false },
        { id: `t4-${Date.now()}`, text: "Acquire certified academic transcripts", completed: false },
        { id: `t5-${Date.now()}`, text: "Complete application package submit and confirm arrival", completed: false }
      ];

      const newItem: SavedScholarship = {
        scholarshipId: sch.id,
        scholarship: sch,
        status: 'saved',
        notes: '',
        tasks: defaultTasks,
        savedAt: new Date().toISOString()
      };

      setSavedScholarships(prev => [newItem, ...prev]);
      setAlertMsg({
        type: 'success',
        text: `"${sch.title}" added to your tracking list! Check the progress on the Tracker tab.`
      });
    }
  };

  // Update specific application status
  const handleUpdateStatus = (id: string, newStatus: SavedScholarship['status']) => {
    setSavedScholarships(prev => prev.map(item => {
      if (item.scholarshipId === id) {
        return { ...item, status: newStatus };
      }
      return item;
    }));
  };

  // Update custom notes
  const handleUpdateNotes = (id: string, newNotes: string) => {
    setSavedScholarships(prev => prev.map(item => {
      if (item.scholarshipId === id) {
        return { ...item, notes: newNotes };
      }
      return item;
    }));
  };

  // Add custom checklist item
  const handleAddTask = (id: string, text: string) => {
    setSavedScholarships(prev => prev.map(item => {
      if (item.scholarshipId === id) {
        const newTask: ScholarshipTask = {
          id: `task-${Date.now()}`,
          text: text,
          completed: false
        };
        return { ...item, tasks: [...item.tasks, newTask] };
      }
      return item;
    }));
  };

  // Toggle checkbox
  const handleToggleTask = (id: string, taskId: string) => {
    setSavedScholarships(prev => prev.map(item => {
      if (item.scholarshipId === id) {
        const updatedTasks = item.tasks.map(t => {
          if (t.id === taskId) {
            return { ...t, completed: !t.completed };
          }
          return t;
        });
        return { ...item, tasks: updatedTasks };
      }
      return item;
    }));
  };

  // Remove task checkbox
  const handleRemoveTask = (id: string, taskId: string) => {
    setSavedScholarships(prev => prev.map(item => {
      if (item.scholarshipId === id) {
        const updatedTasks = item.tasks.filter(t => t.id !== taskId);
        return { ...item, tasks: updatedTasks };
      }
      return item;
    }));
  };

  // Reset filtering presets
  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    setLevelFilter('all');
    setMinAwardType('all');
    setReligionFilter('all');
    setScopeFilter('all');
  };

  // Process / Filter Scholarship List
  const filteredScholarships = scholarships.filter(sch => {
    // Keyword search match
    const keywords = searchQuery.toLowerCase();
    const matchesKeyword = keywords === '' || 
      sch.title.toLowerCase().includes(keywords) || 
      sch.provider.toLowerCase().includes(keywords) || 
      sch.eligibility.toLowerCase().includes(keywords) || 
      sch.description.toLowerCase().includes(keywords);

    // Category match
    const matchesCategory = categoryFilter === 'all' || sch.category === categoryFilter;

    // Study level match
    const matchesLevel = levelFilter === 'all' || sch.level.includes(levelFilter as any);

    // Minimum award type match
    let matchesAward = true;
    if (minAwardType !== 'all') {
      const descriptor = sch.amount.toLowerCase();
      if (minAwardType === 'full') {
        matchesAward = descriptor.includes('full cost') || descriptor.includes('fully funded') || descriptor.includes('full tuition');
      } else if (minAwardType === 'stipend') {
        matchesAward = descriptor.includes('stipend') || descriptor.includes('allowance') || descriptor.includes('fully funded');
      } else if (minAwardType === 'partial') {
        matchesAward = !descriptor.includes('full cost') && !descriptor.includes('fully funded') && !descriptor.includes('full tuition');
      }
    }

    // Religion match
    let matchesReligion = true;
    if (religionFilter !== 'all') {
      const rel = sch.religionOrDenomination?.toLowerCase() || '';
      if (religionFilter === 'Christian') {
        matchesReligion = rel.includes('christian') || rel.includes('ministry') || rel.includes('evangelical') || rel.includes('protestant');
      } else if (religionFilter === 'Jewish') {
        matchesReligion = rel.includes('jewish') || rel.includes('conservative');
      } else if (religionFilter === 'Interfaith') {
        matchesReligion = rel.includes('interfaith') || rel.includes('multi-religious') || rel.includes('ecumenical');
      }
    }

    // Regional scope match
    const matchesScope = scopeFilter === 'all' || sch.scope === scopeFilter || !sch.scope;

    return matchesKeyword && matchesCategory && matchesLevel && matchesAward && matchesReligion && matchesScope;
  }).sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    } else if (sortBy === 'amount') {
      // Sort roughly by estimated high values
      const valA = a.amount.includes('Full') || a.amount.includes('$30,000') || a.amount.includes('$75,000') || a.amount.includes('$150,000') ? 2 : 1;
      const valB = b.amount.includes('Full') || b.amount.includes('$30,000') || b.amount.includes('$75,000') || b.amount.includes('$150,000') ? 2 : 1;
      return valB - valA;
    } else {
      // Sort by timeline / text comparison
      return a.deadline.localeCompare(b.deadline);
    }
  });

  // Compile urgent deadlines (within 2026/2027)
  const urgentCount = scholarships.filter(s => {
    const isUrgentYear = s.deadline.includes('2026') || s.deadline.includes('October') || s.deadline.includes('November');
    return isUrgentYear;
  }).length;

  return (
    <div id="application-root" className="min-h-screen bg-slate-50/70 text-slate-800 font-sans antialiased">
      {/* Visual Navigation Header Bar */}
      <header id="app-header" className="sticky top-0 z-40 bg-white border-b border-slate-100 backdrop-blur-md bg-white/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div id="brand-title" className="flex items-center space-x-3">
            <div className="flex -space-x-1">
              <div className="w-8.5 h-8.5 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-600/10">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="w-8.5 h-8.5 rounded-xl bg-amber-500 flex items-center justify-center text-white font-bold shadow-md shadow-amber-500/10 rotate-3">
                <Compass className="w-4.5 h-4.5" />
              </div>
            </div>
            <div>
              <h1 className="text-sm font-black font-sans text-slate-900 tracking-tight leading-none uppercase m-0">Enann</h1>
              <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-wider">Academic & Seminary Scholarship Finder</span>
            </div>
          </div>

          {/* Tabbed Selectors */}
          <nav id="header-nav" className="flex space-x-1.5 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setCurrentTab('browse')}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                currentTab === 'browse'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Library className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">Browse Catalog</span>
            </button>

            <button
              onClick={() => setCurrentTab('copilot')}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                currentTab === 'copilot'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>AI Matchmaker</span>
            </button>

            <button
              onClick={() => setCurrentTab('tracker')}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 ${
                currentTab === 'tracker'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>My Tracker</span>
              {savedScholarships.length > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-black ${currentTab === 'tracker' ? 'bg-indigo-700 text-white' : 'bg-slate-200 text-slate-700'}`}>
                  {savedScholarships.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setCurrentTab('support')}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-155 sm:duration-150 ${
                currentTab === 'support'
                  ? 'bg-amber-500 text-slate-950 shadow-xs scale-102 font-extrabold'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Handshake className="w-4 h-4" />
              <span>Sponsor Network</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Primary body container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dynamic Alert Message bar */}
        {alertMsg && (
          <div 
            id="system-alert"
            className={`mb-6 p-4 rounded-2xl text-xs font-medium border flex items-center justify-between ${
              alertMsg.type === 'success' 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-100' 
                : 'bg-indigo-50 text-indigo-800 border-indigo-100'
            }`}
          >
            <div className="flex items-center space-x-2">
              <span className="p-1 rounded-md bg-white/70 font-semibold shadow-2xs">💡 Notice</span>
              <span>{alertMsg.text}</span>
            </div>
            <button 
              onClick={() => setAlertMsg(null)}
              className="text-[10px] uppercase font-bold tracking-wider hover:underline p-1 opacity-60 hover:opacity-100"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Global Dashboard KPIs */}
        <KPICards 
          totalCount={scholarships.length}
          savedCount={savedScholarships.length}
          upcomingCount={urgentCount}
          savedList={savedScholarships}
        />

        {/* Sub-Views */}
        <AnimatePresence mode="wait">
          {currentTab === 'browse' && (
            <motion.div
              key="browse-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {/* Search Criteria Bar */}
              <SearchFilters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                levelFilter={levelFilter}
                setLevelFilter={setLevelFilter}
                minAwardType={minAwardType}
                setMinAwardType={setMinAwardType}
                religionFilter={religionFilter}
                setReligionFilter={setReligionFilter}
                scopeFilter={scopeFilter}
                setScopeFilter={setScopeFilter}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onReset={handleResetFilters}
                resultCount={filteredScholarships.length}
              />

              {/* Grid of Scholarship cards */}
              {filteredScholarships.length > 0 ? (
                <div id="scholarships-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredScholarships.map((sch) => (
                    <ScholarshipCard
                      key={sch.id}
                      scholarship={sch}
                      isSaved={savedScholarships.some(item => item.scholarshipId === sch.id)}
                      onSaveToggle={handleSaveToggle}
                    />
                  ))}
                </div>
              ) : (
                <div id="grid-empty" className="bg-white p-16 rounded-3xl border border-slate-100 text-center shadow-xs">
                  <Library className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-slate-700 font-sans">No matching scholarships found</h3>
                  <p className="text-slate-400 text-sm max-w-sm mx-auto mt-1 leading-relaxed">
                    Try adjusting your criteria or broadening your search fields. Alternatively, try our custom Matchmaker for live results.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="mt-6 bg-slate-900 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors hover:bg-slate-800 shadow-sm"
                  >
                    Reset Browse Filters
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {currentTab === 'copilot' && (
            <motion.div
              key="copilot-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {/* Grounded Search Form */}
              <MatchmakerForm onResultsFound={handleAIMatchesFound} />
            </motion.div>
          )}

          {currentTab === 'tracker' && (
            <motion.div
              key="tracker-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {/* Saved list application tracker */}
              <ApplicationTracker
                savedList={savedScholarships}
                onUpdateStatus={handleUpdateStatus}
                onUpdateNotes={handleUpdateNotes}
                onAddTask={handleAddTask}
                onToggleTask={handleToggleTask}
                onRemoveTask={handleRemoveTask}
                onRemoveFromTracker={(id) => {
                  setSavedScholarships(prev => prev.filter(item => item.scholarshipId !== id));
                  setAlertMsg({ type: 'info', text: "Removed program from progress states." });
                }}
              />
            </motion.div>
          )}

          {currentTab === 'support' && (
            <motion.div
              key="support-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {/* Sponsors/Supporters Hub & Conversation Form */}
              <SponsorsHub />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer credits layout */}
      <footer id="app-footer" className="bg-white border-t border-slate-100 mt-20 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-400">
          <p>© 2026 Enann Academic and Seminary Scholarship Finder. Built with React and Gemini 3.5 Grounding.</p>
          <p className="mt-1">All educational programs matching general academic science, theology, and spiritual studies are sourced from authentic web directories.</p>
        </div>
      </footer>
    </div>
  );
}
