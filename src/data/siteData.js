import { Camera, PlayCircle, Music2, Pin, Sparkles, Droplets, WandSparkles, HeartPulse, SunMedium, Gem, Smile, CalendarCheck, Users } from 'lucide-react'

export const services = [
  { category: 'Facial Services', icon: Sparkles, items: ['Signature Luxury Facial','Deep Cleansing Facial','Hydrating Facial','Brightening Facial','Oxygen Facial','Anti-Aging Facial','Acne Facial','Teen Facial',"Men's Facial",'Sensitive Skin Facial'] },
  { category: 'Advanced Skin Treatments', icon: HeartPulse, items: ['Chemical Peels','Enzyme Peels','Acne Treatments','Hyperpigmentation Treatments','Skin Rejuvenation','Skin Tightening','Anti-Aging Treatments','LED Light Therapy','Microcurrent Therapy','High Frequency Treatments'] },
  { category: 'Microneedling', icon: WandSparkles, items: ['Traditional Microneedling','Collagen Induction Therapy','Microneedling for Acne Scars','Microneedling for Fine Lines','Microneedling with Serums'] },
  { category: 'Dermaplaning', icon: Gem, items: ['Full Face Dermaplaning','Dermaplaning Facial Combo'] },
  { category: 'Lash & Brow Services', icon: Smile, items: ['Brow Shaping','Brow Waxing','Brow Tinting','Brow Lamination','Lash Lift','Lash Tint'] },
  { category: 'Waxing Services', icon: SunMedium, items: ['Eyebrow Waxing','Lip Waxing','Chin Waxing','Face Waxing','Underarm Waxing','Bikini Waxing','Brazilian Wax','Full Leg Wax','Half Leg Wax','Arm Waxing'] },
  { category: 'Skin Consultations', icon: CalendarCheck, items: ['New Client Consultation','Acne Consultation','Customized Treatment Plan','Product Recommendation Consultation'] },
]

export const gallery = [
  { category: 'Acne', src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80' },
  { category: 'Anti-Aging', src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80' },
  { category: 'Brightening', src: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80' },
  { category: 'Chemical Peels', src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80' },
  { category: 'Microneedling', src: 'https://images.unsplash.com/photo-1629198716082-051d7cf7f48c?auto=format&fit=crop&w=900&q=80' },
  { category: 'Hydration', src: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=900&q=80' },
  { category: 'Acne', src: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=80' },
  { category: 'Brightening', src: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=900&q=80' },
]

export const socials = [
  { name: 'Instagram', username: '@KhalessiInTexas', url: 'https://instagram.com/khalessiintexas', icon: Camera },
  { name: 'TikTok', username: '@KhalessiInTexas', url: 'https://www.tiktok.com/@khalessiintexas', icon: Music2 },
  { name: 'Facebook', username: 'Khalessi In Texas', url: 'https://facebook.com/khalessiintexas', icon: Users },
  { name: 'YouTube', username: '@KhalessiInTexas', url: 'https://youtube.com/@khalessiintexas', icon: PlayCircle },
  { name: 'Pinterest', username: '@KhalessiInTexas', url: 'https://pinterest.com/khalessiintexas', icon: Pin },
]

export const testimonials = [
  { name: 'Amelia R.', text: 'My skin has never looked this luminous. The experience felt peaceful, elevated, and deeply personalized.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80' },
  { name: 'Jordan M.', text: 'Professional, clean, and luxurious. My acne plan gave me real confidence again.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80' },
  { name: 'Sofia L.', text: 'The anti-aging facial was amazing. My skin looked lifted, hydrated, and camera-ready.', img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=80' },
]
