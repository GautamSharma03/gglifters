export const categories = [
  {
    id: 'forklifts',
    name: 'Forklifts',
    description: 'Diesel, Electric & LPG forklifts for every lifting need',
    icon: 'Forklift',
    count: 12,
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop',
    color: 'from-orange-500 to-red-600'
  },
  {
    id: 'stackers',
    name: 'Stackers',
    description: 'Manual & electric pallet stackers for warehouse operations',
    icon: 'Layers',
    count: 8,
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&h=400&fit=crop',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'cranes',
    name: 'Cranes',
    description: 'Mobile, tower & overhead cranes for heavy lifting',
    icon: 'Construction',
    count: 6,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop',
    color: 'from-yellow-500 to-amber-600'
  },
  {
    id: 'attachments',
    name: 'Attachments & Parts',
    description: 'Forklift attachments, spare parts & accessories',
    icon: 'Wrench',
    count: 15,
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
    color: 'from-emerald-500 to-teal-600'
  }
];

export const products = [
  // FORKLIFTS
  {
    id: 1,
    name: "3 Ton Diesel Forklift",
    category: "forklifts",
    brand: "Godrej",
    capacity: "3 Tons",
    liftHeight: "4.5 Meters",
    power: "Diesel",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    description: "Heavy-duty diesel forklift ideal for warehouses and outdoor logistics operations.",
    features: ["Side Shift", "Cabin AC", "Solid Tyres", "ISUZU Engine"],
    price: "₹8,50,000",
    badge: "Best Seller",
    condition: "New"
  },
  {
    id: 2,
    name: "2 Ton Electric Forklift",
    category: "forklifts",
    brand: "Toyota",
    capacity: "2 Tons",
    liftHeight: "4.0 Meters",
    power: "Electric",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&h=400&fit=crop",
    description: "Zero-emission electric forklift perfect for indoor warehouse operations.",
    features: ["AC Motor", "Regenerative Braking", "LCD Display", "Side Shift"],
    price: "₹12,00,000",
    badge: "Eco Friendly",
    condition: "New"
  },
  {
    id: 3,
    name: "5 Ton Diesel Forklift",
    category: "forklifts",
    brand: "ACE",
    capacity: "5 Tons",
    liftHeight: "6.0 Meters",
    power: "Diesel",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop",
    description: "High-capacity diesel forklift for heavy industrial and construction applications.",
    features: ["Turbo Engine", "Hydraulic Fork Positioner", "Cabin Heater", "LED Lights"],
    price: "₹15,50,000",
    badge: "Heavy Duty",
    condition: "New"
  },
  {
    id: 4,
    name: "1.5 Ton LPG Forklift",
    category: "forklifts",
    brand: "Linde",
    capacity: "1.5 Tons",
    liftHeight: "3.5 Meters",
    power: "LPG",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    description: "Compact LPG forklift with excellent maneuverability for tight spaces.",
    features: ["Dual Fuel", "Compact Design", "Low Maintenance", "Quick Start"],
    price: "₹6,80,000",
    badge: null,
    condition: "New"
  },
  {
    id: 5,
    name: "7 Ton Rough Terrain Forklift",
    category: "forklifts",
    brand: "Manitou",
    capacity: "7 Tons",
    liftHeight: "5.5 Meters",
    power: "Diesel",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop",
    description: "All-terrain forklift designed for construction sites and rough surfaces.",
    features: ["4WD", "Differential Lock", "Rough Terrain Tyres", "High Ground Clearance"],
    price: "₹22,00,000",
    badge: "Premium",
    condition: "New"
  },
  {
    id: 6,
    name: "3.5 Ton Reach Truck",
    category: "forklifts",
    brand: "Jungheinrich",
    capacity: "3.5 Tons",
    liftHeight: "8.0 Meters",
    power: "Electric",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=400&fit=crop",
    description: "High-reach electric forklift for tall warehouse racking systems.",
    features: ["360° Visibility", "Mast Tilting", "Cushion Tyres", "Energy Recovery"],
    price: "₹18,50,000",
    badge: "High Reach",
    condition: "New"
  },

  // STACKERS
  {
    id: 7,
    name: "1.5 Ton Full Electric Stacker",
    category: "stackers",
    brand: "Noblelift",
    capacity: "1.5 Tons",
    liftHeight: "3.5 Meters",
    power: "Electric",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    description: "Fully electric walk-behind stacker for efficient pallet stacking.",
    features: ["Curtis Controller", "Emergency Stop", "Battery Indicator", "Adjustable Forks"],
    price: "₹2,80,000",
    badge: "Popular",
    condition: "New"
  },
  {
    id: 8,
    name: "2 Ton Semi-Electric Stacker",
    category: "stackers",
    brand: "Godrej",
    capacity: "2 Tons",
    liftHeight: "3.0 Meters",
    power: "Semi-Electric",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&h=400&fit=crop",
    description: "Semi-electric stacker combining manual movement with electric lifting.",
    features: ["Manual Drive", "Electric Lift", "Overload Protection", "Polyurethane Wheels"],
    price: "₹1,85,000",
    badge: null,
    condition: "New"
  },
  {
    id: 9,
    name: "1 Ton Manual Hand Stacker",
    category: "stackers",
    brand: "Generic",
    capacity: "1 Ton",
    liftHeight: "1.6 Meters",
    power: "Manual",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    description: "Economical manual stacker for light-duty stacking operations.",
    features: ["Foot Pedal", "Hydraulic Pump", "Adjustable Straddle", "Easy Maneuver"],
    price: "₹45,000",
    badge: "Budget Friendly",
    condition: "New"
  },
  {
    id: 10,
    name: "1.2 Ton Rider Stacker",
    category: "stackers",
    brand: "Toyota",
    capacity: "1.2 Tons",
    liftHeight: "4.2 Meters",
    power: "Electric",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop",
    description: "Ride-on electric stacker for high-productivity warehouse operations.",
    features: ["Rider Platform", "AC Drive Motor", "Auto Height Selector", "Soft Landing"],
    price: "₹4,50,000",
    badge: "High Productivity",
    condition: "New"
  },

  // CRANES
  {
    id: 11,
    name: "25 Ton Mobile Crane",
    category: "cranes",
    brand: "ACE",
    capacity: "25 Tons",
    liftHeight: "34 Meters",
    power: "Diesel",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop",
    description: "Versatile mobile crane for construction and industrial lifting tasks.",
    features: ["Telescopic Boom", "Outriggers", "Load Moment Indicator", "Cabin AC"],
    price: "₹45,00,000",
    badge: "Best Seller",
    condition: "New"
  },
  {
    id: 12,
    name: "50 Ton All Terrain Crane",
    category: "cranes",
    brand: "XCMG",
    capacity: "50 Tons",
    liftHeight: "52 Meters",
    power: "Diesel",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop",
    description: "Heavy-duty all-terrain crane for large-scale construction projects.",
    features: ["6x6 Drive", "Multi-Axle Steering", "Auto Leveling", "Remote Control"],
    price: "₹1,25,00,000",
    badge: "Heavy Duty",
    condition: "New"
  },
  {
    id: 13,
    name: "10 Ton EOT Crane",
    category: "cranes",
    brand: "Electromech",
    capacity: "10 Tons",
    liftHeight: "12 Meters",
    power: "Electric",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop",
    description: "Electric overhead traveling crane for factory and workshop applications.",
    features: ["Double Girder", "Variable Speed", "Radio Remote", "Safety Limit Switches"],
    price: "₹18,00,000",
    badge: "Industrial",
    condition: "New"
  },

  // ATTACHMENTS
  {
    id: 14,
    name: "Paper Roll Clamp",
    category: "attachments",
    brand: "Cascade",
    capacity: "2 Tons",
    liftHeight: "N/A",
    power: "Hydraulic",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    description: "Hydraulic paper roll clamp for handling paper rolls in printing industry.",
    features: ["360° Rotation", "Pressure Control", "Soft Clamp", "Quick Coupling"],
    price: "₹3,20,000",
    badge: "Specialized",
    condition: "New"
  },
  {
    id: 15,
    name: "Forklift Fork Extensions",
    category: "attachments",
    brand: "Generic",
    capacity: "5 Tons",
    liftHeight: "N/A",
    power: "N/A",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop",
    description: "Heavy-duty fork extensions for handling oversized loads safely.",
    features: ["Steel Construction", "Safety Pin Lock", "Various Lengths", "Easy Install"],
    price: "₹18,000",
    badge: null,
    condition: "New"
  },
  {
    id: 16,
    name: "Drum Handler Attachment",
    category: "attachments",
    brand: "Meyer",
    capacity: "500 Kg",
    liftHeight: "N/A",
    power: "Hydraulic",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=600&h=400&fit=crop",
    description: "Hydraulic drum handler for safe lifting and transporting of drums.",
    features: ["Auto Grip", "Drum Rotation", "Single/Double Drum", "Corrosion Resistant"],
    price: "₹1,45,000",
    badge: "Safety First",
    condition: "New"
  },
  {
    id: 17,
    name: "Forklift Battery (48V 600Ah)",
    category: "attachments",
    brand: "Exide",
    capacity: "48V 600Ah",
    liftHeight: "N/A",
    power: "Electric",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    description: "High-capacity traction battery for electric forklifts and stackers.",
    features: ["Deep Cycle", "Low Maintenance", "Fast Charging", "2 Year Warranty"],
    price: "₹85,000",
    badge: "Essential",
    condition: "New"
  }
];

