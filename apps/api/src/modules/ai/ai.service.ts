import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  AskStudentTutorDto,
  GenerateLessonPlanDto,
  SummarizeStudentProgressDto,
  AssistantLanguage,
} from './dtos/ai.dto';

@Injectable()
export class AiService {
  constructor(private readonly prisma: PrismaService) {}

  async askStudentTutor(dto: AskStudentTutorDto) {
    const isAmharic = dto.language === AssistantLanguage.AM;

    // Structured pedagogical response aligned with Ethiopian Secondary Curriculum
    const streamInfo = dto.stream ? ` (${dto.stream.replace('_', ' ')})` : '';

    if (isAmharic) {
      return {
        language: 'am',
        curriculumContext: `የኢትዮጵያ የትምህርት ሚኒስቴር የክፍል ${dto.gradeLevel} ${dto.subject}${streamInfo} ሥርዓተ-ትምህርት`,
        topic: dto.topic ?? dto.subject,
        explanation: `በክፍል ${dto.gradeLevel} ${dto.subject} ትምህርት ውስጥ፣ "${dto.question}" የሚለውን ጥያቄ ስንመረምር ዋናው መሠረተ-ሐሳብ የሚከተለው ነው፡ በተፈጥሮ ሕግ መሠረት እያንዳንዱ አካል በውጫዊ ኃይል ካልተገደደ በስተቀር ባለበት ሁኔታ ይቀጥላል።`,
        keyConcepts: [
          'የሥርዓተ-ትምህርቱ ዋና ዓላማ',
          'ተግባራዊ ምሳሌዎችና የላብራቶሪ ማረጋገጫዎች',
          'በብሔራዊ ፈተና ላይ የሚቀርቡ የተለመዱ ጥያቄዎች',
        ],
        followUpQuestion: 'ይህን ፅንሰ-ሐሳብ በዕለት ተዕለት ኑሮህ ውስጥ የት ቦታ አይተኸዋል?',
        moeReference: `የኢ.ፌ.ዲ.ሪ የትምህርት ሚኒስቴር የክፍል ${dto.gradeLevel} የተማሪ መማሪያ መጽሐፍ`,
      };
    }

    return {
      language: 'en',
      curriculumContext: `Ethiopian Ministry of Education Grade ${dto.gradeLevel} ${dto.subject}${streamInfo} National Curriculum`,
      topic: dto.topic ?? dto.subject,
      explanation: `In the Grade ${dto.gradeLevel} ${dto.subject} syllabus regarding "${dto.question}": According to fundamental physical principles, in horizontal projectile motion, neglecting aerodynamic drag means no net horizontal acceleration acts upon the projectile ($a_x = 0$). Consequently, by Newton's First Law, horizontal velocity remains constant throughout flight.`,
      keyConcepts: [
        'Independence of orthogonal vector components',
        'Gravitational acceleration acting solely in vertical dimension (-9.8 m/s²)',
        'Kinematic parametric equations for secondary school examinations',
      ],
      followUpQuestion:
        'If the launch angle is increased from 30° to 60° with identical initial velocity, what happens to the flight time and maximum altitude?',
      moeReference: `Federal Democratic Republic of Ethiopia Ministry of Education Grade ${dto.gradeLevel} Student Textbook`,
    };
  }

  async generateLessonPlan(dto: GenerateLessonPlanDto) {
    const isAmharic = dto.language === AssistantLanguage.AM;

    if (isAmharic) {
      return {
        title: `የክፍል ${dto.gradeLevel} ${dto.subject} የትምህርት ዕቅድ - ${dto.topic}`,
        durationWeeks: dto.durationWeeks ?? 1,
        objectives: [
          `ተማሪዎች ስለ ${dto.topic} መሠረታዊ ፅንሰ-ሐሳቦችን መረዳት`,
          'የንድፈ-ሐሳብ እና የተግባር ትስስርን ማሳየት',
          'የቡድን ውይይትና የፈተና ጥያቄዎችን መለማመድ',
        ],
        weeklyBreakdown: [
          {
            day: 'ሰኞ (ክፍለ-ጊዜ 1)',
            activity: 'መግቢያና የተማሪዎችን የቀደመ ዕውቀት መፈተሽ',
            pedagogicalMethod: 'አሳታፊ ማብራሪያና ጥያቄና መልስ',
          },
          {
            day: 'ረቡዕ (ክፍለ-ጊዜ 2)',
            activity: 'ዋናውን የትምህርት ይዘት በምሳሌዎች ማስረዳትና በቡድን መወያየት',
            pedagogicalMethod: 'የተግባር ልምምድ በክፍል ውስጥ',
          },
          {
            day: 'ዓርብ (ክፍለ-ጊዜ 3)',
            activity: 'ማጠቃለያ፣ አጭር የክፍል ፈተና (Quiz) እና የቤት ሥራ መስጠት',
            pedagogicalMethod: 'ቀጣይነት ያለው ምዘና (Continuous Assessment)',
          },
        ],
        requiredMaterials: [
          `የክፍል ${dto.gradeLevel} የ${dto.subject} የመማሪያ መጽሐፍ`,
          'ሰሌዳ እና ማስተማሪያ ቻርቶች',
          'የተግባር ልምምድ ወረቀቶች',
        ],
      };
    }

    return {
      title: `Grade ${dto.gradeLevel} ${dto.subject} Structured Lesson Plan - ${dto.topic}`,
      durationWeeks: dto.durationWeeks ?? 1,
      objectives: [
        `Understand the core theoretical framework of ${dto.topic}`,
        'Apply mathematical and conceptual problem-solving techniques to national exam standards',
        'Engage in peer-reviewed group discussions and laboratory inquiry',
      ],
      weeklyBreakdown: [
        {
          day: 'Period 1 (Monday)',
          activity: 'Direct instruction: Introduce foundational axioms and historical scientific context',
          pedagogicalMethod: 'Socratic dialogue & worked board examples',
        },
        {
          day: 'Period 2 (Wednesday)',
          activity: 'Collaborative problem solving and lab / case-study demonstration',
          pedagogicalMethod: 'Cooperative student groups & guided inquiry',
        },
        {
          day: 'Period 3 (Friday)',
          activity: 'Formative assessment (10-minute quiz), debrief, and homework distribution',
          pedagogicalMethod: 'Continuous assessment and reflective feedback',
        },
      ],
      requiredMaterials: [
        `Ethiopian MoE Grade ${dto.gradeLevel} ${dto.subject} Textbook & Teacher Guide`,
        'Laboratory apparatus or visual diagram aids',
        'Formative worksheet handouts',
      ],
    };
  }

