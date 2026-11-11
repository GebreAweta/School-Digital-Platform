"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  Filter,
  Plus,
  Barcode,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ChevronRight,
  Sparkles,
  Download,
  Calendar,
  Layers,
  ArrowRight,
  ShieldCheck,
  Check,
  X,
  FileText,
  RotateCcw,
  Tag,
  Users
} from "lucide-react";

interface BookItem {
  id: string;
  isbn: string;
  titleEn: string;
  titleAm: string;
  author: string;
  category: "PHYSICS" | "CHEMISTRY" | "BIOLOGY" | "MATHEMATICS" | "LITERATURE" | "HISTORY" | "CIVICS";
  categoryLabel: string;
  gradeLevel: string;
  totalCopies: number;
  availableCopies: number;
  shelfLocation: string;
  publisher: string;
  editionYear: string;
}

interface CirculationRecord {
  id: string;
  bookTitle: string;
  bookIsbn: string;
  studentNameEn: string;
  studentNameAm: string;
  studentRollNo: string;
  section: string;
  checkoutDateEc: string;
  dueDateEc: string;
  dueDateGc: string;
  status: "ACTIVE_LOAN" | "OVERDUE" | "RETURNED";
  overdueDays: number;
  fineEtb: number;
}

const mockBooks: BookItem[] = [
  {
    id: "BK-001",
    isbn: "978-99944-1-201-4",
    titleEn: "Ethiopian Secondary Physics Grade 11 Student Textbook",
    titleAm: "የ11ኛ ክፍል የፊዚክስ የተማሪ መማሪያ መጽሐፍ",
    author: "Ministry of Education Curriculum Development Center",
    category: "PHYSICS",
    categoryLabel: "Physics (ፊዚክስ)",
    gradeLevel: "Grade 11",
    totalCopies: 80,
    availableCopies: 24,
    shelfLocation: "Aisle 3, Shelf B2",
    publisher: "Kuraz Publishing / MoE",
    editionYear: "2016 E.C."
  },
  {
    id: "BK-002",
    isbn: "978-99944-1-202-1",
    titleEn: "Principles of Chemical Equilibrium & Organic Synthesis",
    titleAm: "የኬሚካል ሚዛን እና ኦርጋኒክ ኬሚስትሪ መርሆዎች",
    author: "Dr. Birhanu Kebede & W/ro Martha Getachew",
    category: "CHEMISTRY",
    categoryLabel: "Chemistry (ኬሚስትሪ)",
    gradeLevel: "Grade 11 & 12",
    totalCopies: 65,
    availableCopies: 18,
    shelfLocation: "Aisle 3, Shelf C1",
    publisher: "Addis Ababa University Press",
    editionYear: "2015 E.C."
  },
  {
    id: "BK-003",
    isbn: "978-99944-1-203-8",
    titleEn: "Advanced Differential Calculus & Analytic Geometry",
    titleAm: "የላቀ ዲፈረንሻል ካልኩለስ እና ጂኦሜትሪ",
    author: "Prof. Taye Wolde-Rufael",
    category: "MATHEMATICS",
    categoryLabel: "Mathematics (ሒሳብ)",
    gradeLevel: "Grade 11 & 12",
    totalCopies: 90,
    availableCopies: 32,
    shelfLocation: "Aisle 2, Shelf A4",
    publisher: "Aster Nega Publishing",
    editionYear: "2016 E.C."
  },
  {
    id: "BK-004",
    isbn: "978-99944-1-204-5",
    titleEn: "Fikr Eske Mekabr (Love Unto Crypt)",
    titleAm: "ፍቅር እስከ መቃብር",
    author: "Haddis Alemayehu (ሀዲስ ዓለማየሁ)",
    category: "LITERATURE",
    categoryLabel: "Amharic Classical Literature",
    gradeLevel: "Secondary / General",
    totalCopies: 45,
    availableCopies: 12,
    shelfLocation: "Aisle 1, Shelf D3",
    publisher: "Berhanena Selam",
    editionYear: "2014 E.C."
  },
  {
    id: "BK-005",
    isbn: "978-99944-1-205-2",
    titleEn: "Cellular Biology & Genetics: Preparatory Laboratory Guide",
    titleAm: "የሕዋስ ባዮሎጂ እና ጄኔቲክስ የላብራቶሪ መመሪያ",
    author: "Dr. Yohannes Tsegaye",
    category: "BIOLOGY",
    categoryLabel: "Biology (ባዮሎጂ)",
    gradeLevel: "Grade 11",
    totalCopies: 60,
    availableCopies: 40,
    shelfLocation: "Aisle 4, Shelf A1",
    publisher: "Addis Model Academic Press",
    editionYear: "2017 E.C."
  }
];

