// School facilities information
// Update facility images in public/images/facilities/

export const facilities = [
  {
    id: "classrooms",
    title: "Modern Classrooms",
    description: "Well-designed, spacious classrooms providing a comfortable and supportive learning environment with proper ventilation and lighting.",
    image: "/images/facilities/classroom.jpg",
    icon: "School",
    features: [
      "Spacious and well-ventilated",
      "Proper seating arrangements",
      "Teaching aids and resources",
      "Comfortable learning environment"
    ]
  },
  {
    id: "science-lab",
    title: "Science Laboratory",
    description: "Equipped science laboratory for practical learning in Physics, Chemistry, and Biology, enabling hands-on experimental education.",
    image: "/images/facilities/laboratory.jpg",
    icon: "FlaskConical",
    features: [
      "Modern lab equipment",
      "Safety measures in place",
      "Practical experiment support",
      "Subject-specific apparatus"
    ]
  },
  {
    id: "computer-lab",
    title: "Computer & Technology",
    description: "Technology-enabled learning environment with computers and digital resources to develop technological literacy.",
    image: "/images/facilities/computer-lab.jpg",
    icon: "Monitor",
    features: [
      "Computer workstations",
      "Internet connectivity",
      "Digital learning resources",
      "Technology skill development"
    ]
  },
  {
    id: "library",
    title: "Library",
    description: "Well-stocked library with diverse collection of books, references, and reading materials to support learning and research.",
    image: "/images/facilities/library.jpg",
    icon: "Library",
    features: [
      "Diverse book collection",
      "Reference materials",
      "Quiet study environment",
      "Reading resources"
    ]
  },
  {
    id: "sports",
    title: "Sports & Recreation",
    description: "Facilities for physical activities, games, and sports encouraging fitness, teamwork, and healthy competition.",
    image: "/images/facilities/sports.jpg",
    icon: "Trophy",
    features: [
      "Outdoor play areas",
      "Sports equipment",
      "Physical education support",
      "Team sports opportunities"
    ]
  },
  {
    id: "residential",
    title: "Residential Facilities",
    description: "Safe and comfortable residential accommodation for students, providing a supportive home-like environment with proper supervision.",
    image: "/images/facilities/residential.jpg",
    icon: "Home",
    features: [
      "Safe accommodation",
      "24/7 supervision",
      "Healthy meals provided",
      "Supportive environment"
    ]
  }
];

export const transportation = {
  title: "Safe & Convenient Transportation",
  description: "Himal Academy provides reliable school bus transportation services for students, ensuring safe and convenient travel to and from school.",
  image: "/images/facilities/bus.jpg",
  icon: "Bus",
  features: [
    {
      title: "Multiple Routes",
      description: "Bus services covering Tulsipur and surrounding areas",
      icon: "Route"
    },
    {
      title: "Experienced Staff",
      description: "Trained drivers and helpers ensuring student safety",
      icon: "UserCheck"
    },
    {
      title: "GPS Tracking",
      description: "Real-time bus tracking through school mobile app",
      icon: "MapPin"
    },
    {
      title: "Flexible Options",
      description: "Distance-based transportation charges",
      icon: "Settings"
    }
  ],
  appInfo: {
    title: "Track Your Bus",
    description: "Download the Himal Academy mobile app to track bus location in real-time and stay updated with transportation schedules.",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.himalacademydang"
  },
  note: "Transportation charges are calculated based on distance. Please contact school administration for route details and registration."
};
