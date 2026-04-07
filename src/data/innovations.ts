export interface Innovation {
  id: number;
  type: 'sale' | 'investment';
  title: string;
  category: string;
  description: string;
  fullDescription: string;
  price?: number;
  target?: number;
  raised?: number;
  equity?: string;
  owner: string;
  innovatorName: string;
  country: string;
  tags: string[];
  img: string;
  isVerified: boolean;
}

export const innovations: Innovation[] = [
  {
    id: 1,
    type: 'sale',
    title: "Smart Irrigation Algorithm",
    category: "agritech",
    innovatorName: "Samuel Kato",
    country: "Uganda",
    description: "A proprietary AI-driven algorithm that reduces water consumption by 40% using real-time soil moisture data.",
    fullDescription: "This Smart Irrigation Algorithm uses advanced machine learning models to analyze soil moisture, weather forecasts, and crop-specific water needs. It has been tested in various climatic conditions in East Africa and has shown a consistent 40% reduction in water usage while increasing crop yields by 15%. The IP includes the source code, training datasets, and integration documentation for major IoT hardware platforms.",
    price: 12000,
    owner: "GreenTech Labs",
    tags: ["IP for Sale", "Software"],
    img: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&q=80&w=400&h=250",
    isVerified: true
  },
  {
    id: 2,
    type: 'investment',
    title: "SolarPay Micro-Grid",
    category: "cleantech",
    innovatorName: "Amina Juma",
    country: "Tanzania",
    description: "Seeking seed investment for a decentralized solar grid system for rural communities in Sub-Saharan Africa.",
    fullDescription: "SolarPay is a modular, pay-as-you-go solar micro-grid solution designed for off-grid rural communities. Our proprietary smart meters allow users to pay for electricity via mobile money. We have successfully completed a pilot project serving 500 households and are now seeking investment to scale to 5,000 households across Tanzania and Kenya. The investment will be used for hardware procurement and expanding our field operations team.",
    target: 250000,
    raised: 145000,
    equity: "15%",
    owner: "SolarPay Africa",
    tags: ["Seeking Investment", "Infrastructure"],
    img: "https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=400&h=250",
    isVerified: true
  },
  {
    id: 3,
    type: 'sale',
    title: "Blockchain Identity Protocol",
    category: "fintech",
    innovatorName: "Liam O'Connor",
    country: "Ireland",
    description: "A fully developed, audited blockchain protocol for secure digital identity verification in emerging markets.",
    fullDescription: "This protocol provides a decentralized framework for digital identity, specifically optimized for regions with low connectivity. It uses zero-knowledge proofs to ensure privacy while allowing for robust KYC/AML compliance. The protocol has been audited by top-tier security firms and is ready for integration into banking or government systems. Sale includes all smart contract code, whitepaper, and 12 months of technical support.",
    price: 45000,
    owner: "IdentityBlock",
    tags: ["Full IP", "Audited"],
    img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=400&h=250",
    isVerified: false
  },
  {
    id: 4,
    type: 'investment',
    title: "EduStream Mobile Platform",
    category: "edtech",
    innovatorName: "Priya Sharma",
    country: "India",
    description: "Offline-first educational content delivery platform for low-bandwidth regions. Scaling to 10 new countries.",
    fullDescription: "EduStream is a mobile-first learning management system that works entirely offline. Content is synced when a connection is available, allowing students in remote areas to access high-quality video lessons and interactive quizzes. We currently have 50,000 active users in India and are seeking investment to localize content for 10 new markets in Southeast Asia and Africa. The platform includes a robust analytics dashboard for teachers and parents.",
    target: 100000,
    raised: 30000,
    equity: "10%",
    owner: "EduStream Global",
    tags: ["Scaling", "Impact"],
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400&h=250",
    isVerified: true
  },
  {
    id: 5,
    type: 'sale',
    title: "Tele-Health Diagnostic Kit",
    category: "healthtech",
    innovatorName: "Jean-Luc Dubois",
    country: "France",
    description: "Prototype and design patents for a low-cost, portable diagnostic kit that syncs with mobile devices.",
    fullDescription: "This diagnostic kit allows for rapid testing of common infectious diseases in the field. It consists of a reusable electronic reader and low-cost disposable test strips. Data is automatically synced to a secure cloud platform via a smartphone app, enabling remote consultation with doctors. The sale includes all hardware design files (CAD), firmware source code, mobile app source code, and granted patents in the EU and US.",
    price: 8500,
    owner: "MediLink Innovators",
    tags: ["Patent Pending", "Hardware"],
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400&h=250",
    isVerified: false
  },
  {
    id: 6,
    type: 'investment',
    title: "Waste-to-Wealth Biofuel",
    category: "cleantech",
    innovatorName: "Zainab Abdi",
    country: "Nigeria",
    description: "Converting municipal organic waste into high-efficiency biofuel for industrial cooking. Series A round.",
    fullDescription: "BioWealth Systems has developed a proprietary thermochemical process to convert organic waste into a clean-burning, high-energy liquid biofuel. Our process is 30% more efficient than traditional biogas methods. We currently operate a pilot plant in Lagos and are seeking Series A investment to build our first industrial-scale facility. The project addresses both waste management challenges and the need for clean industrial energy.",
    target: 500000,
    raised: 420000,
    equity: "8%",
    owner: "BioWealth Systems",
    tags: ["Series A", "Circular Economy"],
    img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400&h=250",
    isVerified: true
  }
];
