'use client';

import React, { useState } from 'react';
import {
  Megaphone,
  Plus,
  AlertCircle,
  Calendar,
  Users,
  Search,
  Filter,
  Clock,
  Pin,
  CheckCircle2,
  X,
  Send,
  Eye,
  Shield,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { formatEthiopianDate, gregorianToEthiopian } from '@edunexus/shared';

interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  priority: 'NORMAL' | 'HIGH' | 'URGENT';
  audience: 'ALL' | 'TEACHERS' | 'STUDENTS' | 'PARENTS' | 'STAFF';
  author: string;
  authorRole: string;
  publishedAt: string;
  expiresAt?: string;
  isPinned?: boolean;
}

const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-01',
    title: 'Semester 1 Mid-Year Examination Schedule & Preparation (2017 E.C.)',
    content:
      'The Academic Coordination Office has released the official mid-year examination timetable. Exams will run from Hidar 18 to Hidar 25 across all Grade 9–12 sections. Homeroom teachers must ensure all continuous assessment records are validated.',
    priority: 'URGENT',
    audience: 'ALL',
    author: 'Ato Solomon Kebede',
    authorRole: 'Academic Coordinator',
    publishedAt: '2026-10-22T08:00:00Z',
    isPinned: true,
  },
  {
    id: 'ann-02',
    title: 'Grade 12 National University Entrance Exam Registration Deadline',
    content:
      'All Grade 12 Natural Science and Social Science candidates must verify their National Student Identifiers (MoE IDs) and confirm their digital photograph records with the registrar before Tikimt 30.',
    priority: 'HIGH',
    audience: 'STUDENTS',
    author: 'W/ro Selamawit Hailu',
    authorRole: 'Vice Principal',
    publishedAt: '2026-10-20T10:30:00Z',
    isPinned: true,
  },
  {
    id: 'ann-03',
    title: 'Parent-Teacher Consultative Assembly (PTA) — Semester 1 Review',
    content:
      'We invite all parents and legal guardians of secondary students to our first semester consultative meeting at the school grand auditorium on Sunday at 9:00 AM (3:00 local time). Key discussions will cover student academic progress, attendance monitoring, and the digital portal rollout.',
    priority: 'NORMAL',
    audience: 'PARENTS',
    author: 'Dr. Zewdu Assefa',
    authorRole: 'Principal',
    publishedAt: '2026-10-18T14:15:00Z',
  },
  {
    id: 'ann-04',
    title: 'Faculty In-Service Pedagogical Workshop on STEM Continuous Assessment',
    content:
      'A mandatory training seminar on rubrics for laboratory continuous assessments will be conducted in the Physics Demonstration Hall this Friday during the afternoon session.',
    priority: 'NORMAL',
    audience: 'TEACHERS',
    author: 'Ato Solomon Kebede',
    authorRole: 'Academic Coordinator',
    publishedAt: '2026-10-16T11:00:00Z',
  },
];

