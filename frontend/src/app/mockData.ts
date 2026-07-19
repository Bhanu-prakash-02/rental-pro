export interface Review {
  id: number;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
  reply?: string;
}

export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  type: string;
  location: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  rating: number;
  image: string;
  gallery: string[];
  amenities: string[];
  ownerName: string;
  ownerAvatar: string;
  ownerPhone: string;
  verified: boolean;
  reviews: Review[];
}

export interface City {
  name: string;
  count: number;
  avgRent: number;
  image: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  summary: string;
}

export const mockProperties: Property[] = [
  {
    id: 1,
    title: "Aura Luxury Modern Villa",
    description: "Experience high-end living in this architecturally outstanding smart villa. Boasting panoramic valley views, an infinity heated pool, and bespoke Italian furniture, it offers the ultimate luxury escape.",
    price: 8500,
    type: "🏡 Villa",
    location: "Banjara Hills, Hyderabad",
    city: "Hyderabad",
    bedrooms: 5,
    bathrooms: 6,
    area: 6800,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Swimming Pool", "Garden", "Gym", "WiFi", "Air Conditioning", "CCTV", "Power Backup", "Security", "Furnished"],
    ownerName: "Alexander Vance",
    ownerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    ownerPhone: "+91 98765 43210",
    verified: true,
    reviews: [
      {
        id: 1,
        userName: "Sophia Loren",
        userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
        rating: 5,
        comment: "Absolutely gorgeous estate! The automated systems are intuitive and the host was stellar.",
        date: "2026-06-15",
        reply: "Thank you Sophia! It was a pleasure hosting you."
      }
    ]
  },
  {
    id: 2,
    title: "Urban Skyline Penthouse",
    description: "Perched high above the city, this magnificent split-level penthouse offers floor-to-ceiling glass windows, a private outdoor spa tub, and dual private elevator access directly into the living space.",
    price: 6200,
    type: "🏙 Penthouse",
    location: "Koramangala, Bangalore",
    city: "Bangalore",
    bedrooms: 3,
    bathrooms: 4,
    area: 4200,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Balcony", "Parking", "WiFi", "Air Conditioning", "Lift", "Security", "CCTV", "Furnished"],
    ownerName: "Marcus Sterling",
    ownerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    ownerPhone: "+91 99887 76655",
    verified: true,
    reviews: [
      {
        id: 2,
        userName: "David Kim",
        userAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80",
        rating: 4,
        comment: "Breathtaking views. Location is central. Elevator was slightly slow one afternoon but overall top tier.",
        date: "2026-07-02"
      }
    ]
  },
  {
    id: 3,
    title: "The Grandeur Banquet Hall",
    description: "A prestigious and fully air-conditioned celebration hall designed for grand weddings and events. Featuring beautiful crystal chandeliers, custom LED lighting, and premium banquet dining seating.",
    price: 15000,
    type: "💒 Marriage Hall",
    location: "Worli Sea Face, Mumbai",
    city: "Mumbai",
    bedrooms: 0,
    bathrooms: 8,
    area: 12000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Parking", "Air Conditioning", "Power Backup", "CCTV", "Security", "Garden"],
    ownerName: "Rohan Singhania",
    ownerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    ownerPhone: "+91 97766 55443",
    verified: true,
    reviews: []
  },
  {
    id: 4,
    title: "Minimalist Loft Studio",
    description: "Ideal for creative professionals. This high-ceiling industrial loft features concrete floors, brick accent walls, smart appliances, and a beautiful workspace optimized for remote workers.",
    price: 1800,
    type: "🎬 Studio Rooms",
    location: "Hauz Khas, Delhi",
    city: "Delhi",
    bedrooms: 1,
    bathrooms: 1,
    area: 950,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672011032-020b109e668e?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Kitchen", "WiFi", "Air Conditioning", "Pet Friendly", "Furnished"],
    ownerName: "Sarah Jenkins",
    ownerAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    ownerPhone: "+91 95544 33221",
    verified: false,
    reviews: []
  },
  {
    id: 5,
    title: "The Oasis Farm House",
    description: "Unplug and reconnect with nature. This beautiful estate features expansive organic lawns, private fruit orchards, a rustic brick gazebo, and custom outdoor barbeque firepits.",
    price: 4500,
    type: "🌾 Farm Houses",
    location: "ECR, Chennai",
    city: "Chennai",
    bedrooms: 4,
    bathrooms: 4,
    area: 7500,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Garden", "Swimming Pool", "Parking", "WiFi", "Power Backup", "Pet Friendly"],
    ownerName: "Vikram Reddy",
    ownerAvatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=150&q=80",
    ownerPhone: "+91 94433 22110",
    verified: true,
    reviews: []
  },
  {
    id: 6,
    title: "Verve Oceanfront Beach Villa",
    description: "Awake to the sound of ocean waves. This contemporary glass beachfront villa gives direct sand pathway access, private sun decks, and premium outdoor lounging zones.",
    price: 9200,
    type: "🏖 Holiday Homes",
    location: "Candolim, Goa",
    city: "Goa",
    bedrooms: 4,
    bathrooms: 5,
    area: 5000,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Swimming Pool", "Garden", "Balcony", "WiFi", "Air Conditioning", "Security", "CCTV", "Furnished"],
    ownerName: "Clara D'Souza",
    ownerAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    ownerPhone: "+91 93322 11009",
    verified: true,
    reviews: []
  },
  {
    id: 7,
    title: "Apex Corporate Headquarters",
    description: "Premium state-of-the-art office spaces in a high-rise technology park. Complete with glass boardrooms, modular workspaces, ultra-fast fiber net, and dynamic collaborative cafeterias.",
    price: 18000,
    type: "🏢 Commercial Spaces",
    location: "Hitec City, Hyderabad",
    city: "Hyderabad",
    bedrooms: 0,
    bathrooms: 10,
    area: 15000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Parking", "WiFi", "Air Conditioning", "Power Backup", "Lift", "CCTV", "Security"],
    ownerName: "TechHub Properties",
    ownerAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&q=80",
    ownerPhone: "+91 92211 00998",
    verified: true,
    reviews: []
  },
  {
    id: 8,
    title: "Prestige Executive Apartments",
    description: "Centrally located luxury apartment with a modular kitchen, private utility area, ambient LED light panels, and round-the-clock water and power supplies.",
    price: 3200,
    type: "🏢 Apartments",
    location: "Kalyani Nagar, Pune",
    city: "Pune",
    bedrooms: 2,
    bathrooms: 2,
    area: 1450,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
    ],
    amenities: ["Kitchen", "Balcony", "Parking", "WiFi", "Air Conditioning", "Lift", "Security", "CCTV", "Semi Furnished"],
    ownerName: "Meera Nair",
    ownerAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    ownerPhone: "+91 91100 99887",
    verified: false,
    reviews: []
  }
];

