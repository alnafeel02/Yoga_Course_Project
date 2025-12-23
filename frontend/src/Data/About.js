import About5 from '../assets/About5.jpg';
import About2 from '../assets/About2.avif';
import About3 from '../assets/About3.avif';
import About4 from '../assets/About4.avif';

import { Leaf, Clock, Heart, Users, Award, Headphones } from 'lucide-react';

   const featuresData = [
    {
      id: 1,
      icon: Leaf,
      title: "Expert Instructors",
      description: "Learn from certified yoga teachers with years of experience and passion."
    },
    {
      id: 2,
      icon: Clock,
      title: "Flexible Schedule",
      description: "Practice anytime, anywhere. Access classes on-demand at your convenience."
    },
    {
      id: 3,
      icon: Heart,
      title: "Holistic Approach",
      description: "Balance mind, body, and spirit with our comprehensive wellness programs."
    },
    {
      id: 4,
      icon: Users,
      title: "Supportive Community",
      description: "Join a vibrant community of practitioners supporting each other's journey."
    },
    {
      id: 5,
      icon: Award,
      title: "Certifications",
      description: "Earn recognized certificates upon completing our professional courses."
    },
    {
      id: 6,
      icon: Headphones,
      title: "24/7 Support",
      description: "Get help whenever you need it with our dedicated support team."
    }
  ];

  const imagesData = [
    {
      id: 1,
      src: About5,
      className: "row-span-2 rounded-3xl"
    },
    {
      id: 2,
      src: About2,
      className: "rounded-3xl"
    },
    {
      id: 3,
      src: About3,
      className: "rounded-3xl"
    },
    {
      id: 4,
      src: About4,
      className: "rounded-3xl"
    }
  ];
    export { featuresData, imagesData };