export default function AnnouncementsPage() {
  const { t, locale } = useI18n();
  const isAmharic = locale === 'am';

  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(INITIAL_ANNOUNCEMENTS);
  const [selectedAudience, setSelectedAudience] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Create Announcement Modal
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newPriority, setNewPriority] = useState<'NORMAL' | 'HIGH' | 'URGENT'>('NORMAL');
  const [newAudience, setNewAudience] = useState<'ALL' | 'TEACHERS' | 'STUDENTS' | 'PARENTS' | 'STAFF'>('ALL');

  const audiences = ['ALL', 'TEACHERS', 'STUDENTS', 'PARENTS', 'STAFF'];

  const filteredAnnouncements = announcements.filter((a) => {
    const matchesAudience = selectedAudience === 'ALL' || a.audience === selectedAudience || a.audience === 'ALL';
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesAudience && matchesSearch;
  });

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    const newItem: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      title: newTitle,
      content: newContent,
      priority: newPriority,
      audience: newAudience,
      author: 'School Administration',
      authorRole: 'Administrator',
      publishedAt: new Date().toISOString(),
      isPinned: newPriority === 'URGENT',
    };

    setAnnouncements([newItem, ...announcements]);
    setIsCreateModalOpen(false);
    setNewTitle('');
    setNewContent('');
    setNewPriority('NORMAL');
    setNewAudience('ALL');
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Megaphone className="w-7 h-7 text-indigo-600" />
            {isAmharic ? 'የትምህርት ቤት ማስታወቂያዎች' : 'Institutional Announcements'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isAmharic
              ? 'የትምህርት ቤት አቀፍ እና የታለሙ መልዕክቶች፣ የፈተና ጥሪዎች እና የአስቸኳይ ጊዜ ማስታወሻዎች'
              : 'School-wide and targeted notifications, urgent alerts, and institutional broadcasts'}
          </p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          {isAmharic ? 'አዲስ ማስታወቂያ ለጥፍ' : 'Publish Announcement'}
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between items-center bg-card border rounded-xl p-3 shadow-sm">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAmharic ? 'ማስታወቂያዎችን ፈልግ...' : 'Search announcements...'}
            className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          {audiences.map((aud) => (
            <button
              key={aud}
              onClick={() => setSelectedAudience(aud)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedAudience === aud
                  ? 'bg-indigo-600 text-white'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {aud === 'ALL'
                ? isAmharic
                  ? 'ሁሉም'
                  : 'All Audiences'
                : aud === 'TEACHERS'
                ? isAmharic
                  ? 'ለመምህራን'
                  : 'Teachers'
                : aud === 'STUDENTS'
                ? isAmharic
                  ? 'ለተማሪዎች'
                  : 'Students'
                : aud === 'PARENTS'
                ? isAmharic
                  ? 'ለወላጆች'
                  : 'Parents'
                : isAmharic
                ? 'ለሰራተኞች'
                : 'Staff'}
            </button>
          ))}
        </div>
      </div>

      {/* Announcement Feed */}
      <div className="space-y-4">
        {filteredAnnouncements.map((item) => {
          const ethDate = formatEthiopianDate(gregorianToEthiopian(new Date(item.publishedAt)));
          const isUrgent = item.priority === 'URGENT';
          const isHigh = item.priority === 'HIGH';

          return (
            <div
              key={item.id}
              className={`bg-card border rounded-2xl p-5 shadow-sm transition-all hover:shadow-md ${
                isUrgent
                  ? 'border-l-4 border-l-red-600 dark:border-l-red-500'
                  : isHigh
                  ? 'border-l-4 border-l-amber-500'
                  : 'border-l-4 border-l-indigo-500'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {item.isPinned && (
                      <span className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded">
                        <Pin className="w-3 h-3 fill-amber-600" />
                        {isAmharic ? 'የተሰካ' : 'Pinned'}
                      </span>
                    )}
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        isUrgent
                          ? 'bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-300'
                          : isHigh
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-300'
                      }`}
                    >
                      {item.priority}
                    </span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-muted text-foreground">
                      Audience: {item.audience}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground pt-1">{item.title}</h3>
                </div>

                <div className="text-right flex-shrink-0 text-xs text-muted-foreground">
                  <p className="font-semibold text-foreground">{ethDate}</p>
                  <p className="text-[11px]">{new Date(item.publishedAt).toLocaleDateString()} G.C.</p>
                </div>
              </div>

              <p className="mt-3 text-sm text-foreground/90 leading-relaxed whitespace-pre-line">
                {item.content}
              </p>

              <div className="mt-4 pt-3 border-t flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center font-bold text-[10px] text-indigo-700 dark:text-indigo-300">
                    {item.author.charAt(0)}
                  </div>
                  <span>
                    {isAmharic ? 'አቅራቢ' : 'Issued by'}: <strong className="text-foreground">{item.author}</strong> ({item.authorRole})
                  </span>
                </div>
                <span className="flex items-center gap-1 text-emerald-600 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {isAmharic ? 'ይፋዊ መግለጫ' : 'Official Notice'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* CREATE ANNOUNCEMENT MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-card border rounded-2xl w-full max-w-lg p-6 shadow-xl relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-indigo-600" />
              {isAmharic ? 'አዲስ ይፋዊ ማስታወቂያ ማውጣት' : 'Publish New Announcement'}
            </h3>

            <form onSubmit={handleCreateAnnouncement} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የማስታወቂያው ርዕስ' : 'Announcement Headline'}
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. End of Semester Clearance Schedule 2017 E.C."
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    {isAmharic ? 'ቅድሚያ ሁኔታ' : 'Priority Level'}
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e: any) => setNewPriority(e.target.value)}
                    className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="NORMAL">Normal (መደበኛ)</option>
                    <option value="HIGH">High (ከፍተኛ)</option>
                    <option value="URGENT">Urgent (አስቸኳይ)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    {isAmharic ? 'የታለመላቸው ተደራሾች' : 'Target Audience'}
                  </label>
                  <select
                    value={newAudience}
                    onChange={(e: any) => setNewAudience(e.target.value)}
                    className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="ALL">All School Community (ሁሉም)</option>
                    <option value="TEACHERS">Teachers Only (ለመምህራን)</option>
                    <option value="STUDENTS">Students Only (ለተማሪዎች)</option>
                    <option value="PARENTS">Parents Only (ለወላጆች)</option>
                    <option value="STAFF">Administrative Staff (ለሰራተኞች)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'ዝርዝር ይዘት' : 'Detailed Announcement Body'}
                </label>
                <textarea
                  required
                  rows={5}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Write message in English or Amharic (በእንግሊዝኛ ወይም በአማርኛ ይፃፉ)..."
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium border rounded-lg hover:bg-muted"
                >
                  {isAmharic ? 'ሰርዝ' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  {isAmharic ? 'አሁን አሰራጭ' : 'Broadcast Now'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
