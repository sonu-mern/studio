
import React from 'react';
import { Mic2, Guitar, Music, Drum, Baby, Globe } from 'lucide-react';
import { Course, PricingPlan, Testimonial } from './types';

export const COURSES: Course[] = [
  {
    id: 'vocals',
    title: 'Vocals',
    level: 'All Levels',
    duration: '45 mins / session',
    description: 'Master your range, breath control, and stage presence with expert vocal coaches.',
    icon: <Mic2 className="w-6 h-6" />,
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 'guitar',
    title: 'Guitar',
    level: 'Beginner',
    duration: '60 mins / session',
    description: 'From acoustic basics to electric shreds. Learn chords, scales, and music theory.',
    icon: <Guitar className="w-6 h-6" />,
    color: 'from-teal-400 to-emerald-500'
  },
  {
    id: 'piano',
    title: 'Piano',
    level: 'Intermediate',
    duration: '60 mins / session',
    description: 'Classical techniques meet modern composition. Unlock the keys to harmony.',
    icon: <Music className="w-6 h-6" />,
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'drums',
    title: 'Drums',
    level: 'Advanced',
    duration: '45 mins / session',
    description: 'Find your rhythm. Training in timing, rudiments, and multiple genres.',
    icon: <Drum className="w-6 h-6" />,
    color: 'from-purple-500 to-violet-600'
  },
  {
    id: 'kids',
    title: 'Kids Program',
    level: 'Beginner',
    duration: '30 mins / session',
    description: 'A fun, interactive introduction to music for young stars aged 5-12.',
    icon: <Baby className="w-6 h-6" />,
    color: 'from-orange-400 to-red-500'
  },
  {
    id: 'online',
    title: 'Online Classes',
    level: 'All Levels',
    duration: 'Varied',
    description: 'Learn from the comfort of your home with our high-definition virtual studio.',
    icon: <Globe className="w-6 h-6" />,
    color: 'from-cyan-400 to-blue-400'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic Learner',
    monthlyPrice: 4999,
    yearlyPrice: 49999,
    features: ['1 Class per week', 'Practice room access', 'Basic theory materials', 'Student portal']
  },
  {
    id: 'pro',
    name: 'Pro Performer',
    monthlyPrice: 9999,
    yearlyPrice: 99999,
    features: ['3 Classes per week', 'Unlimited room access', 'Masterclass sessions', '10% Studio discount', 'Performance recording'],
    isPopular: true
  },
  {
    id: 'family',
    name: 'Family Pack',
    monthlyPrice: 15999,
    yearlyPrice: 159999,
    features: ['Shared among 3 members', 'Group theory classes', 'Priority scheduling', 'Quarterly performance']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Vocal Student',
    content: 'The mentors at Soulfull transformed my confidence. I went from singing in my shower to performing live on stage!',
    image: 'https://picsum.photos/seed/sarah/200/200'
  },
  {
    id: '2',
    name: 'Marcus Chen',
    role: 'Drummer',
    content: 'The studio equipment is top-notch. I booked a session for my band and the acoustics were better than any other place in the city.',
    image: 'https://picsum.photos/seed/marcus/200/200'
  },
  {
    id: '3',
    name: 'Emily Watson',
    role: 'Parent',
    content: 'My 7-year-old loves the Kids Program. The teachers are so patient and make learning piano a game.',
    image: 'https://picsum.photos/seed/emily/200/200'
  }
];
