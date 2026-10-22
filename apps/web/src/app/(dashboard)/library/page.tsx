'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle,
  Clock,
  ArrowUpRight,
  BookMarked,
  Layers,
  Calendar,
  X,
  User,
  Barcode,
  RotateCcw,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { formatEthiopianDate, gregorianToEthiopian } from '@edunexus/shared';

interface BookItem {
  id: string;
  isbn: string;
  title: string;
  author: string;
  category: string;
  callNumber: string;
  totalCopies: number;
  availableCopies: number;
  edition: string;
}

interface BorrowingItem {
  id: string;
  bookTitle: string;
  copyAccession: string;
  studentName: string;
  admissionNumber: string;
  borrowedAt: string;
  dueDate: string;
  status: 'ACTIVE' | 'OVERDUE' | 'RETURNED';
  fineAmount: number;
}

const INITIAL_BOOKS: BookItem[] = [
  {
    id: 'b-01',
    isbn: '978-99944-1-201-1',
    title: 'Grade 11 Physics (የ11ኛ ክፍል ፊዚክስ)',
    author: 'Ministry of Education & Hailu Tekle',
    category: 'Natural Science',
    callNumber: '530.1 MOE',
    totalCopies: 45,
    availableCopies: 12,
    edition: '2nd Revised National Edition',
  },
  {
    id: 'b-02',
    isbn: '978-99944-1-202-8',
    title: 'Grade 12 Chemistry: Organic & Electrochemistry',
    author: 'MoE Science Curriculum Taskforce',
    category: 'Natural Science',
    callNumber: '540.2 MOE',
    totalCopies: 50,
    availableCopies: 8,
    edition: '1st Edition',
  },
  {
    id: 'b-03',
    isbn: '978-99944-2-110-4',
    title: 'Fikr Eske Mekabr (ፍቅር እስከ መቃብር)',
    author: 'Haddis Alemayehu (ሀዲስ አለማየሁ)',
    category: 'Amharic Literature',
    callNumber: '892.8 ALE',
    totalCopies: 20,
    availableCopies: 4,
    edition: 'Classic Edition',
  },
  {
    id: 'b-04',
    isbn: '978-99944-1-305-6',
    title: 'Ethiopian History: Modern Era (1855 - Present)',
    author: 'Prof. Bahru Zewde',
    category: 'Social Science',
    callNumber: '963.07 ZEW',
    totalCopies: 30,
    availableCopies: 18,
    edition: '3rd Edition',
  },
  {
    id: 'b-05',
    isbn: '978-99944-1-440-2',
    title: 'Advanced Mathematics for Grade 12 Preparatory',
    author: 'Dr. Getachew Adamu',
    category: 'Mathematics',
    callNumber: '510.8 ADA',
    totalCopies: 60,
    availableCopies: 25,
    edition: 'National Exam Edition',
  },
];

const INITIAL_BORROWINGS: BorrowingItem[] = [
  {
    id: 'bor-01',
    bookTitle: 'Grade 11 Physics (የ11ኛ ክፍል ፊዚክስ)',
    copyAccession: 'MNL-LIB-PHY11-008',
    studentName: 'Abebe Bikila Worku',
    admissionNumber: 'ADM/2017/042',
    borrowedAt: '2026-10-10T09:00:00Z',
    dueDate: '2026-10-24T17:00:00Z',
    status: 'ACTIVE',
    fineAmount: 0,
  },
  {
    id: 'bor-02',
    bookTitle: 'Grade 12 Chemistry: Organic & Electrochemistry',
    copyAccession: 'MNL-LIB-CHM12-014',
    studentName: 'Tigist Assefa Mengistu',
    admissionNumber: 'ADM/2017/088',
    borrowedAt: '2026-10-01T10:30:00Z',
    dueDate: '2026-10-15T17:00:00Z',
    status: 'OVERDUE',
    fineAmount: 35.0,
  },
];

