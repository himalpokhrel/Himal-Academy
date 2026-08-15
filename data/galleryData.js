// Gallery images configuration
// To add new images:
// 1. Place the image in public/images/gallery/
// 2. Add an entry to the galleryImages array below

export const galleryCategories = [
  { id: "all", label: "All" },
  { id: "campus", label: "Campus" },
  { id: "students", label: "Students" },
  { id: "activities", label: "Activities" },
  { id: "sports", label: "Sports" },
  { id: "events", label: "Events" },
  { id: "facilities", label: "Facilities" }
];

// Gallery images - Add new images here
export const galleryImages = [
  // Campus
  {
    id: "campus-01",
    src: "/images/gallery/campus-01.jpg",
    title: "School Campus View",
    category: "campus",
    alt: "Himal Academy campus building and grounds"
  },
  {
    id: "campus-02",
    src: "/images/gallery/campus-02.jpg",
    title: "School Building",
    category: "campus",
    alt: "Main school building of Himal Academy"
  },
  {
    id: "campus-03",
    src: "/images/gallery/campus-03.jpg",
    title: "School Entrance",
    category: "campus",
    alt: "School entrance and gate"
  },
  
  // Students
  {
    id: "students-01",
    src: "/images/gallery/students-01.jpg",
    title: "Students in Classroom",
    category: "students",
    alt: "Students learning in classroom"
  },
  {
    id: "students-02",
    src: "/images/gallery/students-02.jpg",
    title: "Student Assembly",
    category: "students",
    alt: "Students during morning assembly"
  },
  
  // Activities
  {
    id: "activities-01",
    src: "/images/gallery/activities-01.jpg",
    title: "Cultural Performance",
    category: "activities",
    alt: "Students performing cultural dance"
  },
  {
    id: "activities-02",
    src: "/images/gallery/activities-02.jpg",
    title: "Music Class",
    category: "activities",
    alt: "Students in music class"
  },
  {
    id: "activities-03",
    src: "/images/gallery/activities-03.jpg",
    title: "Art & Craft",
    category: "activities",
    alt: "Students engaged in art activities"
  },
  
  // Sports
  {
    id: "sports-01",
    src: "/images/gallery/sports-01.jpg",
    title: "Sports Day",
    category: "sports",
    alt: "Annual sports day celebration"
  },
  {
    id: "sports-02",
    src: "/images/gallery/sports-02.jpg",
    title: "Football Match",
    category: "sports",
    alt: "Students playing football"
  },
  {
    id: "sports-03",
    src: "/images/gallery/sports-03.jpg",
    title: "Athletics",
    category: "sports",
    alt: "Students participating in athletics"
  },
  
  // Events
  {
    id: "events-01",
    src: "/images/gallery/events-01.jpg",
    title: "Annual Day",
    category: "events",
    alt: "Annual day celebration at Himal Academy"
  },
  {
    id: "events-02",
    src: "/images/gallery/events-02.jpg",
    title: "Prize Distribution",
    category: "events",
    alt: "Prize distribution ceremony"
  },
  {
    id: "events-03",
    src: "/images/gallery/events-03.jpg",
    title: "Cultural Festival",
    category: "events",
    alt: "Students celebrating cultural festival"
  },
  
  // Facilities
  {
    id: "facilities-01",
    src: "/images/gallery/facilities-01.jpg",
    title: "Science Laboratory",
    category: "facilities",
    alt: "Well-equipped science laboratory"
  },
  {
    id: "facilities-02",
    src: "/images/gallery/facilities-02.jpg",
    title: "Library",
    category: "facilities",
    alt: "School library with reading materials"
  },
  {
    id: "facilities-03",
    src: "/images/gallery/facilities-03.jpg",
    title: "Computer Lab",
    category: "facilities",
    alt: "Computer laboratory for technology education"
  }
];

// Helper function to get images by category
export const getImagesByCategory = (category) => {
  if (category === "all") return galleryImages;
  return galleryImages.filter(img => img.category === category);
};
