require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('../models/Course');

console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Defined' : 'Undefined');

const courses = [
  {
    title: "Beginner's Journey",
    level: "Beginner",
    price: "$49",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    duration: "6 weeks",
    students: "12.5K",
    rating: "4.9",
    description: "Start your yoga practice with foundational poses and breathing techniques.",
    fullDescription: "This comprehensive beginner course is designed for those taking their first steps into the world of yoga. You'll learn foundational poses, proper breathing techniques, and how to build a sustainable practice. Our expert instructors will guide you through every movement, ensuring you understand proper alignment and can modify poses to suit your body.",
    whatYouLearn: [
      "Basic yoga poses and alignment",
      "Pranayama (breathing techniques)",
      "Meditation for beginners",
      "How to build a daily practice",
      "Understanding yoga philosophy"
    ],
    instructor: "Sarah Mitchell",
    instructorBio: "Certified yoga instructor with 10+ years of experience",
    schedule: "3 classes per week, 45 minutes each",
    includes: [
      "Lifetime access to video lessons",
      "Weekly live Q&A sessions",
      "Printable yoga guides",
      "Community forum access",
      "30-day money-back guarantee"
    ],
    status: "Active"
  },
  {
    title: "Vinyasa Flow Mastery",
    level: "Intermediate",
    price: "$79",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    duration: "8 weeks",
    students: "8.2K",
    rating: "4.8",
    description: "Flow through sequences and synchronize breath with movement.",
    fullDescription: "Master the art of flowing yoga sequences in this intermediate course. Learn how to move fluidly from one pose to another, synchronizing your breath with movement. This course builds on fundamental yoga knowledge and introduces more challenging variations.",
    whatYouLearn: [
      "Vinyasa flow sequences",
      "Advanced breathing techniques",
      "Arm balances and inversions",
      "Injury prevention",
      "Teaching sequences"
    ],
    instructor: "Michael Chen",
    instructorBio: "Advanced yoga trainer with specialty in vinyasa flow",
    schedule: "4 classes per week, 60 minutes each",
    includes: [
      "Lifetime access to video lessons",
      "Monthly live workshops",
      "Pose progression guides",
      "Community forum access",
      "60-day money-back guarantee"
    ],
    status: "Active"
  },
  {
    title: "Morning Meditation",
    level: "All Levels",
    price: "$39",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    duration: "4 weeks",
    students: "15.3K",
    rating: "5",
    description: "Guided meditation sessions to start your day with clarity.",
    fullDescription: "Begin each day with peace and clarity through guided meditation. This course offers a variety of meditation techniques suitable for all levels. Whether you're a beginner or experienced practitioner, you'll find sessions that resonate with you.",
    whatYouLearn: [
      "Mindfulness meditation",
      "Loving-kindness practice",
      "Body scan meditation",
      "Visualization techniques",
      "Creating a meditation routine"
    ],
    instructor: "Emma Rodriguez",
    instructorBio: "Meditation expert with 15 years of practice",
    schedule: "Daily guided sessions, 15-30 minutes",
    includes: [
      "Lifetime access to all meditations",
      "Mobile app for offline access",
      "Meditation tracking",
      "Bonus sleep meditations",
      "Lifetime updates"
    ],
    status: "Active"
  },
  {
    title: "Power Yoga",
    level: "Advanced",
    price: "$89",
    image: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=800&q=80",
    description: "Build strength and flexibility with this athletic approach to yoga.",
    duration: "8 weeks",
    students: "6.8K",
    rating: "4.7",
    fullDescription: "Power Yoga is a dynamic and athletic form of yoga that builds strength, flexibility, and endurance. This advanced course is designed for practitioners who want to challenge themselves and take their practice to the next level.",
    whatYouLearn: [
      "Advanced power vinyasa sequences",
      "Building core and upper body strength",
      "Arm balances and complex transitions",
      "Athletic alignment and injury prevention",
      "Mental toughness and focus"
    ],
    instructor: "James Anderson",
    instructorBio: "Advanced yoga trainer specializing in power yoga and athletic performance",
    schedule: "5 classes per week, 60 minutes each",
    includes: [
      "Lifetime access to all video lessons",
      "Monthly strength challenges",
      "Progress tracking tools",
      "Community support group",
      "60-day money-back guarantee"
    ],
    status: "Active"
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');
    
    // Clear existing courses (uncomment if you want to wipe before seed)
    // await Course.deleteMany({});
    // console.log('Cleared existing courses');

    await Course.insertMany(courses);
    console.log('Successfully seeded database with courses');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
