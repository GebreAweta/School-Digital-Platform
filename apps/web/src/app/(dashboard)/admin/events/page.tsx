"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Download,
  Share2,
  Layers,
  Building,
  Paperclip,
  Check,
  X,
  CalendarDays,
  Bell
} from "lucide-react";

interface CampusEvent {
  id: string;
  titleEn: string;
  titleAm: string;
  descriptionEn: string;
  descriptionAm: string;
  category: "ACADEMIC" | "EXAM" | "HOLIDAY" | "SPORTS" | "PTA" | "NATIONAL";
  categoryLabel: string;
  startDateEc: string;
  endDateEc: string;
  dateGc: string;
  timeSlot: string;
  location: string;
  targetAudience: "ALL_SCHOOL" | "PREPARATORY" | "PARENTS_PTA" | "FACULTY";
  targetAudienceLabel: string;
  status: "CONFIRMED" | "TENTATIVE" | "CONCLUDED";
  organizer: string;
  attachmentName?: string;
}

const mockEvents: CampusEvent[] = [
  {
    id: "EVT-2017-01",
    titleEn: "Semester II Midterm Examination Window",
    titleAm: "የ2ኛው ሴሚስተር አጋማሽ ፈተናዎች ወቅት",
    descriptionEn: "Mandatory examination window across Grades 9–12 preparatory streams.",
    descriptionAm: "ከ9-12ኛ ክፍል ተማሪዎች የሴሚስተር አጋማሽ ፈተና የሚሰጥበት ሳምንት።",
    category: "EXAM",
    categoryLabel: "Examination Window",
    startDateEc: "Hidar 18, 2017 E.C.",
    endDateEc: "Hidar 24, 2017 E.C.",
    dateGc: "Nov 27 – Dec 03, 2024",
    timeSlot: "08:30 AM – 12:30 PM",
    location: "Main Exam Halls 01 - 06",
    targetAudience: "PREPARATORY",
    targetAudienceLabel: "All Students & Faculty",
    status: "CONFIRMED",
    organizer: "Academic Affairs Committee",
    attachmentName: "Semester_II_Invigilation_Schedule.pdf"
  },
  {
    id: "EVT-2017-02",
    titleEn: "General Parent-Teacher Association (PTA) Annual Congress",
    titleAm: "የወላጅ-መምህራን ማኅበር (PTA) ጠቅላላ ጉባኤ",
    descriptionEn: "Biannual consultation on digital campus initiatives and university entrance progress.",
    descriptionAm: "የዲጂታል ትምህርት መድረክ እና የብሔራዊ ፈተና ዝግጅት ዙሪያ ከወላጆች ጋር የሚደረግ ውይይት።",
    category: "PTA",
    categoryLabel: "Guardian Assembly",
    startDateEc: "Hidar 28, 2017 E.C.",
    endDateEc: "Hidar 28, 2017 E.C.",
    dateGc: "Dec 07, 2024",
    timeSlot: "09:00 AM – 01:00 PM",
    location: "Grand Auditorium",
    targetAudience: "PARENTS_PTA",
    targetAudienceLabel: "Registered Guardians & Faculty",
    status: "CONFIRMED",
    organizer: "PTA Executive Council"
  },
  {
    id: "EVT-2017-03",
    titleEn: "All-Ethiopia Inter-Preparatory STEM & Robotics Expo",
    titleAm: "የመሰናዶ ት/ቤቶች የሳይንስ እና ቴክኖሎጂ አውደ-ርዕይ",
    descriptionEn: "Showcase of computational mechanics, robotics prototypes, and biochemistry experiments.",
    descriptionAm: "የተማሪዎች የፈጠራ ስራዎች፣ የሮቦቲክስ እና የሳይንስ ጥናት ውጤቶች ማሳያ።",
    category: "ACADEMIC",
    categoryLabel: "STEM Exhibition",
    startDateEc: "Tahsas 12, 2017 E.C.",
    endDateEc: "Tahsas 14, 2017 E.C.",
    dateGc: "Dec 21 – Dec 23, 2024",
    timeSlot: "09:00 AM – 04:30 PM",
    location: "Innovation Hub & Courtyard",
    targetAudience: "ALL_SCHOOL",
    targetAudienceLabel: "Public & Partner Schools",
    status: "CONFIRMED",
    organizer: "STEM Faculty & Student Union"
  },
  {
    id: "EVT-2017-04",
    titleEn: "Genna (Ethiopian Christmas) Statutory National Holiday",
    titleAm: "የገና በዓል (የሕዝብ በዓል)",
    descriptionEn: "School closed in observance of national holiday.",
    descriptionAm: "በትምህርት ካላንደር መሠረት ት/ቤት ዝግ የሚሆንበት ቀን።",
    category: "HOLIDAY",
    categoryLabel: "National Holiday",
    startDateEc: "Tahsas 29, 2017 E.C.",
    endDateEc: "Tahsas 29, 2017 E.C.",
    dateGc: "Jan 07, 2025",
    timeSlot: "Full Day",
    location: "Campus Closed",
    targetAudience: "ALL_SCHOOL",
    targetAudienceLabel: "All Campus Community",
    status: "CONFIRMED",
    organizer: "Federal Calendar Statutory"
  }
];