export const services = [
  {
    id: 1,
    title: "Equipment Sales",
    description: "New and refurbished forklifts, stackers, and cranes from top brands.",
    icon: "ShoppingCart",
    color: "bg-orange-500"
  },
  {
    id: 2,
    title: "Rental Services",
    description: "Short-term and long-term equipment rentals with flexible terms.",
    icon: "Clock",
    color: "bg-blue-500"
  },
  {
    id: 3,
    title: "AMC & Servicing",
    description: "Annual maintenance contracts and on-site repair services.",
    icon: "Settings",
    color: "bg-emerald-500"
  },
  {
    id: 4,
    title: "Spare Parts",
    description: "Genuine spare parts and accessories for all major brands.",
    icon: "Package",
    color: "bg-purple-500"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Rajesh Sharma",
    company: "Sharma Logistics Pvt. Ltd.",
    text: "Gourav Lifters provided us with excellent forklifts and their after-sales service is outstanding. Highly recommended!",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Patel",
    company: "Patel Warehousing Solutions",
    text: "We rented stackers for our new warehouse. The equipment was in perfect condition and the rental rates were very competitive.",
    rating: 5
  },
  {
    id: 3,
    name: "Amit Kumar",
    company: "Kumar Construction Co.",
    text: "Purchased a 25-ton mobile crane from them. Professional team, timely delivery, and excellent crane performance on site.",
    rating: 5
  }
];

export const stats = [
  { id: 1, value: "500+", label: "Equipment Sold" },
  { id: 2, value: "200+", label: "Happy Clients" },
  { id: 3, value: "15+", label: "Years Experience" },
  { id: 4, value: "24/7", label: "Support Available" }
];
