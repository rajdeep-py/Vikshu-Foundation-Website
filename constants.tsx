
import { Service, BlogPost, WellWisher } from './types';

export const SERVICES: Service[] = [
  {
    id: 'open-school',
    title: 'Gyan Peeth: Bridge Schools',
    icon: '📜',
    shortDesc: 'Alternative learning centers for children left behind by formal systems.',
    fullDesc: 'Gyan Peeth (Seats of Knowledge) are our flagship rural education centers. We transform village common-rooms and temple courtyards into vibrant learning sanctuaries. Our curriculum is tailored for children who missed early schooling, focusing on rapid literacy, numeracy, and "Sanskara" (values-based education).',
    impact: 'Over 12,000 students transitioned to mainstream high schools.',
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1000&auto=format&fit=crop',
    successStats: [
      { label: 'Literacy Rate Increase', value: '65%' },
      { label: 'Rural Centers', value: '42' },
      { label: 'Volunteer Teachers', value: '150+' }
    ],
    compliments: [
      { text: "My son used to spend all day in the fields. Now he reads the newspaper to me every evening. Gyan Peeth changed our family's future.", author: "Rajesh Kumar", location: "Bhadohi" }
    ]
  },
  {
    id: 'health',
    title: 'Arogya Shala: Wellness Hubs',
    icon: '🏺',
    shortDesc: 'Holistic health institutions bridging ancient wellness and modern care.',
    fullDesc: 'Our Arogya Shalas provide a hybrid model of care. We offer primary health checkups, maternal health monitoring, and emergency response, integrated with traditional healing methods. Every center features a community herbal garden where locals learn to grow and use medicinal plants for basic ailments.',
    impact: 'Reduced maternal mortality by 22% in our operational clusters.',
    imageUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop',
    successStats: [
      { label: 'Patients Treated', value: '250k+' },
      { label: 'Mobile Medical Vans', value: '18' },
      { label: 'Safe Deliveries', value: '1,200+' }
    ],
    compliments: [
      { text: "They treat us with respect that we don't often find in big city hospitals. The herbal tea and the kind words of the doctors are half the cure.", author: "Lakshmi Devi", location: "Mirzapur" }
    ]
  },
  {
    id: 'annapurna',
    title: 'Annapurna: Holy Kitchens',
    icon: '🍲',
    shortDesc: 'Community kitchens serving nutritious, dignified meals to the hungry.',
    fullDesc: 'Based on the ancient concept of "Langars", our Annapurna kitchens provide zero-cost, high-nutrition meals. We focus on daily wage laborers, the abandoned elderly, and street children. Each meal is prepared with "Bhakti" (devotion) and served with "Maryada" (dignity).',
    impact: '2 Million meals served last year with 0% food wastage.',
    imageUrl: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1000&auto=format&fit=crop',
    successStats: [
      { label: 'Daily Meals', value: '5,500+' },
      { label: 'Food Waste', value: '0%' },
      { label: 'Villages Covered', value: '85' }
    ],
    compliments: [
      { text: "When I had no work and no money, the hot khichdi from Annapurna gave me the strength to keep looking. It tasted like my mother's cooking.", author: "Arjun Singh", location: "Varanasi Outer" }
    ]
  },
  {
    id: 'skill',
    title: 'Kushal Bharat: Artisan Guilds',
    icon: '🏺',
    shortDesc: 'Reviving dying crafts and teaching modern livelihoods.',
    fullDesc: 'We prevent the death of heritage. Our guilds teach traditional pottery, hand-weaving, and block-printing, alongside modern skills like smartphone repair and basic coding. We help artisans find global markets while staying rooted in their villages.',
    impact: 'Revived 4 traditional weaving patterns that were on the brink of extinction.',
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1000&auto=format&fit=crop',
    successStats: [
      { label: 'Artisans Trained', value: '3,200+' },
      { label: 'Average Income Jump', value: '45%' },
      { label: 'Women Entrepreneurs', value: '450' }
    ],
    compliments: [
      { text: "I learned to weave from my grandfather, but there was no market. Vikshu Foundation helped me reach buyers in Mumbai and Delhi. Now my craft lives.", author: "Mohammad Yusuf", location: "Azamgarh" }
    ]
  },
  {
    id: 'jal-seva',
    title: 'Jal Seva: Clean Water',
    icon: '💧',
    shortDesc: 'Traditional water harvesting and purification for parched lands.',
    fullDesc: 'We revive ancient "Baoris" (step-wells) and implement modern bio-sand filtration systems. Water is the essence of life, and our mission is to ensure every household has access to "Shuddha Jal" (Pure Water) without walking miles.',
    impact: 'Restored 15 ancient step-wells and installed 200 community filters.',
    imageUrl: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=1000&auto=format&fit=crop',
    successStats: [
      { label: 'Water Potable Rate', value: '98%' },
      { label: 'Step-wells Restored', value: '15' },
      { label: 'People Served', value: '120k' }
    ],
    compliments: [
      { text: "The water from our old well was poison. Vikshu cleaned it and gave us filters. Our children no longer fall sick with stomach pain.", author: "Savita Devi", location: "Chandauli" }
    ]
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: '1',
    title: 'The Resonance of the Bell',
    author: 'Guru Shivanand',
    date: 'Nov 05, 2023',
    excerpt: 'How the rhythmic sounds of our open school became the heartbeat of a once silent hamlet.',
    imageUrl: 'https://picsum.photos/seed/temple/600/400',
    category: 'Education'
  },
  {
    id: '2',
    title: 'Nourishing the Soul',
    author: 'Meera Bai',
    date: 'Oct 20, 2023',
    excerpt: 'At Annapurna Kitchen, we don’t just serve food; we serve memories of home and health.',
    imageUrl: 'https://picsum.photos/seed/food2/600/400',
    category: 'Nutrition'
  }
];

export const WELL_WISHERS: WellWisher[] = [
  {
    id: 'ww1',
    name: 'Pandit Ravi Shankar',
    role: 'Patron',
    testimonial: "To serve is to pray. Vikshu Foundation understands that service must be performed with the utmost humility and cultural sensitivity.",
    imageUrl: 'https://picsum.photos/seed/old1/100/100'
  },
  {
    id: 'ww2',
    name: 'Dr. Ishita Goyal',
    role: 'Medical Director',
    testimonial: 'Integrating modern medicine with ancient comfort is our secret. People trust us because we respect their traditions.',
    imageUrl: 'https://picsum.photos/seed/doctor1/100/100'
  }
];