export default function AdminEventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>(mockEvents);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form State
  const [titleEn, setTitleEn] = useState("");
  const [titleAm, setTitleAm] = useState("");
  const [startDateEc, setStartDateEc] = useState("Tahsas 20, 2017 E.C.");
  const [timeSlot, setTimeSlot] = useState("09:00 AM – 12:00 PM");
  const [location, setLocation] = useState("Grand Auditorium");
  const [category, setCategory] = useState<CampusEvent["category"]>("ACADEMIC");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleEn) return;

    const newEvent: CampusEvent = {
      id: `EVT-2017-0${Date.now().toString().slice(-2)}`,
      titleEn,
      titleAm: titleAm || titleEn,
      descriptionEn: "Campus community official calendar scheduling.",
      descriptionAm: "በትምህርት ቤት ኦፊሴላዊ መርሐ-ግብር የተመዘገበ ዝግጅት።",
      category,
      categoryLabel: category,
      startDateEc,
      endDateEc: startDateEc,
      dateGc: "Dec 2024",
      timeSlot,
      location,
      targetAudience: "ALL_SCHOOL",
      targetAudienceLabel: "All School Community",
      status: "CONFIRMED",
      organizer: "School Administration"
    };

    setEvents((prev) => [newEvent, ...prev]);
    setIsCreateModalOpen(false);
    showToast(`Event "${titleEn}" scheduled and synchronized to student & parent calendar feeds!`);
    setTitleEn("");
    setTitleAm("");
  };

  const filteredEvents = events.filter((evt) => {
    const matchesSearch =
      evt.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.titleAm.includes(searchQuery) ||
      evt.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "ALL" || evt.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
            <span className="text-foreground font-medium">Campus Calendar &amp; Master Events</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
                Campus Events &amp; 13-Month Calendar
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                  Ge&apos;ez Synchronized
                </span>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                የትምህርት ቤት ዓመታዊ መርሐ-ግብር • Ethiopian 13-month academic lifecycle, exam windows &amp; assemblies
              </p>
            </div>
          </div>
        </div>

        {/* Action Header Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => showToast("Subscribing iCal / WebCal calendar feed for Google Calendar / Apple Calendar...")}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-border bg-card hover:bg-accent text-foreground transition-all shadow-sm"
          >
            <Share2 className="h-3.5 w-3.5 text-blue-500" />
            Export iCal Feed (.ics)
          </button>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
          >
            <Plus className="h-4 w-4" />
            + Schedule Event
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

      {/* Filter and Search Bar */}
      <div className="bg-card border border-border p-4 rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events by title, location, category..."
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
            <option value="EXAM">Examinations &amp; Testing</option>
            <option value="PTA">Parent Assemblies</option>
            <option value="ACADEMIC">STEM &amp; Science Expos</option>
            <option value="HOLIDAY">Statutory Holidays</option>
          </select>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredEvents.map((evt) => (
          <div
            key={evt.id}
            className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] text-primary font-bold">{evt.id}</span>
                <h3 className="text-base font-bold text-foreground mt-0.5">{evt.titleEn}</h3>
                <h4 className="text-xs text-muted-foreground font-ethiopic mt-0.5">{evt.titleAm}</h4>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold ${
                  evt.category === "EXAM"
                    ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                    : evt.category === "HOLIDAY"
                    ? "bg-purple-500/10 text-purple-500 border border-purple-500/20"
                    : "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                }`}
              >
                {evt.categoryLabel}
              </span>
            </div>

            <p className="text-xs text-foreground/80 leading-relaxed">{evt.descriptionEn}</p>

            <div className="grid grid-cols-2 gap-2 text-xs bg-muted/40 p-3 rounded-xl border border-border">
              <div className="space-y-1">
                <div className="text-[10px] uppercase font-semibold text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-primary" />
                  Ethiopian Date (E.C.)
                </div>
                <div className="font-bold text-foreground font-mono">{evt.startDateEc}</div>
                <div className="text-[10px] text-muted-foreground">{evt.dateGc}</div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] uppercase font-semibold text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3 text-blue-500" />
                  Time &amp; Venue
                </div>
                <div className="font-medium text-foreground">{evt.timeSlot}</div>
                <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                  <MapPin className="h-2.5 w-2.5" />
                  {evt.location}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-muted-foreground text-[11px]">
                <Users className="h-3.5 w-3.5" />
                <span>Audience: <strong>{evt.targetAudienceLabel}</strong></span>
              </div>

              <button
                onClick={() =>
                  showToast(`Event invitation dispatched via push notification to ${evt.targetAudienceLabel}.`)
                }
                className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-semibold"
              >
                <Bell className="h-3.5 w-3.5" />
                Remind Audience
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Schedule Event */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground">Schedule Campus Event</h3>
                  <p className="text-xs text-muted-foreground">Add official date to Ethiopian 13-month calendar feed</p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-foreground mb-1">Event Title (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Annual Preparatory Science & Innovation Fair"
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">የዝግጅቱ ርእስ (በአማርኛ)</label>
                <input
                  type="text"
                  placeholder="ለምሳሌ፡ ዓመታዊ የመሰናዶ ሳይንስ እና ፈጠራ አውደ-ርዕይ"
                  value={titleAm}
                  onChange={(e) => setTitleAm(e.target.value)}
                  className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-ethiopic"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Event Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  >
                    <option value="ACADEMIC">Academic / Science Fair</option>
                    <option value="EXAM">Examination Window</option>
                    <option value="PTA">PTA / Guardian Meeting</option>
                    <option value="SPORTS">Athletics &amp; Sports</option>
                    <option value="HOLIDAY">National Holiday</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Date (Ethiopian Calendar)</label>
                  <input
                    type="text"
                    required
                    value={startDateEc}
                    onChange={(e) => setStartDateEc(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-foreground mb-1">Time Slot</label>
                  <input
                    type="text"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-foreground mb-1">Location / Venue</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full h-9 px-3 rounded-lg bg-background border border-border text-foreground focus:outline-none focus:ring-1 focus:ring-primary text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-border text-muted-foreground hover:bg-muted font-medium text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 text-xs shadow-md"
                >
                  Publish to Calendar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