const mockCirculation: CirculationRecord[] = [
  {
    id: "CIRC-2017-0481",
    bookTitle: "Ethiopian Secondary Physics Grade 11 Student Textbook",
    bookIsbn: "978-99944-1-201-4",
    studentNameEn: "Natnael Hailemariam",
    studentNameAm: "ናትናኤል ኃይለማሪያም",
    studentRollNo: "11B-042",
    section: "Section 11-B",
    checkoutDateEc: "Tikimt 15, 2017 E.C.",
    dueDateEc: "Hidar 15, 2017 E.C.",
    dueDateGc: "Nov 24, 2024",
    status: "ACTIVE_LOAN",
    overdueDays: 0,
    fineEtb: 0
  },
  {
    id: "CIRC-2017-0482",
    bookTitle: "Advanced Differential Calculus & Analytic Geometry",
    bookIsbn: "978-99944-1-203-8",
    studentNameEn: "Bethlehem Alemayehu",
    studentNameAm: "ቤተልሔም ዓለማየሁ",
    studentRollNo: "11B-018",
    section: "Section 11-B",
    checkoutDateEc: "Tikimt 20, 2017 E.C.",
    dueDateEc: "Hidar 20, 2017 E.C.",
    dueDateGc: "Nov 29, 2024",
    status: "ACTIVE_LOAN",
    overdueDays: 0,
    fineEtb: 0
  },
  {
    id: "CIRC-2017-0483",
    bookTitle: "Fikr Eske Mekabr (Love Unto Crypt)",
    bookIsbn: "978-99944-1-204-5",
    studentNameEn: "Dawit Girma",
    studentNameAm: "ዳዊት ግርማ",
    studentRollNo: "10A-009",
    section: "Section 10-A",
    checkoutDateEc: "Tikimt 01, 2017 E.C.",
    dueDateEc: "Tikimt 30, 2017 E.C.",
    dueDateGc: "Nov 09, 2024",
    status: "OVERDUE",
    overdueDays: 14,
    fineEtb: 70
  }
];

