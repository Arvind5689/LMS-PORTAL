// Shared data — used by both Categories list and CourseDetails page
export const categories = [
  {
    id: 1,
    slug: "arts-humanities",
    name: "Arts & Humanities",
    description: "Literature, History, Fine Arts, Philosophy",
    longDescription:
      "Dive into the world of creativity, culture, and critical thinking. Explore literature, history, philosophy, and the fine arts from renowned educators.",
    courses: "120+ Courses",
    icon: "🎨",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    courseList: [
      { id: 1, title: "Introduction to World Literature", instructor: "Dr. Emily Carter", duration: "8 weeks", level: "Beginner", rating: 4.8, students: "12,450", price: "$49" },
      { id: 2, title: "History of Modern Art", instructor: "Prof. Marcus Lee", duration: "10 weeks", level: "Intermediate", rating: 4.9, students: "9,830", price: "$59" },
      { id: 3, title: "Philosophy 101: Ethics & Reasoning", instructor: "Dr. Sophia Reyes", duration: "6 weeks", level: "Beginner", rating: 4.7, students: "15,200", price: "$39" },
      { id: 4, title: "Creative Writing Masterclass", instructor: "Jane Holloway", duration: "12 weeks", level: "Advanced", rating: 4.9, students: "7,640", price: "$79" },
    ],
  },
  {
    id: 2,
    slug: "commerce-business",
    name: "Commerce & Business",
    description: "Accounting, Finance, Marketing, Economics",
    longDescription:
      "Build a strong foundation in business, finance, and entrepreneurship. Learn skills employers demand from top business educators.",
    courses: "95+ Courses",
    icon: "📊",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    courseList: [
      { id: 1, title: "Financial Accounting Fundamentals", instructor: "Robert Kim", duration: "8 weeks", level: "Beginner", rating: 4.7, students: "18,200", price: "$59" },
      { id: 2, title: "Digital Marketing Strategy", instructor: "Anna Schmidt", duration: "6 weeks", level: "Intermediate", rating: 4.8, students: "22,100", price: "$69" },
      { id: 3, title: "Macroeconomics Explained", instructor: "Dr. Paul Greene", duration: "10 weeks", level: "Intermediate", rating: 4.6, students: "8,940", price: "$49" },
      { id: 4, title: "Stock Market & Investing", instructor: "Linda Tran", duration: "8 weeks", level: "Beginner", rating: 4.9, students: "31,500", price: "$79" },
    ],
  },
  {
    id: 3,
    slug: "science",
    name: "Science",
    description: "Physics, Chemistry, Biology, Mathematics",
    longDescription:
      "Unlock the mysteries of the natural world. Master physics, chemistry, biology, and mathematics with hands-on experiments and rigorous theory.",
    courses: "150+ Courses",
    icon: "🔬",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
    courseList: [
      { id: 1, title: "Quantum Physics for Beginners", instructor: "Dr. Alan Brooks", duration: "12 weeks", level: "Advanced", rating: 4.9, students: "6,720", price: "$89" },
      { id: 2, title: "Organic Chemistry Essentials", instructor: "Dr. Mei Tanaka", duration: "10 weeks", level: "Intermediate", rating: 4.7, students: "11,300", price: "$69" },
      { id: 3, title: "Cell Biology & Genetics", instructor: "Prof. Sara Owens", duration: "8 weeks", level: "Beginner", rating: 4.8, students: "14,650", price: "$59" },
      { id: 4, title: "Calculus Made Simple", instructor: "Mark Wilson", duration: "6 weeks", level: "Beginner", rating: 4.6, students: "20,100", price: "$39" },
    ],
  },
  {
    id: 4,
    slug: "technology",
    name: "Technology",
    description: "Web Dev, AI, Data Science, Cloud",
    longDescription:
      "Become a tech innovator. Master web development, artificial intelligence, data science, and cloud computing with industry-leading courses.",
    courses: "200+ Courses",
    icon: "💻",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    courseList: [
      { id: 1, title: "Full-Stack Web Development", instructor: "Chris Patel", duration: "16 weeks", level: "Intermediate", rating: 4.9, students: "45,200", price: "$99" },
      { id: 2, title: "Machine Learning with Python", instructor: "Dr. Aisha Khan", duration: "12 weeks", level: "Advanced", rating: 4.9, students: "38,400", price: "$129" },
      { id: 3, title: "AWS Cloud Practitioner", instructor: "David Nguyen", duration: "8 weeks", level: "Beginner", rating: 4.8, students: "27,900", price: "$79" },
      { id: 4, title: "React & Next.js Pro", instructor: "Olivia Stone", duration: "10 weeks", level: "Intermediate", rating: 4.9, students: "33,600", price: "$89" },
    ],
  },
  {
    id: 5,
    slug: "engineering",
    name: "Engineering",
    description: "Mechanical, Civil, Electrical, Robotics",
    longDescription:
      "Design, build, and innovate. Explore mechanical, civil, electrical engineering, and robotics with practical project-based learning.",
    courses: "110+ Courses",
    icon: "⚙️",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=80",
    courseList: [
      { id: 1, title: "Introduction to Robotics", instructor: "Dr. Henry Ford", duration: "10 weeks", level: "Intermediate", rating: 4.8, students: "9,400", price: "$89" },
      { id: 2, title: "Structural Engineering Basics", instructor: "Prof. Lisa Chen", duration: "12 weeks", level: "Beginner", rating: 4.7, students: "7,200", price: "$69" },
      { id: 3, title: "Electrical Circuits 101", instructor: "Raj Malhotra", duration: "8 weeks", level: "Beginner", rating: 4.6, students: "11,800", price: "$59" },
      { id: 4, title: "CAD with SolidWorks", instructor: "Maria Lopez", duration: "6 weeks", level: "Intermediate", rating: 4.9, students: "14,500", price: "$79" },
    ],
  },
  {
    id: 6,
    slug: "medical-health",
    name: "Medical & Health",
    description: "Medicine, Nursing, Pharmacy, Nutrition",
    longDescription:
      "Make a difference in healthcare. Learn from medical professionals about anatomy, nursing, pharmacology, and modern nutrition science.",
    courses: "85+ Courses",
    icon: "🩺",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    courseList: [
      { id: 1, title: "Human Anatomy & Physiology", instructor: "Dr. Rachel Adams", duration: "12 weeks", level: "Beginner", rating: 4.9, students: "16,300", price: "$79" },
      { id: 2, title: "Nursing Fundamentals", instructor: "Sarah Mitchell, RN", duration: "10 weeks", level: "Beginner", rating: 4.8, students: "9,750", price: "$69" },
      { id: 3, title: "Clinical Pharmacology", instructor: "Dr. John Park", duration: "8 weeks", level: "Advanced", rating: 4.7, students: "5,200", price: "$99" },
      { id: 4, title: "Nutrition & Wellness", instructor: "Emma Foster", duration: "6 weeks", level: "Beginner", rating: 4.8, students: "21,400", price: "$49" },
    ],
  },
  {
    id: 7,
    slug: "design-creative",
    name: "Design & Creative",
    description: "UI/UX, Graphic, Animation, Photography",
    longDescription:
      "Unleash your creativity. Master design tools, typography, animation, and photography with hands-on projects and expert mentorship.",
    courses: "75+ Courses",
    icon: "🖌️",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b8?auto=format&fit=crop&w=1200&q=80",
    courseList: [
      { id: 1, title: "UI/UX Design with Figma", instructor: "Nina Park", duration: "8 weeks", level: "Beginner", rating: 4.9, students: "28,500", price: "$79" },
      { id: 2, title: "Adobe Photoshop Mastery", instructor: "Carlos Diaz", duration: "10 weeks", level: "Intermediate", rating: 4.8, students: "19,200", price: "$69" },
      { id: 3, title: "Motion Graphics & After Effects", instructor: "Tom Becker", duration: "12 weeks", level: "Advanced", rating: 4.9, students: "10,800", price: "$99" },
      { id: 4, title: "Photography Fundamentals", instructor: "Hannah Wells", duration: "6 weeks", level: "Beginner", rating: 4.7, students: "24,100", price: "$59" },
    ],
  },
  {
    id: 8,
    slug: "language-literature",
    name: "Language & Literature",
    description: "English, Spanish, French, Linguistics",
    longDescription:
      "Connect with the world through language. Learn English, Spanish, French and explore linguistics with immersive lessons and native speakers.",
    courses: "60+ Courses",
    icon: "📚",
    image:
      "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=1200&q=80",
    courseList: [
      { id: 1, title: "Spoken English Mastery", instructor: "James Walker", duration: "10 weeks", level: "Beginner", rating: 4.8, students: "42,300", price: "$49" },
      { id: 2, title: "Spanish for Travelers", instructor: "Isabella Cruz", duration: "6 weeks", level: "Beginner", rating: 4.9, students: "18,700", price: "$39" },
      { id: 3, title: "French Conversation Practice", instructor: "Pierre Laurent", duration: "8 weeks", level: "Intermediate", rating: 4.7, students: "11,500", price: "$59" },
      { id: 4, title: "Introduction to Linguistics", instructor: "Dr. Anya Volkov", duration: "12 weeks", level: "Intermediate", rating: 4.6, students: "6,400", price: "$69" },
    ],
  },
];

export const getCategoryBySlug = (slug) =>
  categories.find((c) => c.slug === slug);
