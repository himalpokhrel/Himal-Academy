// Academic programs and curriculum information

export const academicLevels = [
  {
    id: "pre-primary",
    title: "Pre-Primary Education",
    subtitle: "Early Childhood Development",
    description: "Nurturing young minds through play-based learning and foundational skill development in our ECD, Nursery, and Montessori programs.",
    grades: ["ECD", "Nursery", "Montessori"],
    features: [
      "Play-based learning environment",
      "Montessori and general sections available",
      "Focus on social and cognitive development",
      "Creative activities and motor skill development"
    ],
    image: "/images/school/pre-primary.jpg",
    icon: "Baby"
  },
  {
    id: "basic-level",
    title: "Basic Level",
    subtitle: "Grades 1-8",
    description: "Building strong academic foundations with comprehensive curriculum covering essential subjects and skills development.",
    grades: ["Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8"],
    features: [
      "Comprehensive core curriculum",
      "English, Mathematics, Science, Social Studies",
      "Nepali language and cultural studies",
      "Extracurricular activities and sports"
    ],
    image: "/images/school/basic-level.jpg",
    icon: "BookOpen"
  },
  {
    id: "secondary-level",
    title: "Secondary Level",
    subtitle: "Grades 9-10",
    description: "Preparing students for higher education with rigorous academic curriculum and examination preparation.",
    grades: ["Grade 9", "Grade 10"],
    features: [
      "SEE examination preparation",
      "Advanced subject knowledge",
      "Career guidance and counseling",
      "Comprehensive assessment system"
    ],
    image: "/images/school/secondary-level.jpg",
    icon: "GraduationCap"
  }
];

export const plusTwoPrograms = [
  {
    id: "science",
    title: "Science (+2)",
    subtitle: "Higher Secondary Science",
    description: "Comprehensive science education preparing students for medical, engineering, and other science-related higher education pathways.",
    icon: "Microscope",
    color: "bg-blue-500",
    subjects: [
      "Physics",
      "Chemistry",
      "Biology",
      "Mathematics",
      "English",
      "Nepali"
    ],
    features: [
      "Well-equipped science laboratories",
      "Experienced science faculty",
      "Focus on practical and theoretical learning",
      "Preparation for entrance examinations"
    ],
    careers: ["Medicine", "Engineering", "Biotechnology", "Research", "Technology"],
    image: "/images/academics/science.jpg"
  },
  {
    id: "management",
    title: "Management (+2)",
    subtitle: "Higher Secondary Management",
    description: "Business and management education for students interested in commerce, economics, and administrative careers.",
    icon: "Briefcase",
    color: "bg-green-500",
    subjects: [
      "Accountancy",
      "Economics",
      "Business Studies",
      "Marketing",
      "English",
      "Nepali"
    ],
    features: [
      "Business-oriented curriculum",
      "Practical business case studies",
      "Career-focused education",
      "Industry exposure opportunities"
    ],
    careers: ["Business Management", "Accounting", "Banking", "Marketing", "Entrepreneurship"],
    image: "/images/academics/management.jpg"
  },
  {
    id: "law",
    title: "Law (+2)",
    subtitle: "Higher Secondary Law",
    description: "Introduction to legal studies preparing students for law education and related professional pathways.",
    icon: "Scale",
    color: "bg-amber-500",
    subjects: [
      "Legal Studies",
      "Constitutional Law",
      "Criminal Law",
      "Civil Law",
      "English",
      "Nepali"
    ],
    features: [
      "Foundation in legal concepts",
      "Critical thinking development",
      "Preparation for law school",
      "Understanding of legal systems"
    ],
    careers: ["Legal Practice", "Judiciary", "Legal Advisory", "Civil Services", "Legal Research"],
    image: "/images/academics/law.jpg"
  }
];

export const admissionProcess = [
  {
    step: 1,
    title: "Check Eligibility",
    description: "Review admission requirements for your desired grade level and ensure you meet the age and academic criteria.",
    icon: "ClipboardCheck"
  },
  {
    step: 2,
    title: "Submit Application",
    description: "Complete the admission application form with accurate information and required documents.",
    icon: "FileText"
  },
  {
    step: 3,
    title: "Entrance Evaluation",
    description: "Participate in the entrance evaluation covering Mathematics, Science, and English (requirements vary by grade).",
    icon: "PenTool"
  },
  {
    step: 4,
    title: "Document Verification",
    description: "Submit all required documents including birth certificate, transfer certificate, and latest report card.",
    icon: "FileCheck"
  },
  {
    step: 5,
    title: "Admission Confirmation",
    description: "Receive admission decision and complete enrollment formalities to secure your place at Himal Academy.",
    icon: "CheckCircle"
  }
];

export const admissionRequirements = [
  {
    title: "Birth Certificate",
    description: "Official birth certificate copy",
    required: true
  },
  {
    title: "Transfer Certificate",
    description: "TC from previous school (where applicable)",
    required: true
  },
  {
    title: "Academic Records",
    description: "Latest grade sheet or report card",
    required: true
  },
  {
    title: "Passport Photos",
    description: "Recent passport-size photographs",
    required: true
  },
  {
    title: "Guardian Information",
    description: "Parent/guardian identification documents",
    required: true
  },
  {
    title: "Medical Records",
    description: "Health certificate (if requested)",
    required: false
  }
];

export const entranceEvaluation = {
  title: "Entrance Evaluation",
  description: "Students seeking entry may need to take an entrance evaluation. The evaluation helps us understand the student's current academic level and place them appropriately.",
  subjects: [
    {
      name: "Mathematics",
      description: "Assessment of mathematical concepts and problem-solving skills"
    },
    {
      name: "Science",
      description: "Evaluation of scientific knowledge and understanding"
    },
    {
      name: "English",
      description: "Assessment of English language proficiency and comprehension"
    }
  ],
  note: "Entrance evaluation requirements may vary according to grade level and academic year. Please contact the school administration for current requirements."
};