export const mockCities: City[] = [
  { name: "Hyderabad", count: 245, avgRent: 4200, image: "https://images.unsplash.com/photo-1605007493699-af65834f8a00?auto=format&fit=crop&w=400&q=80" },
  { name: "Bangalore", count: 382, avgRent: 4800, image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=400&q=80" },
  { name: "Mumbai", count: 412, avgRent: 7500, image: "https://images.unsplash.com/photo-1570168007244-2370413b41d4?auto=format&fit=crop&w=400&q=80" },
  { name: "Delhi", count: 289, avgRent: 3900, image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=400&q=80" },
  { name: "Goa", count: 120, avgRent: 5500, image: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=400&q=80" },
  { name: "Pune", count: 195, avgRent: 3100, image: "https://images.unsplash.com/photo-1601961405399-801fb1f34581?auto=format&fit=crop&w=400&q=80" }
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: 1,
    title: "10 Crucial Things to Inspect Before Renting a Luxury Villa",
    category: "Rental Tips",
    date: "July 12, 2026",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    summary: "Renting a high-end estate requires more than just checking the number of beds. Read our complete checklist on structural design, sound systems, and automation panels."
  },
  {
    id: 2,
    title: "How Glassmorphic Finishes are Taking Over Penthouse Interior Styling",
    category: "Interior Design",
    date: "June 28, 2026",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
    summary: "Discover how designers combine translucent screens, metallic frames, and dynamic lighting to construct gorgeous modern, expansive residential lofts."
  },
  {
    id: 3,
    title: "Understanding High-Yield Property Investment in Tier 1 Indian Cities",
    category: "Investment Tips",
    date: "May 15, 2026",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80",
    summary: "Commercial vs. luxury residential rental models. Which options produce the highest net rental yield in Hyderabad and Bangalore technology sectors?"
  }
];

export const mockFAQs: FAQ[] = [
  { id: 1, question: "How do I rent a property?", answer: "Browse properties using the search engine or quick categories, click on a listing to view detailed information, pick your rental dates, and click 'Book Property'. Fill in the required credentials and complete the payment simulation to secure the property." },
  { id: 2, question: "How do I list my property?", answer: "Create an account as a Property Owner, navigate to your Owner Dashboard, and click 'Add Property'. Input descriptions, load images, select options for amenities, pricing, and location, and save. Our admin panel will verify and launch the listing instantly." },
  { id: 3, question: "Is booking secure?", answer: "Yes. RentEase Pro leverages advanced end-to-end JWT authorization tokens for authentication, CSRF protections, and processes mock transactions securely through simulated Stripe/Razorpay integrations." },
  { id: 4, question: "Can I cancel bookings?", answer: "Yes, you can cancel any pending or confirmed booking from your Tenant Dashboard. Cancellations are subject to the property owner's custom cancellation window details." },
  { id: 5, question: "How do refunds work?", answer: "Upon cancellation approval, refunds are computed instantly and processed back to your original payment method (simulated credit card/UPI) within 3-5 business days." },
  { id: 6, question: "How do I contact the property owner?", answer: "Each property details page includes a 'Chat with Owner' button. This opens a direct, simulated real-time messaging widget where you can talk to the owner directly." },
  { id: 7, question: "Can I schedule a visit?", answer: "Yes, on the details page there is a 'Schedule Visit' option. Pick a date and time slot, and the owner will receive a request which they can approve or reschedule on their dashboard." },
  { id: 8, question: "How are properties verified?", answer: "Our agents perform on-site audits, title validation checkups, and verification of pictures to ensure absolute listing trust. Verified listings show a blue badge." },
  { id: 9, question: "Do you support online payments?", answer: "Yes. We support cards, net banking, UPI, and digital wallet payment simulations, integrating options for Stripe and Razorpay flows." },
  { id: 10, question: "Can I rent properties on a monthly basis?", answer: "Yes! Villas, apartments, and studios support flexible monthly rental agreements. Pricing can be filtered by month on search controls." },
  { id: 11, question: "Can I rent properties on a yearly basis?", answer: "Yes, we support long-term residential and commercial leases. Digital rental agreement signing is available directly within the tenant dashboard." },
  { id: 12, question: "Can I book marriage halls on RentEase Pro?", answer: "Yes! Marriage halls and commercial banquet spaces can be booked on a daily or hourly basis with booking calendars." },
  { id: 13, question: "How can I report a maintenance issue?", answer: "Log into the Tenant Dashboard, select 'Maintenance Requests', click 'Raise Ticket', select your property, describe the issue, set priority, and submit. The owner will be notified." },
  { id: 14, question: "How do maintenance requests work?", answer: "Once raised, the owner can update the status to 'In Progress', write comments, and close the ticket after scheduling repairs." },
  { id: 15, question: "Can I save favorite properties?", answer: "Yes! Simply click the heart icon on any property card to save it to your Favorites list, which is accessible in your Tenant Dashboard." },
  { id: 16, question: "Can I compare properties?", answer: "Yes. Use the compare button on property cards to select up to 3 listings and check their specifications side-by-side." },
  { id: 17, question: "Can I upload property tour videos?", answer: "Owners can link high-quality walkthrough tours or upload direct MP4 files during property listing creation." },
  { id: 18, question: "How do I become an owner?", answer: "Register an account and select the role 'Property Owner'. Your dashboard will automatically switch to the property analytics panel." },
  { id: 19, question: "How does AI recommendation work?", answer: "Our engine reviews your browsing patterns, budget parameters, and location history to surface the most relevant luxury listings automatically." },
  { id: 20, question: "How can I contact customer support?", answer: "Submit a message via our Contact Page, start a live support chat from your dashboard, or call our 24/7 hotline at support@rentease.com." }
];