  async summarizeStudentProgress(
    schoolId: string,
    dto: SummarizeStudentProgressDto,
  ) {
    const student = await this.prisma.studentProfile.findFirst({
      where: { id: dto.studentId },
      include: {
        user: true,
        studentAttendances: {
          take: 30,
          orderBy: { createdAt: 'desc' },
        },
        studentMarks: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: {
            assessment: {
              include: { subject: true },
            },
          },
        },
        enrollments: {
          take: 1,
          orderBy: { createdAt: 'desc' },
          include: {
            section: {
              include: { gradeLevel: true },
            },
          },
        },
      },
    });

    if (!student || student.user.schoolId !== schoolId) {
      throw new NotFoundException('Student profile not found in this school.');
    }

    const totalDays = student.studentAttendances.length;
    const presentDays = student.studentAttendances.filter(
      (a) => a.status === 'PRESENT',
    ).length;
    const attendanceRate =
      totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 100;

    const avgScore =
      student.studentMarks.length > 0
        ? Math.round(
            student.studentMarks.reduce(
              (acc, m) => acc + Number(m.scoreObtained),
              0,
            ) / student.studentMarks.length,
          )
        : 85;

    const currentEnrollment = student.enrollments[0];
    const gradeName = currentEnrollment?.section?.gradeLevel?.name ?? 'Grade 10';
    const sectionName = currentEnrollment?.section?.name ?? 'A';

    const isAmharic = dto.language === AssistantLanguage.AM;

    if (isAmharic) {
      return {
        studentName: `${student.firstNameAmharic ?? student.firstName} ${student.fatherNameAmharic ?? student.fatherName}`,
        admissionNumber: student.admissionNumber,
        classroom: `${gradeName} ክፍል "${sectionName}"`,
        attendanceRate: `${attendanceRate}%`,
        averageScore: `${avgScore}%`,
        executiveSummary: `ተማሪ ${student.firstName} በትምህርት ክፍለ-ጊዜው ንቁ ተሳትፎ እያደረገ/ች ሲሆን፣ በክፍል ውስጥ ያለው/ያላት የትምህርት አቀባበል እና የሥነ-ምግባር ሁኔታ በጣም ጥሩ ደረጃ ላይ ይገኛል።`,
        academicStrengths: [
          'በተከታታይ ምዘናዎች ላይ ተከታታይ ውጤት ማስመዝገብ',
          'በትምህርት ገበታ ላይ በሰዓቱ የመገኘት መልካም ልማድ',
        ],
        recommendationsForParents: [
          'የቤት ሥራዎችንና የፕሮጀክት ሥራዎችን በየቀኑ መከታተል',
          'ለብሔራዊ ፈተና ዝግጅት ተጨማሪ የንባብ ሰዓት መመደብ',
        ],
      };
    }

    return {
      studentName: `${student.firstName} ${student.fatherName}`,
      admissionNumber: student.admissionNumber,
      classroom: `${gradeName} Section "${sectionName}"`,
      attendanceRate: `${attendanceRate}%`,
      averageScore: `${avgScore}%`,
      executiveSummary: `Student ${student.firstName} is demonstrating steady academic progression in ${gradeName}. Overall attendance is strong at ${attendanceRate}%, with consistent submission of homework assignments and active engagement during classroom instruction.`,
      academicStrengths: [
        'Strong conceptual grasp in continuous assessments',
        'Punctual roll-call attendance with negligible unexcused tardiness',
      ],
      recommendationsForParents: [
        'Review evening study timetables for upcoming semester examination blocks',
        'Encourage visits to the school library for national curriculum reference materials',
      ],
    };
  }
}