export default function AdminLibraryPage() {
  const [activeTab, setActiveTab] = useState<"CATALOG" | "CIRCULATION">("CATALOG");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [isAddBookModalOpen, setIsAddBookModalOpen] = useState(false);
  const [circulationRecords, setCirculationRecords] = useState<CirculationRecord[]>(mockCirculation);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Add Book Form
  const [newTitleEn, setNewTitleEn] = useState("");
  const [newTitleAm, setNewTitleAm] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newCategory, setNewCategory] = useState<BookItem["category"]>("PHYSICS");
  const [newIsbn, setNewIsbn] = useState("978-99944-1-299-9");
  const [newCopies, setNewCopies] = useState("30");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleReturnBook = (circId: string) => {
    setCirculationRecords((prev) =>
      prev.map((c) => (c.id === circId ? { ...c, status: "RETURNED", fineEtb: 0 } : c))
    );
    showToast(`Book return successfully scanned and checked back into circulation inventory.`);
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitleEn) return;
    setIsAddBookModalOpen(false);
    showToast(`Book "${newTitleEn}" successfully cataloged with ${newCopies} barcode/RFID tags provisioned!`);
    setNewTitleEn("");
    setNewTitleAm("");
    setNewAuthor("");
  };

  const filteredBooks = mockBooks.filter((b) => {
    const matchesSearch =
      b.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.titleAm.includes(searchQuery) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.isbn.includes(searchQuery);

    const matchesCategory = selectedCategory === "ALL" || b.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalCopiesAll = mockBooks.reduce((acc, curr) => acc + curr.totalCopies, 0);
  const totalAvailable = mockBooks.reduce((acc, curr) => acc + curr.availableCopies, 0);
  const totalOnLoan = totalCopiesAll - totalAvailable;

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
            <Link href="/admin" className="hover:text-foreground transition-colors">
              Admin Console
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">Library Catalog &amp; OPAC Circulation Desk</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Library Catalog &amp; Circulation Hub
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  RFID / Barcode Active
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የቤተ-መጻሕፍት ካታሎግ እና የመጻሕፍት ዝውውር • OPAC search, barcode borrowing, returns &amp; overdue fine management
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab(activeTab === "CATALOG" ? "CIRCULATION" : "CATALOG")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Layers className="h-3.5 w-3.5 text-primary" />
            {activeTab === "CATALOG" ? "View Circulation Desk (3 Loans)" : "View Catalog Books"}
          </button>

          <button
            onClick={() => showToast("Barcode/RFID reader scanner port listening on USB/COM3...")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Barcode className="h-3.5 w-3.5 text-blue-500" />
            Scan RFID Checkout
          </button>

          <button
            onClick={() => setIsAddBookModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <Plus className="h-4 w-4" />
            + Catalog New Book
          </button>
        </div>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 text-foreground flex items-center justify-between text-xs animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-primary shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-muted-foreground hover:text-foreground font-semibold">
            Dismiss
          </button>
        </div>
      )}

      {/* Library Inventory Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Catalog Volumes</span>
            <BookOpen className="h-4 w-4 text-primary" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">{totalCopiesAll} Copies</div>
          <p className="text-[11px] text-muted-foreground mt-1">Across {mockBooks.length} titles</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Currently on Loan</span>
            <Barcode className="h-4 w-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-foreground font-mono">{totalOnLoan} Books</div>
          <p className="text-[11px] text-muted-foreground mt-1">Borrowed by students &amp; faculty</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Available on Shelf</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 font-mono">{totalAvailable} Books</div>
          <p className="text-[11px] text-muted-foreground mt-1">Ready for immediate checkout</p>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border shadow-sm">
          <div className="flex items-center justify-between text-muted-foreground mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Overdue Dunning</span>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </div>
          <div className="text-2xl font-black text-destructive font-mono">
            {circulationRecords.filter((c) => c.status === "OVERDUE").length} Loans
          </div>
          <p className="text-[11px] text-muted-foreground mt-1">Accumulating 5 ETB/day fine</p>
        </div>
      </div>

      {activeTab === "CATALOG" ? (
        /* ================= CATALOG VIEW ================= */
        <div className="space-y-4">
          {/* Search and Filters */}
          <div className="bg-card border border-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative flex-1 w-full sm:max-w-md">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search catalog by title, author, or ISBN..."
                className="w-full h-9 pl-9 pr-3 rounded-lg bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="h-9 px-3 rounded-lg bg-background border border-border text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="ALL">All Categories</option>
                <option value="PHYSICS">Physics</option>
                <option value="CHEMISTRY">Chemistry</option>
                <option value="BIOLOGY">Biology</option>
                <option value="MATHEMATICS">Mathematics</option>
                <option value="LITERATURE">Classical Literature</option>
              </select>
            </div>
          </div>

          {/* Book Catalog Table */}
          <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                    <th className="py-3 px-4">Book Title &amp; ISBN</th>
                    <th className="py-3 px-3">Author &amp; Publisher</th>
                    <th className="py-3 px-3">Category &amp; Grade</th>
                    <th className="py-3 px-3">Shelf Location</th>
                    <th className="py-3 px-3 text-center">Availability</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredBooks.map((b) => (
                    <tr key={b.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-foreground text-xs">{b.titleEn}</div>
                        <div className="text-[10px] text-muted-foreground font-ethiopic mt-0.5">{b.titleAm}</div>
                        <div className="font-mono text-[10px] text-primary mt-1">ISBN: {b.isbn}</div>
                      </td>

                      <td className="py-3 px-3">
                        <div className="font-medium text-foreground">{b.author}</div>
                        <div className="text-[10px] text-muted-foreground">{b.publisher} ({b.editionYear})</div>
                      </td>

                      <td className="py-3 px-3">
                        <span className="font-semibold text-foreground text-xs">{b.categoryLabel}</span>
                        <div className="text-[10px] text-muted-foreground">{b.gradeLevel}</div>
                      </td>

                      <td className="py-3 px-3 font-mono text-[11px] text-foreground">
                        {b.shelfLocation}
                      </td>

                      <td className="py-3 px-3 text-center">
                        <div className="font-mono font-bold text-xs text-foreground">
                          {b.availableCopies} <span className="text-[10px] text-muted-foreground font-normal">/ {b.totalCopies}</span>
                        </div>
                        <span
                          className={`inline-block px-2 py-0.2 rounded text-[9px] font-bold font-mono mt-0.5 ${
                            b.availableCopies > 10
                              ? "bg-emerald-500/10 text-emerald-600"
                              : b.availableCopies > 0
                              ? "bg-amber-500/10 text-amber-600"
                              : "bg-destructive/10 text-destructive"
                          }`}
                        >
                          {b.availableCopies > 0 ? "IN STOCK" : "RESERVED"}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => showToast(`Fast checkout barcode generated for ${b.titleEn}.`)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-border bg-background hover:bg-muted text-xs font-semibold text-primary transition-colors"
                        >
                          <Barcode className="h-3 w-3" />
                          Checkout
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* ================= CIRCULATION VIEW ================= */
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-foreground">Active Circulation &amp; Overdue Ledger</h2>
                <p className="text-xs text-muted-foreground">Borrowed book tracking with automatic fine dunning</p>
              </div>

              <span className="text-xs font-mono text-muted-foreground">
                {circulationRecords.length} Active Records
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/80 border-b border-border text-muted-foreground font-semibold text-[11px]">
                    <th className="py-3 px-4">Circulation ID &amp; Book</th>
                    <th className="py-3 px-3">Borrower Student</th>
                    <th className="py-3 px-3">Checkout Date (E.C.)</th>
                    <th className="py-3 px-3">Due Date (E.C. &amp; G.C.)</th>
                    <th className="py-3 px-3 text-center">Status</th>
                    <th className="py-3 px-3 text-center">Fine (ETB)</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {circulationRecords.map((c) => (
                    <tr key={c.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4 max-w-xs">
                        <div className="font-bold text-foreground text-xs leading-snug">{c.bookTitle}</div>
                        <div className="font-mono text-[10px] text-muted-foreground">
                          {c.id} • ISBN: {c.bookIsbn}
                        </div>
                      </td>

                      <td className="py-3 px-3">
                        <div className="font-bold text-foreground">{c.studentNameEn}</div>
                        <div className="text-[10px] text-muted-foreground font-ethiopic">{c.studentNameAm}</div>
                        <div className="font-mono text-[10px] text-primary">
                          {c.studentRollNo} ({c.section})
                        </div>
                      </td>

                      <td className="py-3 px-3 font-mono text-muted-foreground">
                        {c.checkoutDateEc}
                      </td>

                      <td className="py-3 px-3 font-mono">
                        <div className="text-foreground font-medium">{c.dueDateEc}</div>
                        <div className="text-[10px] text-muted-foreground">{c.dueDateGc}</div>
                      </td>

                      <td className="py-3 px-3 text-center">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                            c.status === "ACTIVE_LOAN"
                              ? "bg-blue-500/10 text-blue-500"
                              : c.status === "OVERDUE"
                              ? "bg-destructive/15 text-destructive animate-pulse"
                              : "bg-emerald-500/10 text-emerald-600"
                          }`}
                        >
                          {c.status}
                        </span>
                      </td>

                      <td className="py-3 px-3 text-center font-mono font-bold text-xs">
                        {c.fineEtb > 0 ? (
                          <span className="text-destructive">{c.fineEtb} ETB</span>
                        ) : (
                          <span className="text-muted-foreground">0 ETB</span>
                        )}
                      </td>

                      <td className="py-3 px-4 text-right">
                        {c.status !== "RETURNED" ? (
                          <button
                            onClick={() => handleReturnBook(c.id)}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors shadow-sm"
                          >
                            <Check className="h-3 w-3" />
                            Return Book
                          </button>
                        ) : (
                          <span className="text-xs text-muted-foreground italic">Restocked</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Add New Book */}
      {isAddBookModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Catalog Curricular Volume</h3>
                  <p className="text-xs text-muted-foreground">Register new physical or e-book title into OPAC library inventory</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddBookModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddBook} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-foreground mb-1">Book Title (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Molecular Biology of the Cell"
                  value={newTitleEn}
                  onChange={(e) => setNewTitleEn(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">የመጽሐፍ ርእስ (በአማርኛ)</label>
                <input
                  type="text"
                  placeholder="ለምሳሌ፡ የሞለኪውላር ባዮሎጂ መመሪያ"
                  value={newTitleAm}
                  onChange={(e) => setNewTitleAm(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-ethiopic"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Author Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Yohannes Tsegaye"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="PHYSICS">Physics</option>
                    <option value="CHEMISTRY">Chemistry</option>
                    <option value="BIOLOGY">Biology</option>
                    <option value="MATHEMATICS">Mathematics</option>
                    <option value="LITERATURE">Classical Literature</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">ISBN Code</label>
                  <input
                    type="text"
                    value={newIsbn}
                    onChange={(e) => setNewIsbn(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Total Copies Received</label>
                  <input
                    type="number"
                    value={newCopies}
                    onChange={(e) => setNewCopies(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddBookModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-border text-muted-foreground hover:bg-muted font-medium text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-xs shadow-md"
                >
                  Catalog Book &amp; Print Barcodes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
