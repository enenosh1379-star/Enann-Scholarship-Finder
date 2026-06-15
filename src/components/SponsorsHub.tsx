import React, { useState, useEffect } from 'react';
import { Handshake, Building2, Send, CheckCircle2, ShieldCheck, HelpCircle, Award, Hourglass, ArrowUpRight, MessageSquareCode } from 'lucide-react';
import { SponsorshipInquiry } from '../types';

export function SponsorsHub() {
  const [inquiries, setInquiries] = useState<SponsorshipInquiry[]>(() => {
    const saved = localStorage.getItem('enan_sponsorship_inquiries');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [form, setForm] = useState({
    orgName: '',
    contactName: '',
    email: '',
    supportType: 'financial' as SponsorshipInquiry['supportType'],
    message: ''
  });

  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    localStorage.setItem('enan_sponsorship_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.orgName || !form.contactName || !form.email || !form.message) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const newInquiry: SponsorshipInquiry = {
        id: `inq-${Date.now()}`,
        orgName: form.orgName,
        contactName: form.contactName,
        email: form.email,
        supportType: form.supportType,
        message: form.message,
        submittedAt: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'pending'
      };

      setInquiries(prev => [newInquiry, ...prev]);
      setSubmittedId(newInquiry.id);
      setIsSubmitting(false);
      setForm({
        orgName: '',
        contactName: '',
        email: '',
        supportType: 'financial',
        message: ''
      });
    }, 800);
  };

  const getTierLabel = (type: SponsorshipInquiry['supportType']) => {
    switch (type) {
      case 'financial': return 'Direct Scholarship Fund';
      case 'matching_grant': return 'Matching Grant Programme';
      case 'mentorship': return 'Academic Mentorship';
      case 'book_allowance': return 'Theology Book Bursary';
      default: return 'Custom Support Request';
    }
  };

  return (
    <div id="sponsorship-portal" className="space-y-8">
      {/* Upper Hero Area */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl -z-10" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2.5 mb-3.5">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Handshake className="w-5 h-5" />
              </div>
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider">Institutional Co-Sponsorship & Support</span>
            </div>
            <h2 className="text-2xl font-black font-sans tracking-tight text-white m-0">
              Join the Enann Supporter Network
            </h2>
            <p className="text-slate-300 text-sm mt-3 leading-relaxed">
              We empower divinity students, language translators, and academic scholars across the globe. By sponsoring a custom scholarship package, you provide real-world, life-altering funding for talented individuals pursuing seminary and traditional study.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 p-5 rounded-2xl shrink-0 md:max-w-xs">
            <div className="flex items-center space-x-2 mb-2 text-amber-400">
              <Award className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Current Impact</span>
            </div>
            <p className="text-[28px] font-black tracking-tight text-white leading-none">12 Partners</p>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Sponsoring theological seminary fees and traditional science grants globally.</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Supporters Showcase & Interactive Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (7/12) - Current Supporters & Information */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Institutional Supporters Showcase */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Building2 className="w-4.5 h-4.5 text-indigo-600" />
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Featured Institutional Supporters</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Partner 1 */}
              <div className="bg-white border border-slate-100 p-5 rounded-2xl relative overflow-hidden group hover:shadow-xs transition-shadow">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-xl group-hover:bg-indigo-500/10 transition-colors" />
                <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full uppercase">
                  ⭐ Platinum Patron
                </span>
                <h4 className="font-bold text-slate-800 text-sm mt-3 mb-1">The Geneva Theological trust</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Sponsors full stipends and tuition coverage for doctoral candidates specialising in Near Eastern languages and patristics.
                </p>
                <div className="flex items-center text-[10px] text-slate-400 font-bold justify-between">
                  <span>Geneva, Switzerland</span>
                  <span className="text-indigo-600 flex items-center">Active Patron <ArrowUpRight className="w-3 h-3 ml-0.5" /></span>
                </div>
              </div>

              {/* Partner 2 */}
              <div className="bg-white border border-slate-100 p-5 rounded-2xl relative overflow-hidden group hover:shadow-xs transition-shadow">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-colors" />
                <span className="text-[9px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full uppercase">
                  ⭐ Gold Academic Partner
                </span>
                <h4 className="font-bold text-slate-800 text-sm mt-3 mb-1">Enann Academic Foundation</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Funding partial scholarships and travel grants for both localized seminary graduates and traditional undergraduate research programs.
                </p>
                <div className="flex items-center text-[10px] text-slate-400 font-bold justify-between">
                  <span>Global Initiative</span>
                  <span className="text-amber-600 flex items-center">Active Foundation <ArrowUpRight className="w-3 h-3 ml-0.5" /></span>
                </div>
              </div>

              {/* Partner 3 */}
              <div className="bg-white border border-slate-100 p-5 rounded-2xl relative overflow-hidden group hover:shadow-xs transition-shadow">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-xl group-hover:bg-emerald-500/10 transition-colors" />
                <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full uppercase">
                  ⭐ Divinity Heritage Supporter
                </span>
                <h4 className="font-bold text-slate-800 text-sm mt-3 mb-1">The Augustine Divinity Alliance</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Providing book allowances, text translation software licenses, and research workspace stipends to master level divinity students.
                </p>
                <div className="flex items-center text-[10px] text-slate-400 font-bold justify-between">
                  <span>London, UK</span>
                  <span className="text-emerald-600 flex items-center">Active Alliance <ArrowUpRight className="w-3 h-3 ml-0.5" /></span>
                </div>
              </div>

              {/* Partner 4 */}
              <div className="bg-white border border-slate-100 p-5 rounded-2xl relative overflow-hidden group hover:shadow-xs transition-shadow">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-xl group-hover:bg-cyan-500/10 transition-colors" />
                <span className="text-[9px] font-bold text-cyan-700 bg-cyan-50 border border-cyan-100 px-2 py-0.5 rounded-full uppercase">
                  ⭐ Local Grace Grantor
                </span>
                <h4 className="font-bold text-slate-800 text-sm mt-3 mb-1">Pacific Northwest Theological Trust</h4>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Supports regional interfaith scholars who desire local pastor certification and congregational ministerial preparation.
                </p>
                <div className="flex items-center text-[10px] text-slate-400 font-bold justify-between">
                  <span>Oregon, USA</span>
                  <span className="text-cyan-600 flex items-center">Active Trust <ArrowUpRight className="w-3 h-3 ml-0.5" /></span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Sponsorship Tiers Outline */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-wider mb-4 flex items-center space-x-1.5Packed">
              <ShieldCheck className="w-4.5 h-4.5 text-emerald-500" />
              <span>Available Sponsorship Tiers & Means of Support</span>
            </h3>

            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-xs leading-relaxed">
                <div className="w-6 h-6 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-600 shrink-0 mt-0.5">1</div>
                <div>
                  <h4 className="font-bold text-slate-800">Establish a Named Scholarship Program</h4>
                  <p className="text-slate-500">Provide direct educational funding. You determine the candidate qualifications (e.g., GPA constraints, regional local bounds, specific spiritual or academic affiliations).</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs leading-relaxed">
                <div className="w-6 h-6 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center font-bold text-amber-700 shrink-0 mt-0.5">2</div>
                <div>
                  <h4 className="font-bold text-slate-800">Divinity/Seminary Matching Trust</h4>
                  <p className="text-slate-500">Match student application fees or fund initial academic research books, assisting seminary scholars with low resources.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs leading-relaxed">
                <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center font-bold text-emerald-700 shrink-0 mt-0.5">3</div>
                <div>
                  <h4 className="font-bold text-slate-800">Direct Mentorship & Mentorship Internships</h4>
                  <p className="text-slate-500">Provide personal, specialized academic support. Open professional research pathways and publish scholarly articles with promising fellows.</p>
                </div>
              </div>
            </div>
          </div>

          {/* User Submitted Inquiries Thread (The Conversation Initiator) */}
          {inquiries.length > 0 && (
            <div id="conversations-thread" className="bg-slate-55 relative border border-slate-200 bg-slate-50/50 p-6 rounded-3xl">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-rose-100/10">
                <h4 className="text-xs font-black text-slate-600 uppercase tracking-wider flex items-center space-x-2">
                  <MessageSquareCode className="w-4.5 h-4.5 text-indigo-500 animate-pulse" />
                  <span>My Supporter Conversation Threads ({inquiries.length})</span>
                </h4>
                <button 
                  onClick={() => {
                    setInquiries([]);
                    localStorage.removeItem('enan_sponsorship_inquiries');
                  }}
                  className="text-[10px] text-rose-500 uppercase font-black hover:underline"
                >
                  Clear Threads
                </button>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="bg-white p-4.5 rounded-2xl border border-slate-100 shadow-2xs space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-extrabold text-slate-800 block leading-tight">{inq.orgName}</span>
                        <span className="text-[10px] text-slate-400">Initiated by {inq.contactName} ({inq.email})</span>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700/80 px-2 py-0.5 rounded-full border border-indigo-100">
                          {getTierLabel(inq.supportType)}
                        </span>
                        <span className="text-[9px] text-slate-400 mt-1">{inq.submittedAt}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 italic">
                      "{inq.message}"
                    </div>

                    {/* Chat simulator response */}
                    <div className="border-t border-dashed border-slate-100 pt-3 flex items-start space-x-2.5">
                      <div className="w-6 h-6 rounded-full bg-slate-850 flex items-center justify-center text-[9px] font-bold text-white bg-indigo-800 shrink-0">
                        EA
                      </div>
                      <div className="flex-1 bg-indigo-50/20 border border-indigo-100/35 p-2.5 rounded-xl text-xs text-slate-700">
                        <p className="font-extrabold text-indigo-800 text-[10px] mb-0.5">Enann Ambassador Bot</p>
                        <p className="leading-relaxed">
                          Your proposal has been securely saved locally and dispatched to the Enann academic alignment directors. Our team will verify your email at <strong>{inq.email}</strong> and respond within 2 business days. Thank you for supporting the upcoming generation of scholars!
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column (5/12) - Interaction Form */}
        <div className="lg:col-span-5">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-xs sticky top-24">
            
            <div className="pb-4 mb-4 border-b border-slate-100">
              <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider block mb-1">Support Registration</span>
              <h3 className="text-lg font-black font-sans text-slate-800 m-0">Initiate Conversation</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Use this interactive system to pitch a custom scholarship, request credentials, or initiate support agreements.
              </p>
            </div>

            {submittedId && (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-2xl p-4.5 mb-5 space-y-3">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="font-extrabold font-sans">Conversation Thread Initiated!</span>
                </div>
                <p className="leading-relaxed">
                  Thank you! Your institutional inquiry has been recorded. Check the custom live message log on the left to see the status.
                </p>
                <button 
                  onClick={() => setSubmittedId(null)}
                  className="font-bold text-emerald-700 hover:underline block text-xs"
                >
                  Initiate another thread
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Org Name */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Institution / Organization Name</label>
                <input
                  type="text"
                  required
                  value={form.orgName}
                  onChange={(e) => setForm({ ...form, orgName: e.target.value })}
                  placeholder="e.g. Geneva Divinity Trust"
                  className="px-3.5 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-xs text-slate-850 placeholder-slate-400"
                />
              </div>

              {/* Conductor Contact Name */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Contact Conductor Name</label>
                <input
                  type="text"
                  required
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  placeholder="e.g. Prof. Jean Calvin"
                  className="px-3.5 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-xs text-slate-855 placeholder-slate-400"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Official Supporter Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="e.g. contact@geneva-trust.org"
                  className="px-3.5 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-xs text-slate-850 placeholder-slate-400"
                />
              </div>

              {/* Support Type selection */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Primary Support Interest</label>
                <select
                  value={form.supportType}
                  onChange={(e) => setForm({ ...form, supportType: e.target.value as any })}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 outline-hidden transition-all text-slate-700 bg-white"
                >
                  <option value="financial">Establish Named Scholarship / Direct Funding</option>
                  <option value="matching_grant">Matching Grant Endowment</option>
                  <option value="mentorship">Academic Mentorship Program</option>
                  <option value="book_allowance">Theology / Divinity Books Allowance</option>
                  <option value="other">General Educational Cooperation Proposal</option>
                </select>
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Inquiry Details & Pitch Statement</label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Outline your planned contribution, target demographic group, or inquiry questions to initiate support means..."
                  className="w-full h-32 text-xs p-3.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-100 outline-hidden focus:border-indigo-600 text-slate-700 placeholder-slate-400 leading-relaxed"
                />
              </div>

              {/* Submit btn */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-indigo-600 hover:bg-slate-900 disabled:bg-slate-300 text-white font-bold text-xs py-3 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-xs"
              >
                {isSubmitting ? (
                  <span>Recording Pitch...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Supporter Pitch Inquiry</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center space-x-2 text-[10px] text-slate-400 font-medium">
              <HelpCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>Initiating creates an instant secure message thread stored in localStorage.</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
