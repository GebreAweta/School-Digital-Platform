'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Send,
  HelpCircle,
  GraduationCap,
  Lightbulb,
  FileSpreadsheet,
  CheckCircle,
  RefreshCw,
  Copy,
  Languages,
  User,
  HeartHandshake,
} from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export default function AiAssistantPage() {
  const { t, locale } = useI18n();
  const isAmharic = locale === 'am';

  const [activeTab, setActiveTab] = useState<'tutor' | 'lessonPlan' | 'summary'>('tutor');

  // Student Tutor state
  const [tutorGrade, setTutorGrade] = useState(11);
  const [tutorStream, setTutorStream] = useState('NATURAL_SCIENCE');
  const [tutorSubject, setTutorSubject] = useState('Physics');
  const [tutorTopic, setTutorTopic] = useState('Kinematics & Projectile Motion');
  const [tutorQuestion, setTutorQuestion] = useState(
    'Why does horizontal velocity remain constant in projectile motion if air resistance is neglected?',
  );
  const [tutorLang, setTutorLang] = useState<'en' | 'am'>('en');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorResponse, setTutorResponse] = useState<any>({
    language: 'en',
    curriculumContext: 'Ethiopian Ministry of Education Grade 11 Physics (NATURAL SCIENCE) Curriculum',
    topic: 'Kinematics & Projectile Motion',
    explanation:
      'In the Ethiopian Grade 11 Physics syllabus regarding two-dimensional projectile motion: An object projected into the atmosphere experiences acceleration only in the vertical direction due to Earth gravity (a_y = -9.8 m/s²). Because air resistance is neglected, no net force acts along the horizontal axis (F_net,x = 0). By Newton’s First Law of Motion, the horizontal velocity component remains constant (v_x = v_0 * cos θ) throughout the entire trajectory.',
    keyConcepts: [
      'Independence of horizontal and vertical kinematic components',
      'Zero horizontal acceleration (a_x = 0)',
      'Parabolic trajectory governed by parametric quadratic motion',
    ],
    followUpQuestion:
      'If the initial launch speed is doubled while the angle remains 45°, by what factor does the horizontal range increase?',
    moeReference: 'FDRE Ministry of Education Grade 11 Physics Student Textbook — Unit 2, Section 2.4',
  });

  // Lesson Plan state
  const [planGrade, setPlanGrade] = useState(10);
  const [planSubject, setPlanSubject] = useState('Biology');
  const [planTopic, setPlanTopic] = useState('Cellular Respiration and Photosynthesis');
  const [planDuration, setPlanDuration] = useState(1);
  const [planLoading, setPlanLoading] = useState(false);
  const [planResponse, setPlanResponse] = useState<any>({
    title: 'Grade 10 Biology Structured Lesson Plan - Cellular Respiration and Photosynthesis',
    durationWeeks: 1,
    objectives: [
      'Differentiate between light-dependent and light-independent photosynthesis reactions',
      'Explain the biological significance of ATP generation in the mitochondrion',
      'Conduct a simple Benedict solution plant tissue laboratory experiment',
    ],
    weeklyBreakdown: [
      {
        day: 'Period 1 (Monday)',
        activity: 'Direct instruction: Introduce chloroplast anatomy and light absorption pigments',
        pedagogicalMethod: 'Socratic dialogue & microscopic visual diagram display',
      },
      {
        day: 'Period 2 (Wednesday)',
        activity: 'Laboratory investigation on leaf pigments using paper chromatography',
        pedagogicalMethod: 'Cooperative student groups & guided laboratory inquiry',
      },
      {
        day: 'Period 3 (Friday)',
        activity: 'Formative continuous assessment (10-minute quiz) and homework debrief',
        pedagogicalMethod: 'Continuous assessment review & peer grading',
      },
    ],
    requiredMaterials: [
      'Ethiopian MoE Grade 10 Biology Student Textbook & Teacher Guide',
      'Compound light microscopes and prepared plant cell slides',
      'Paper chromatography strips & ethanol solvent',
    ],
  });

  const handleAskTutor = (e: React.FormEvent) => {
    e.preventDefault();
    setTutorLoading(true);

    setTimeout(() => {
      if (tutorLang === 'am') {
        setTutorResponse({
          language: 'am',
          curriculumContext: `የኢትዮጵያ የትምህርት ሚኒስቴር የክፍል ${tutorGrade} ${tutorSubject} ሥርዓተ-ትምህርት`,
          topic: tutorTopic,
          explanation: `በክፍል ${tutorGrade} ${tutorSubject} ትምህርት ውስጥ፣ "${tutorQuestion}" የሚለውን ጥያቄ ስንመረምር ዋናው መሠረተ-ሐሳብ የሚከተለው ነው፡ በተፈጥሮ ሕግ መሠረት እያንዳንዱ አካል በውጫዊ ኃይል ካልተገደደ በስተቀር በቋሚ አቅጣጫ እና ፍጥነት ይቀጥላል። በአግድም አቅጣጫ ምንም ዓይነት አየር ግፊት ከሌለ ፍጥነቱ ቋሚ ሆኖ ይቆያል።`,
          keyConcepts: [
            'የኒውተን አንደኛ የእንቅስቃሴ ሕግ (Newton’s First Law)',
            'በአግድም አቅጣጫ የሚኖር ዜሮ ፍጥንጥነት (a_x = 0)',
            'በብሔራዊ ፈተና ላይ የሚቀርቡ የተለመዱ ስሌቶች',
          ],
          followUpQuestion: 'ይህን ፅንሰ-ሐሳብ በዕለት ተዕለት ኑሮህ ውስጥ የት ቦታ አይተኸዋል?',
          moeReference: `የኢ.ፌ.ዲ.ሪ የትምህርት ሚኒስቴር የክፍል ${tutorGrade} የተማሪ መማሪያ መጽሐፍ`,
        });
      } else {
        setTutorResponse({
          language: 'en',
          curriculumContext: `Ethiopian Ministry of Education Grade ${tutorGrade} ${tutorSubject} Curriculum`,
          topic: tutorTopic,
          explanation: `In the Grade ${tutorGrade} ${tutorSubject} syllabus: Under ideal projectile motion conditions, the horizontal velocity component is decoupled from vertical gravitational pull. Since horizontal net force is zero (F_net,x = 0), acceleration a_x = 0, proving that horizontal velocity remains strictly invariant during travel.`,
          keyConcepts: [
            'Component orthogonality in two dimensions',
            'Newtonian inertial invariance in the absence of air drag',
            'Examination application in velocity vector synthesis',
          ],
          followUpQuestion:
            'How does the presence of headwind or air resistance alter both the apex height and total range?',
          moeReference: `FDRE Ministry of Education Grade ${tutorGrade} ${tutorSubject} Textbook`,
        });
      }
      setTutorLoading(false);
    }, 600);
  };

  const handleGeneratePlan = (e: React.FormEvent) => {
    e.preventDefault();
    setPlanLoading(true);

    setTimeout(() => {
      setPlanResponse({
        title: `Grade ${planGrade} ${planSubject} Structured Lesson Plan - ${planTopic}`,
        durationWeeks: planDuration,
        objectives: [
          `Master the foundational principles of ${planTopic}`,
          'Formulate and solve conceptual and numerical problem sets to national standards',
          'Participate in collaborative peer discussions and experimental demonstrations',
        ],
        weeklyBreakdown: [
          {
            day: 'Period 1 (Monday)',
            activity: 'Foundational lecture and historical scientific context',
            pedagogicalMethod: 'Direct instruction with interactive question/answer',
          },
          {
            day: 'Period 2 (Wednesday)',
            activity: 'Group problem solving, laboratory exercise or real-world application',
            pedagogicalMethod: 'Cooperative learning groups with teacher facilitation',
          },
          {
            day: 'Period 3 (Friday)',
            activity: 'Formative continuous assessment quiz and weekly homework assignment',
            pedagogicalMethod: 'Continuous assessment review & diagnostic feedback',
          },
        ],
        requiredMaterials: [
          `Ethiopian MoE Grade ${planGrade} ${planSubject} Textbook & Syllabus`,
          'Whiteboard diagrams, charts, and demonstration lab equipment',
          'Student worksheet handouts for homework tracking',
        ],
      });
      setPlanLoading(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Sparkles className="w-7 h-7 text-purple-600 animate-pulse" />
            {isAmharic ? 'የ AI ትምህርት ረዳት' : 'AI Educational Assistant'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isAmharic
              ? 'የኢትዮጵያ ሁለተኛ ደረጃ ሥርዓተ-ትምህርት ላይ የተመሠረተ የሶክራቲክ ተማሪዎች ረዳት እና የመምህራን የትምህርት ዕቅድ አዘጋጅ'
              : 'Socratic student tutor, MoE lesson plan architect, and parent progress synthesizer tailored to Ethiopian secondary curricula'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 rounded-full text-xs font-semibold border border-purple-200 dark:border-purple-800 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Curriculum Aligned (Grades 9–12)
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b flex items-center gap-4">
        <button
          onClick={() => setActiveTab('tutor')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'tutor'
              ? 'border-purple-600 text-purple-600 font-bold'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          {isAmharic ? 'የተማሪዎች የጥናት ረዳት' : 'Socratic Student Tutor'}
        </button>
        <button
          onClick={() => setActiveTab('lessonPlan')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'lessonPlan'
              ? 'border-purple-600 text-purple-600 font-bold'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          {isAmharic ? 'የመምህራን የትምህርት ዕቅድ' : 'MoE Lesson Plan Generator'}
        </button>
        <button
          onClick={() => setActiveTab('summary')}
          className={`pb-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${
            activeTab === 'summary'
              ? 'border-purple-600 text-purple-600 font-bold'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          <HeartHandshake className="w-4 h-4" />
          {isAmharic ? 'የወላጆች የሂደት ማጠቃለያ' : 'Parent Progress Synthesizer'}
        </button>
      </div>

      {/* TAB 1: SOCRATIC STUDENT TUTOR */}
      {activeTab === 'tutor' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Query Formulation Form */}
          <div className="lg:col-span-5 bg-card border rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-foreground flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-purple-600" />
              {isAmharic ? 'የትምህርት ጥያቄ አዘጋጅ' : 'Ask Socratic Curriculum Tutor'}
            </h3>

            <form onSubmit={handleAskTutor} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    {isAmharic ? 'የክፍል ደረጃ' : 'Grade Level'}
                  </label>
                  <select
                    value={tutorGrade}
                    onChange={(e) => setTutorGrade(Number(e.target.value))}
                    className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value={9}>Grade 9 (General)</option>
                    <option value={10}>Grade 10 (General)</option>
                    <option value={11}>Grade 11 (Preparatory)</option>
                    <option value={12}>Grade 12 (Preparatory)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    {isAmharic ? 'የትምህርት ዘርፍ (Stream)' : 'Academic Stream'}
                  </label>
                  <select
                    value={tutorStream}
                    onChange={(e) => setTutorStream(e.target.value)}
                    disabled={tutorGrade < 11}
                    className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                  >
                    <option value="NATURAL_SCIENCE">Natural Science (የተፈጥሮ)</option>
                    <option value="SOCIAL_SCIENCE">Social Science (የማህበራዊ)</option>
                    <option value="GENERAL">General Secondary</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    {isAmharic ? 'የትምህርት ዓይነት' : 'Subject'}
                  </label>
                  <select
                    value={tutorSubject}
                    onChange={(e) => setTutorSubject(e.target.value)}
                    className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="Physics">Physics (ፊዚክስ)</option>
                    <option value="Chemistry">Chemistry (ኬሚስትሪ)</option>
                    <option value="Biology">Biology (ባዮሎጂ)</option>
                    <option value="Mathematics">Mathematics (ሂሳብ)</option>
                    <option value="History">History (ታሪክ)</option>
                    <option value="Geography">Geography (ጂኦግራፊ)</option>
                    <option value="Economics">Economics (ኢኮኖሚክስ)</option>
                    <option value="Amharic">Amharic (አማርኛ)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground">
                    {isAmharic ? 'የቋንቋ ምርጫ' : 'Response Language'}
                  </label>
                  <div className="flex items-center gap-1 mt-1">
                    <button
                      type="button"
                      onClick={() => setTutorLang('en')}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                        tutorLang === 'en'
                          ? 'bg-purple-600 text-white border-purple-600'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setTutorLang('am')}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                        tutorLang === 'am'
                          ? 'bg-purple-600 text-white border-purple-600'
                          : 'border-border text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      አማርኛ
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የርዕስ ይዘት' : 'Curriculum Topic'}
                </label>
                <input
                  type="text"
                  value={tutorTopic}
                  onChange={(e) => setTutorTopic(e.target.value)}
                  placeholder="e.g. Vectors and Kinematics"
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">
                  {isAmharic ? 'የተማሪው ጥያቄ' : 'Student Question'}
                </label>
                <textarea
                  rows={4}
                  required
                  value={tutorQuestion}
                  onChange={(e) => setTutorQuestion(e.target.value)}
                  placeholder="Ask any question from the national curriculum..."
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <button
                type="submit"
                disabled={tutorLoading}
                className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {tutorLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                {isAmharic ? 'በሶክራቲክ ዘዴ መልስ አግኝ' : 'Consult Curriculum Tutor'}
              </button>
            </form>
          </div>

          {/* Socratic Response Display */}
          <div className="lg:col-span-7 bg-card border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            {tutorResponse ? (
              <div className="space-y-4">
                <div className="border-b pb-3 flex items-start justify-between">
                  <div>
                    <span className="text-[11px] font-semibold text-purple-600 uppercase tracking-wider">
                      {tutorResponse.curriculumContext}
                    </span>
                    <h3 className="font-bold text-lg text-foreground mt-0.5">
                      {tutorResponse.topic}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300">
                    Socratic Scaffolding
                  </span>
                </div>

                {/* Explanation */}
                <div className="text-sm text-foreground/90 leading-relaxed bg-muted/30 p-4 rounded-xl border">
                  {tutorResponse.explanation}
                </div>

                {/* Key Concepts */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {isAmharic ? 'ዋና ዋና መሠረተ-ሐሳቦች' : 'Core Conceptual Pillars'}:
                  </h4>
                  <div className="space-y-1.5">
                    {tutorResponse.keyConcepts.map((kc: string, idx: number) => (
                      <div key={idx} className="flex items-start gap-2 text-xs">
                        <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{kc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Socratic Follow-Up Question */}
                <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-xl space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                    <HelpCircle className="w-4 h-4" />
                    {isAmharic ? 'የማሰላሰያ ጥያቄ (Reflective Challenge)' : 'Socratic Reflective Challenge'}:
                  </div>
                  <p className="text-xs text-amber-900 dark:text-amber-200 font-medium">
                    {tutorResponse.followUpQuestion}
                  </p>
                </div>

                {/* MoE Citation */}
                <div className="pt-2 text-xs text-muted-foreground flex items-center justify-between">
                  <span>
                    Citation: <strong className="text-foreground">{tutorResponse.moeReference}</strong>
                  </span>
                  <button
                    onClick={() => navigator.clipboard.writeText(tutorResponse.explanation)}
                    className="text-xs font-medium text-purple-600 hover:text-purple-700 flex items-center gap-1"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 text-muted-foreground">
                <Sparkles className="w-12 h-12 text-purple-400 mb-2" />
                <p>Select a subject and ask a curriculum question to begin.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: MOE LESSON PLAN GENERATOR */}
      {activeTab === 'lessonPlan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-card border rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-base text-foreground flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-purple-600" />
              {isAmharic ? 'የትምህርት ዕቅድ ማመንጫ' : 'Generate MoE Lesson Plan'}
            </h3>

            <form onSubmit={handleGeneratePlan} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground">Grade Level</label>
                  <select
                    value={planGrade}
                    onChange={(e) => setPlanGrade(Number(e.target.value))}
                    className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value={9}>Grade 9</option>
                    <option value={10}>Grade 10</option>
                    <option value={11}>Grade 11</option>
                    <option value={12}>Grade 12</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-muted-foreground">Subject</label>
                  <input
                    type="text"
                    value={planSubject}
                    onChange={(e) => setPlanSubject(e.target.value)}
                    className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">Teaching Topic</label>
                <input
                  type="text"
                  required
                  value={planTopic}
                  onChange={(e) => setPlanTopic(e.target.value)}
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground">Duration (Weeks)</label>
                <select
                  value={planDuration}
                  onChange={(e) => setPlanDuration(Number(e.target.value))}
                  className="w-full mt-1 border rounded-lg px-3 py-2 text-sm bg-background focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value={1}>1 Week (3 Periods)</option>
                  <option value={2}>2 Weeks (6 Periods)</option>
                  <option value={4}>4 Weeks (Unit Syllabus)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={planLoading}
                className="w-full py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {planLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileSpreadsheet className="w-4 h-4" />}
                Generate MoE Compliant Plan
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-card border rounded-2xl p-6 shadow-sm space-y-4">
            <div className="border-b pb-3">
              <span className="text-[11px] font-semibold text-purple-600 uppercase tracking-wider">
                FDRE MoE Secondary Education Syllabus
              </span>
              <h3 className="font-bold text-lg text-foreground mt-0.5">{planResponse.title}</h3>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Specific Learning Objectives:
              </h4>
              <ul className="space-y-1.5 pl-4 list-disc text-xs text-foreground/90">
                {planResponse.objectives.map((obj: string, i: number) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Period-by-Period Instruction Schedule:
              </h4>
              <div className="space-y-2">
                {planResponse.weeklyBreakdown.map((item: any, i: number) => (
                  <div key={i} className="p-3 bg-muted/40 rounded-xl text-xs border space-y-1">
                    <div className="flex justify-between font-bold text-foreground">
                      <span>{item.day}</span>
                      <span className="text-purple-600">{item.pedagogicalMethod}</span>
                    </div>
                    <p className="text-muted-foreground">{item.activity}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t text-xs text-muted-foreground">
              <span className="font-semibold text-foreground">Required Materials: </span>
              {planResponse.requiredMaterials.join(', ')}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PARENT PROGRESS SYNTHESIZER */}
      {activeTab === 'summary' && (
        <div className="bg-card border rounded-2xl p-6 shadow-sm max-w-3xl mx-auto space-y-5">
          <div className="flex items-start justify-between border-b pb-4">
            <div>
              <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">
                Student Growth Narrative
              </span>
              <h3 className="text-xl font-bold text-foreground mt-1">Abebe Bikila Worku (ADM/2017/042)</h3>
              <p className="text-xs text-muted-foreground">Grade 11 Natural Science — Section A</p>
            </div>
            <div className="text-right">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 rounded-full font-bold text-xs">
                Attendance: 96%
              </span>
            </div>
          </div>

          <div className="bg-muted/30 p-4 rounded-xl border text-sm text-foreground/90 leading-relaxed">
            Student Abebe Bikila continues to perform admirably throughout Semester 1 of 2017 E.C.
            His roll-call attendance stands at an exceptional 96%, showing high dedication during early
            morning laboratory periods. In continuous assessments for Grade 11 Natural Science, Abebe
            has demonstrated outstanding quantitative problem-solving skills in Physics (94%) and
            Chemistry (88%), while maintaining active, courteous participation during homeroom discussions.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-xl space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                Demonstrated Strengths
              </h4>
              <ul className="text-xs text-emerald-900 dark:text-emerald-200 space-y-1 list-disc pl-4">
                <li>Consistent mastery in physics vectors and mathematics calculus</li>
                <li>Zero unexcused absences or disciplinary citations</li>
                <li>Collaborative laboratory leadership with peers</li>
              </ul>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-xl space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-300 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-blue-600" />
                Parent Advisory
              </h4>
              <ul className="text-xs text-blue-900 dark:text-blue-200 space-y-1 list-disc pl-4">
                <li>Encourage additional reading in English essay composition</li>
                <li>Support evening preparation for upcoming mid-year exams</li>
                <li>Utilize the school library on Saturdays for national exam question banks</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
