  import Course1 from '../assets/Course1.avif';
    import Course2 from '../assets/Course2.avif';
    import Course3 from '../assets/Course3.avif';
    import Course4 from '../assets/Course4.avif';
    import Course5 from '../assets/Course5.avif';
    import Course6 from '../assets/Course6.jpeg';
    
  const coursesData = [
    {
      id: 1,
      title: "Beginner's Journey",
      level: "Beginner",
      price: "$49",
      image: Course1,
      duration: "6 weeks",
      students: "12.5K",
      rating: "4.9",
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
      ]
    },
    {
      id: 2,
      title: "Vinyasa Flow Mastery",
      level: "Intermediate",
      price: "$79",
      image: Course2,
      duration: "8 weeks",
      students: "8.2K",
      rating: "4.8",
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
      ]
    },
    {
      id: 3,
      title: "Morning Meditation",
      level: "All Levels",
      price: "$39",
      image: Course3,
      duration: "4 weeks",
      students: "15.3K",
      rating: "5",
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
      ]
    },
      {
      "id": 4,
      "title": "Power Yoga",
      "level": "Advanced",
      "price": "$89",
      "image": Course4,
      "description": "Build strength and flexibility with this athletic approach to yoga.",
      "duration": "8 weeks",
      "students": "6.8K",
      "rating": "4.7",
      "fullDescription": "Power Yoga is a dynamic and athletic form of yoga that builds strength, flexibility, and endurance. This advanced course is designed for practitioners who want to challenge themselves and take their practice to the next level. Through vigorous flowing sequences and strength-building poses, you'll develop lean muscle, improve cardiovascular health, and boost your overall fitness.",
      "whatYouLearn": [
        "Advanced power vinyasa sequences",
        "Building core and upper body strength",
        "Arm balances and complex transitions",
        "Athletic alignment and injury prevention",
        "Mental toughness and focus"
      ],
      "instructor": "James Anderson",
      "instructorBio": "Advanced yoga trainer specializing in power yoga and athletic performance",
      "schedule": "5 classes per week, 60 minutes each",
      "includes": [
        "Lifetime access to all video lessons",
        "Monthly strength challenges",
        "Progress tracking tools",
        "Community support group",
        "60-day money-back guarantee"
      ]
    },
    {
      "id": 5,
      "title": "Restorative Yoga",
      "level": "All Levels",
      "price": "$59",
      "image": Course5,
      "description": "Deep relaxation and gentle stretches for stress relief and recovery.",
      "duration": "5 weeks",
      "students": "9.1K",
      "rating": "4.9",
      "fullDescription": "Restorative Yoga is a gentle, relaxing practice that uses props and longer holds to help your body and mind recover from stress. This course is perfect for anyone looking to slow down, de-stress, and reconnect with their inner peace. Through passive poses and mindful breathing, you'll activate your parasympathetic nervous system and promote deep healing.",
      "whatYouLearn": [
        "Restorative yoga poses and prop usage",
        "Deep breathing for nervous system reset",
        "Guided meditation and body scan",
        "Stress management techniques",
        "Sleep improvement practices"
      ],
      "instructor": "Lisa Chen",
      "instructorBio": "Wellness expert specializing in stress relief and restorative practices",
      "schedule": "3 sessions per week, 45 minutes each",
      "includes": [
        "Lifetime access to video library",
        "Weekly guided meditations",
        "Stress management guides",
        "Sleep stories and relaxation tracks",
        "30-day money-back guarantee"
      ]
    },
    {
      "id": 6,
      "title": "Prenatal Yoga",
      "level": "Prenatal",
      "price": "$69",
      "image": Course6,
      "description": "Safe and nurturing practice designed for expecting mothers.",
      "duration": "10 weeks",
      "students": "4.2K",
      "rating": "4.8",
      "fullDescription": "Prenatal Yoga is specifically designed to support expecting mothers through all stages of pregnancy. This gentle and safe practice helps prepare your body for labor, relieves pregnancy discomfort, and promotes emotional well-being. Our certified instructors guide you through poses, breathing techniques, and relaxation methods that are safe for you and your baby.",
      "whatYouLearn": [
        "Safe pregnancy yoga modifications",
        "Pelvic floor strengthening exercises",
        "Labor preparation breathing techniques",
        "Managing pregnancy discomfort",
        "Postpartum recovery practices"
      ],
      "instructor": "Dr. Sarah Williams",
      "instructorBio": "Prenatal yoga specialist with 12 years of experience working with expecting mothers",
      "schedule": "2-3 classes per week, 50 minutes each",
      "includes": [
        "Lifetime access to prenatal videos",
        "Monthly Q&A with instructors",
        "Prenatal nutrition guide",
        "Labor preparation checklist",
        "Postpartum recovery program",
        "60-day money-back guarantee"
      ]
    }

  ];
  export default coursesData;