export default function LibraryPage() {
  const { t, locale } = useI18n();
  const isAmharic = locale === 'am';

  const [books, setBooks] = useState<BookItem[]>(INITIAL_BOOKS);
  const [borrowings, setBorrowings] = useState<BorrowingItem[]>(INITIAL_BORROWINGS);
  const [activeTab, setActiveTab] = useState<'catalog' | 'circulation' | 'overdue'>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Issue modal state
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [selectedBookForIssue, setSelectedBookForIssue] = useState<BookItem | null>(null);
  const [issueStudentAdmission, setIssueStudentAdmission] = useState('');
  const [issueDays, setIssueDays] = useState(14);

  // Return modal state
  const [selectedBorrowingForReturn, setSelectedBorrowingForReturn] = useState<BorrowingItem | null>(null);
  const [returnCondition, setReturnCondition] = useState('GOOD');
  const [finePaid, setFinePaid] = useState(true);

  const categories = ['ALL', 'Natural Science', 'Social Science', 'Mathematics', 'Amharic Literature'];

  const filteredBooks = books.filter((b) => {
    const matchesCat = selectedCategory === 'ALL' || b.category === selectedCategory;
    const matchesSearch =
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.callNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.isbn.includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  const overdueList = borrowings.filter((b) => b.status === 'OVERDUE');

  const totalCopiesCount = books.reduce((acc, b) => acc + b.totalCopies, 0);
  const totalAvailableCount = books.reduce((acc, b) => acc + b.availableCopies, 0);
  const totalBorrowedCount = totalCopiesCount - totalAvailableCount;

  const handleIssueBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookForIssue || !issueStudentAdmission) return;

    const newBorrowing: BorrowingItem = {
      id: `bor-${Date.now()}`,
      bookTitle: selectedBookForIssue.title,
      copyAccession: `${selectedBookForIssue.callNumber.replace(/\s+/g, '')}-0${Math.floor(Math.random() * 20) + 1}`,
      studentName: 'Selected Enrolled Student',
      admissionNumber: issueStudentAdmission,
      borrowedAt: new Date().toISOString(),
      dueDate: new Date(Date.now() + issueDays * 86400000).toISOString(),
      status: 'ACTIVE',
      fineAmount: 0,
    };

    setBorrowings([newBorrowing, ...borrowings]);
    setBooks(
      books.map((b) =>
        b.id === selectedBookForIssue.id
          ? { ...b, availableCopies: Math.max(0, b.availableCopies - 1) }
          : b,
      ),
    );

    setIsIssueModalOpen(false);
    setSelectedBookForIssue(null);
    setIssueStudentAdmission('');
  };

  const handleReturnBook = (borrowingId: string) => {
    setBorrowings(
      borrowings.map((bor) =>
        bor.id === borrowingId ? { ...bor, status: 'RETURNED' } : bor,
      ),
    );
    setSelectedBorrowingForReturn(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <BookOpen className="w-7 h-7 text-emerald-600" />
            {isAmharic ? 'የቤተ-መጽሐፍት አስተዳደር' : 'Library Management & Catalog'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isAmharic
              ? 'የመማሪያ መጻሕፍት ካታሎግ፣ የአካውንቲንግ እና የተማሪዎች መዋስ ቁጥጥር ሥርዓት'
              : 'Ethiopian secondary & preparatory curriculum catalog, inventory, and book circulation'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setSelectedBookForIssue(books[0]);
              setIsIssueModalOpen(true);
            }}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            {isAmharic ? 'መጽሐፍ አዋስ' : 'Issue Book'}
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {isAmharic ? 'ጠቅላላ አርእስቶች' : 'Catalog Titles'}
            </p>
            <p className="text-2xl font-bold mt-1 text-foreground">{books.length}</p>
            <span className="text-xs text-emerald-600 font-medium">
              {isAmharic ? 'የሥርዓተ-ትምህርት መጻሕፍት' : '100% Curriculum aligned'}
            </span>
          </div>
          <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl flex items-center justify-center text-emerald-600">
            <BookMarked className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-card border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {isAmharic ? 'ጠቅላላ ቅጂዎች' : 'Physical Copies'}
            </p>
            <p className="text-2xl font-bold mt-1 text-foreground">{totalCopiesCount}</p>
            <span className="text-xs text-muted-foreground">
              {totalAvailableCount} {isAmharic ? 'ዝግጁ' : 'available'}
            </span>
          </div>
          <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/50 rounded-xl flex items-center justify-center text-blue-600">
            <Layers className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-card border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {isAmharic ? 'በተማሪ እጅ ያለ' : 'Actively Borrowed'}
            </p>
            <p className="text-2xl font-bold mt-1 text-amber-600">{totalBorrowedCount}</p>
            <span className="text-xs text-muted-foreground">
              {Math.round((totalBorrowedCount / totalCopiesCount) * 100)}% {isAmharic ? 'ተሰራጭቷል' : 'circulation'}
            </span>
          </div>
          <div className="w-12 h-12 bg-amber-50 dark:bg-amber-950/50 rounded-xl flex items-center justify-center text-amber-600">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-card border rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {isAmharic ? 'ጊዜ ያለፈባቸው' : 'Overdue Returns'}
            </p>
            <p className="text-2xl font-bold mt-1 text-red-600">{overdueList.length}</p>
            <span className="text-xs text-red-500 font-medium">
              {overdueList.reduce((acc, b) => acc + b.fineAmount, 0)} ETB {isAmharic ? 'ቅጣት' : 'in fines'}
            </span>
          </div>
          <div className="w-12 h-12 bg-red-50 dark:bg-red-950/50 rounded-xl flex items-center justify-center text-red-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b flex items-center gap-4">
        <button
          onClick={() => setActiveTab('catalog')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'catalog'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          {isAmharic ? 'የመጻሕፍት ካታሎግ' : 'Book Catalog'} ({filteredBooks.length})
        </button>
        <button
          onClick={() => setActiveTab('circulation')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'circulation'
              ? 'border-emerald-600 text-emerald-600'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          {isAmharic ? 'የውሰት ዝርዝር' : 'Active Borrowings'} ({borrowings.filter(b => b.status !== 'RETURNED').length})
        </button>
        <button
          onClick={() => setActiveTab('overdue')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'overdue'
              ? 'border-red-600 text-red-600'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          {isAmharic ? 'ጊዜ ያለፈባቸው' : 'Overdue Alerts'}
          {overdueList.length > 0 && (
            <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 rounded-full font-bold">
              {overdueList.length}
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: BOOK CATALOG */}
      {activeTab === 'catalog' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
            {/* Search */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAmharic ? 'ርዕስ፣ ደራሲ ወይም ISBN ፈልግ...' : 'Search by title, author, or ISBN...'}
                className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm bg-background focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-white'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {cat === 'ALL' ? (isAmharic ? 'ሁሉም' : 'All') : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Book Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBooks.map((book) => {
              const availabilityPct = Math.round((book.availableCopies / book.totalCopies) * 100);
              const isLow = book.availableCopies <= 5;

              return (
                <div
                  key={book.id}
                  className="bg-card border rounded-xl p-5 shadow-sm hover:border-emerald-500/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        {book.category}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground flex items-center gap-1">
                        <Barcode className="w-3.5 h-3.5" />
                        {book.callNumber}
                      </span>
                    </div>

                    <h3 className="font-bold text-base text-foreground mt-3 line-clamp-2">
                      {book.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">{book.author}</p>
                    <p className="text-xs font-mono text-muted-foreground/80 mt-1">ISBN: {book.isbn}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground font-medium">
                        {isAmharic ? 'የመጽሐፍ ቅጂ ሁኔታ' : 'Copy Availability'}
                      </span>
                      <span
                        className={`font-bold ${
                          isLow ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600'
                        }`}
                      >
                        {book.availableCopies} / {book.totalCopies} {isAmharic ? 'ይገኛል' : 'copies'}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isLow ? 'bg-amber-500' : 'bg-emerald-600'
                        }`}
                        style={{ width: `${availabilityPct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-muted-foreground">{book.edition}</span>
                      <button
                        onClick={() => {
                          setSelectedBookForIssue(book);
                          setIsIssueModalOpen(true);
                        }}
                        disabled={book.availableCopies === 0}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
                          book.availableCopies > 0
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                            : 'bg-muted text-muted-foreground cursor-not-allowed'
                        }`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        {isAmharic ? 'አዋስ' : 'Issue'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: ACTIVE CIRCULATION */}
      {activeTab === 'circulation' && (
        <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/50 border-b text-xs text-muted-foreground uppercase font-semibold">
                <tr>
                  <th className="px-4 py-3">{isAmharic ? 'የመጽሐፍ ርዕስ & ባርኮድ' : 'Book Title & Barcode'}</th>
                  <th className="px-4 py-3">{isAmharic ? 'ተማሪ' : 'Borrower Student'}</th>
                  <th className="px-4 py-3">{isAmharic ? 'የተወሰደበት ቀን' : 'Borrowed Date'}</th>
                  <th className="px-4 py-3">{isAmharic ? 'የመመለሻ ቀን' : 'Due Date'}</th>
                  <th className="px-4 py-3">{isAmharic ? 'ሁኔታ' : 'Status'}</th>
                  <th className="px-4 py-3 text-right">{isAmharic ? 'ተግባር' : 'Action'}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {borrowings.map((bor) => {
                  const ethDue = formatEthiopianDate(gregorianToEthiopian(new Date(bor.dueDate)));

                  return (
                    <tr key={bor.id} className="hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-foreground">{bor.bookTitle}</p>
                        <span className="text-xs font-mono text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                          {bor.copyAccession}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-foreground">{bor.studentName}</p>
                            <span className="text-xs text-muted-foreground">{bor.admissionNumber}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted-foreground">
                        {new Date(bor.borrowedAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-medium text-foreground text-xs">{ethDue}</span>
                        <p className="text-[11px] text-muted-foreground">
                          {new Date(bor.dueDate).toLocaleDateString()} G.C.
                        </p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`px-2.5 py-1 text-xs rounded-full font-semibold ${
                            bor.status === 'ACTIVE'
                              ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                              : bor.status === 'OVERDUE'
                              ? 'bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300'
                              : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                          }`}
                        >
                          {bor.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {bor.status !== 'RETURNED' ? (
                          <button
                            onClick={() => setSelectedBorrowingForReturn(bor)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            {isAmharic ? 'መልስ' : 'Check In'}
                          </button>
                        ) : (
                          <span className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            {isAmharic ? 'ተመልሷል' : 'Returned'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: OVERDUE ALERTS */}
      {activeTab === 'overdue' && (
        <div className="space-y-4">
          <div className="p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-red-900 dark:text-red-200 text-sm">
                  {isAmharic ? 'ጊዜ ያለፈባቸው የመጻሕፍት ውሰቶች ማስጠንቀቂያ' : 'Overdue Circulation Enforcement'}
                </h4>
                <p className="text-xs text-red-700 dark:text-red-300 mt-0.5">
                  {isAmharic
                    ? 'የተማሪዎችን የውጤት ካርድ ወይም የመልቀቂያ ሰርተፊኬት ከመስጠት አስቀድሞ መጻሕፍቱ መመለሳቸውን ያረጋግጡ።'
                    : 'Clearance hold is automatically applied on student report cards until all library books are returned.'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {overdueList.map((item) => (
              <div
                key={item.id}
                className="bg-card border border-red-200 dark:border-red-900/50 rounded-xl p-4 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-foreground text-sm">{item.bookTitle}</h4>
                      <p className="text-xs font-mono text-muted-foreground mt-0.5">
                        Tag: {item.copyAccession}
                      </p>
                    </div>
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-300">
                      OVERDUE
                    </span>
                  </div>

                  <div className="mt-3 bg-muted/40 rounded-lg p-2.5 space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{isAmharic ? 'ተማሪ' : 'Student'}:</span>
                      <span className="font-semibold text-foreground">{item.studentName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{isAmharic ? 'የመታወቂያ ቁጥር' : 'Admission'}:</span>
                      <span className="font-mono text-foreground">{item.admissionNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">{isAmharic ? 'የመመለሻ ቀን የነበረው' : 'Due Date'}:</span>
                      <span className="font-medium text-red-600">
                        {formatEthiopianDate(gregorianToEthiopian(new Date(item.dueDate)))}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-muted-foreground">{isAmharic ? 'የቅጣት ክፍያ' : 'Accrued Fine'}: </span>
                    <span className="font-bold text-red-600">{item.fineAmount.toFixed(2)} ETB</span>
                  </div>
                  <button
                    onClick={() => setSelectedBorrowingForReturn(item)}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-medium transition-colors"
                  >
                    {isAmharic ? 'አስመልስ' : 'Check In & Settle'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ISSUE BOOK MODAL */}
      {isIssueModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-card border rounded-2xl w-full max-w-md p-6 shadow-xl relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setIsIssueModalOpen(false)}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              {isAmharic ? 'መጽሐፍ ለተማሪ ማዋስ' : 'Issue Book to Student'}
            </h3>

            <form onSubmit={handleIssueBook} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የመጽሐፍ ርዕስ' : 'Selected Book'}
                </label>
                <select
                  value={selectedBookForIssue?.id ?? ''}
                  onChange={(e) =>
                    setSelectedBookForIssue(books.find((b) => b.id === e.target.value) ?? null)
                  }
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {books.map((b) => (
                    <option key={b.id} value={b.id} disabled={b.availableCopies === 0}>
                      {b.title} ({b.availableCopies} available)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የተማሪ መታወቂያ / Admission Number' : 'Student Admission Number'}
                </label>
                <input
                  type="text"
                  required
                  value={issueStudentAdmission}
                  onChange={(e) => setIssueStudentAdmission(e.target.value)}
                  placeholder="ADM/2017/042"
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የውሰት የቆይታ ጊዜ (ቀናት)' : 'Loan Duration (Days)'}
                </label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {[7, 14, 30].map((d) => (
                    <button
                      type="button"
                      key={d}
                      onClick={() => setIssueDays(d)}
                      className={`py-2 text-xs font-medium rounded-lg border transition-colors ${
                        issueDays === d
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'border-border text-foreground hover:bg-muted'
                      }`}
                    >
                      {d} {isAmharic ? 'ቀናት' : 'Days'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsIssueModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium border rounded-lg hover:bg-muted"
                >
                  {isAmharic ? 'ሰርዝ' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors"
                >
                  {isAmharic ? 'አረጋግጥና አዋስ' : 'Confirm & Issue'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CHECK-IN / RETURN MODAL */}
      {selectedBorrowingForReturn && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-card border rounded-2xl w-full max-w-md p-6 shadow-xl relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setSelectedBorrowingForReturn(null)}
              className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-emerald-600" />
              {isAmharic ? 'መጽሐፍ መልሶ መቀበያ' : 'Check In Returned Book'}
            </h3>

            <div className="mt-4 bg-muted/40 p-3 rounded-xl text-xs space-y-1.5">
              <p className="font-bold text-foreground text-sm">{selectedBorrowingForReturn.bookTitle}</p>
              <p className="text-muted-foreground">Barcode: {selectedBorrowingForReturn.copyAccession}</p>
              <p className="text-muted-foreground">Borrower: {selectedBorrowingForReturn.studentName}</p>
              {selectedBorrowingForReturn.fineAmount > 0 && (
                <p className="font-bold text-red-600 pt-1">
                  Overdue fine: {selectedBorrowingForReturn.fineAmount.toFixed(2)} ETB
                </p>
              )}
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የመጽሐፉ ወቅታዊ ሁኔታ' : 'Physical Condition'}
                </label>
                <select
                  value={returnCondition}
                  onChange={(e) => setReturnCondition(e.target.value)}
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="GOOD">Good / Normal Wear (ጥሩ)</option>
                  <option value="NEW">Like New (አዲስ የሚመስል)</option>
                  <option value="FAIR">Fair (ያረጀ)</option>
                  <option value="DAMAGED">Damaged / Needs Repair (የተቀደደ / የተጎዳ)</option>
                </select>
              </div>

              {selectedBorrowingForReturn.fineAmount > 0 && (
                <label className="flex items-center gap-2 text-xs font-medium text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={finePaid}
                    onChange={(e) => setFinePaid(e.target.checked)}
                    className="rounded border-border text-emerald-600 focus:ring-emerald-500"
                  />
                  {isAmharic ? 'የቅጣት ክፍያው በደረሰኝ ተከፍሏል' : 'Fine collected and settled via cash receipt'}
                </label>
              )}

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBorrowingForReturn(null)}
                  className="px-4 py-2 text-sm font-medium border rounded-lg hover:bg-muted"
                >
                  {isAmharic ? 'ሰርዝ' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={() => handleReturnBook(selectedBorrowingForReturn.id)}
                  className="px-4 py-2 text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors"
                >
                  {isAmharic ? 'ተቀበል' : 'Complete Return'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
