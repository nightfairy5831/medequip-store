export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  specifications: { label: string; value: string }[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export const categories: Category[] = [
  {
    id: "1",
    name: "Diagnostic Equipment",
    slug: "diagnostic",
    description: "Advanced diagnostic tools for accurate patient assessment",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&h=400&fit=crop",
    productCount: 8,
  },
  {
    id: "2",
    name: "Surgical Instruments",
    slug: "surgical",
    description: "Precision surgical instruments for medical procedures",
    image: "https://images.unsplash.com/photo-1551190822-a9ce113ac100?w=600&h=400&fit=crop",
    productCount: 6,
  },
  {
    id: "3",
    name: "Patient Monitoring",
    slug: "monitoring",
    description: "Real-time patient monitoring systems and devices",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&h=400&fit=crop",
    productCount: 5,
  },
  {
    id: "4",
    name: "Laboratory Equipment",
    slug: "laboratory",
    description: "State-of-the-art laboratory analysis equipment",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=400&fit=crop",
    productCount: 7,
  },
  {
    id: "5",
    name: "Respiratory Care",
    slug: "respiratory",
    description: "Respiratory therapy and ventilation equipment",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&h=400&fit=crop",
    productCount: 4,
  },
  {
    id: "6",
    name: "Mobility & Rehabilitation",
    slug: "mobility",
    description: "Mobility aids and rehabilitation equipment",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
    productCount: 5,
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Digital Stethoscope Pro",
    slug: "digital-stethoscope-pro",
    description: "Advanced digital stethoscope with noise cancellation and Bluetooth connectivity for crystal-clear auscultation.",
    longDescription: "The Digital Stethoscope Pro represents the next generation of acoustic diagnostics. Featuring advanced noise cancellation technology, this stethoscope delivers crystal-clear heart, lung, and bowel sounds. The integrated Bluetooth connectivity allows seamless transmission of auscultation recordings to compatible devices for further analysis and documentation. Its ergonomic design ensures comfort during extended use, while the high-sensitivity diaphragm captures even the most subtle acoustic signals.",
    price: 349.99,
    originalPrice: 429.99,
    category: "diagnostic",
    image: "https://images.unsplash.com/photo-1584308666544-ad952e4a78eb?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1584308666544-ad952e4a78eb?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=800&fit=crop",
    ],
    rating: 4.8,
    reviewCount: 124,
    inStock: true,
    featured: true,
    specifications: [
      { label: "Frequency Range", value: "20Hz - 2000Hz" },
      { label: "Battery Life", value: "12 hours" },
      { label: "Connectivity", value: "Bluetooth 5.0" },
      { label: "Weight", value: "185g" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    id: "2",
    name: "Portable Ultrasound Scanner",
    slug: "portable-ultrasound-scanner",
    description: "Compact handheld ultrasound device with high-resolution imaging for point-of-care diagnostics.",
    longDescription: "This Portable Ultrasound Scanner brings diagnostic imaging to the point of care. With high-resolution imaging capabilities in a compact, handheld form factor, healthcare providers can perform quick assessments anywhere. The device features multiple imaging modes including B-mode, M-mode, and Color Doppler, making it versatile for various clinical applications from cardiac evaluation to musculoskeletal assessment.",
    price: 2499.99,
    originalPrice: 2999.99,
    category: "diagnostic",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=800&h=800&fit=crop",
    ],
    rating: 4.9,
    reviewCount: 87,
    inStock: true,
    featured: true,
    specifications: [
      { label: "Display", value: '7" HD Touchscreen' },
      { label: "Probe Types", value: "Linear, Convex, Cardiac" },
      { label: "Battery Life", value: "4 hours" },
      { label: "Weight", value: "380g" },
      { label: "Warranty", value: "2 Years" },
    ],
  },
  {
    id: "3",
    name: "Surgical LED Headlight",
    slug: "surgical-led-headlight",
    description: "Ultra-bright LED surgical headlight with adjustable focus and lightweight ergonomic design.",
    longDescription: "The Surgical LED Headlight provides brilliant, shadow-free illumination for surgical procedures. With an ultra-bright LED source delivering up to 120,000 lux, surgeons can clearly visualize the operative field. The adjustable focus beam allows precise light concentration, while the lightweight design minimizes fatigue during long procedures. The rechargeable battery pack provides up to 8 hours of continuous use.",
    price: 599.99,
    category: "surgical",
    image: "https://images.unsplash.com/photo-1551190822-a9ce113ac100?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1551190822-a9ce113ac100?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=800&fit=crop",
    ],
    rating: 4.7,
    reviewCount: 56,
    inStock: true,
    featured: false,
    specifications: [
      { label: "Brightness", value: "120,000 lux" },
      { label: "Color Temp", value: "6000K" },
      { label: "Battery Life", value: "8 hours" },
      { label: "Weight", value: "95g" },
      { label: "Warranty", value: "2 Years" },
    ],
  },
  {
    id: "4",
    name: "Multi-Parameter Patient Monitor",
    slug: "multi-parameter-patient-monitor",
    description: "Comprehensive patient monitoring with ECG, SpO2, NIBP, temperature, and respiratory rate tracking.",
    longDescription: "The Multi-Parameter Patient Monitor provides comprehensive vital signs monitoring in a single, intuitive device. Featuring simultaneous monitoring of ECG, SpO2, NIBP, temperature, and respiratory rate, this monitor is essential for critical care, operating rooms, and emergency departments. The large, high-resolution display provides clear visibility from across the room, while customizable alarms ensure patient safety.",
    price: 3299.99,
    originalPrice: 3899.99,
    category: "monitoring",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=800&h=800&fit=crop",
    ],
    rating: 4.9,
    reviewCount: 203,
    inStock: true,
    featured: true,
    specifications: [
      { label: "Display", value: '15" Color TFT' },
      { label: "Parameters", value: "ECG, SpO2, NIBP, Temp, Resp" },
      { label: "Battery Backup", value: "4 hours" },
      { label: "Data Storage", value: "72 hours trends" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    id: "5",
    name: "Centrifuge Machine",
    slug: "centrifuge-machine",
    description: "High-speed laboratory centrifuge with variable speed control and digital timer for precise sample processing.",
    longDescription: "This high-performance Centrifuge Machine is designed for clinical and research laboratories requiring reliable sample separation. With variable speed control up to 15,000 RPM and a programmable digital timer, users can achieve precise and reproducible results. The quiet operation and safety interlock system make it ideal for routine laboratory work. Compatible with a wide range of rotor configurations for maximum versatility.",
    price: 1199.99,
    category: "laboratory",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&h=800&fit=crop",
    ],
    rating: 4.6,
    reviewCount: 89,
    inStock: true,
    featured: false,
    specifications: [
      { label: "Max Speed", value: "15,000 RPM" },
      { label: "Capacity", value: "24 x 15ml tubes" },
      { label: "Timer", value: "1-99 min" },
      { label: "Noise Level", value: "<55 dB" },
      { label: "Warranty", value: "2 Years" },
    ],
  },
  {
    id: "6",
    name: "Portable Ventilator",
    slug: "portable-ventilator",
    description: "Compact portable ventilator with multiple ventilation modes for emergency and transport use.",
    longDescription: "The Portable Ventilator is designed for emergency medical services and patient transport. It offers multiple ventilation modes including Volume Control, Pressure Control, and CPAP, making it suitable for a wide range of patient needs. The compact design and long-lasting battery ensure reliable operation during transport, while the intuitive interface allows quick setup in critical situations.",
    price: 4599.99,
    originalPrice: 5299.99,
    category: "respiratory",
    image: "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=800&h=800&fit=crop",
    ],
    rating: 4.8,
    reviewCount: 67,
    inStock: true,
    featured: true,
    specifications: [
      { label: "Modes", value: "VC, PC, CPAP, BiLevel" },
      { label: "Tidal Volume", value: "50-2000ml" },
      { label: "Battery Life", value: "10 hours" },
      { label: "Weight", value: "5.2kg" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    id: "7",
    name: "Electric Wheelchair",
    slug: "electric-wheelchair",
    description: "Foldable electric wheelchair with joystick control, long-range battery, and comfortable seating.",
    longDescription: "This Electric Wheelchair combines mobility freedom with comfort and reliability. Featuring a responsive joystick control system and powerful dual motors, it handles various terrains with ease. The foldable design allows easy transportation, while the long-range lithium battery provides up to 25km of travel on a single charge. The adjustable seating system with lumbar support ensures comfort during extended use.",
    price: 1899.99,
    originalPrice: 2299.99,
    category: "mobility",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=800&fit=crop",
    ],
    rating: 4.7,
    reviewCount: 145,
    inStock: true,
    featured: true,
    specifications: [
      { label: "Range", value: "25km per charge" },
      { label: "Max Speed", value: "8 km/h" },
      { label: "Weight Capacity", value: "150kg" },
      { label: "Chair Weight", value: "26kg" },
      { label: "Warranty", value: "2 Years" },
    ],
  },
  {
    id: "8",
    name: "Blood Pressure Monitor",
    slug: "blood-pressure-monitor",
    description: "Clinical-grade automatic blood pressure monitor with large display and memory for 120 readings.",
    longDescription: "The Clinical Blood Pressure Monitor delivers hospital-grade accuracy in a user-friendly device. The automatic inflation system and oscillometric measurement method ensure reliable readings every time. With memory storage for up to 120 readings across two users, it's perfect for tracking blood pressure trends over time. The large, backlit display makes readings easy to view in any lighting condition.",
    price: 189.99,
    category: "diagnostic",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1584308666544-ad952e4a78eb?w=800&h=800&fit=crop",
    ],
    rating: 4.5,
    reviewCount: 312,
    inStock: true,
    featured: false,
    specifications: [
      { label: "Measurement", value: "Oscillometric" },
      { label: "Memory", value: "120 readings x 2 users" },
      { label: "Cuff Size", value: "22-42cm" },
      { label: "Accuracy", value: "±3 mmHg" },
      { label: "Warranty", value: "3 Years" },
    ],
  },
  {
    id: "9",
    name: "Surgical Instrument Set",
    slug: "surgical-instrument-set",
    description: "Complete 42-piece surgical instrument set in a sterilization-ready stainless steel case.",
    longDescription: "This comprehensive 42-piece Surgical Instrument Set provides everything needed for general surgical procedures. Each instrument is precision-crafted from medical-grade stainless steel for durability and corrosion resistance. The set includes scalpels, forceps, scissors, retractors, needle holders, and clamps, all organized in a stackable sterilization-compatible case for convenient storage and autoclave processing.",
    price: 899.99,
    originalPrice: 1099.99,
    category: "surgical",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1551190822-a9ce113ac100?w=800&h=800&fit=crop",
    ],
    rating: 4.8,
    reviewCount: 98,
    inStock: true,
    featured: true,
    specifications: [
      { label: "Pieces", value: "42 instruments" },
      { label: "Material", value: "Medical-grade SS" },
      { label: "Case", value: "Autoclavable" },
      { label: "Standard", value: "ISO 13485" },
      { label: "Warranty", value: "5 Years" },
    ],
  },
  {
    id: "10",
    name: "Pulse Oximeter Pro",
    slug: "pulse-oximeter-pro",
    description: "Professional fingertip pulse oximeter with plethysmograph waveform display and perfusion index.",
    longDescription: "The Pulse Oximeter Pro delivers clinical-grade SpO2 and pulse rate measurements in a compact fingertip device. Beyond basic readings, it displays a real-time plethysmograph waveform and perfusion index for comprehensive assessment. The bright OLED display provides clear visibility, while the auto-rotation feature adjusts the display orientation. Ideal for clinical settings, home health monitoring, and EMS applications.",
    price: 79.99,
    category: "monitoring",
    image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1584308666544-ad952e4a78eb?w=800&h=800&fit=crop",
    ],
    rating: 4.6,
    reviewCount: 456,
    inStock: true,
    featured: false,
    specifications: [
      { label: "SpO2 Range", value: "0-100%" },
      { label: "Accuracy", value: "±2%" },
      { label: "Display", value: "OLED Color" },
      { label: "Battery", value: "2x AAA (30h)" },
      { label: "Warranty", value: "2 Years" },
    ],
  },
  {
    id: "11",
    name: "Laboratory Microscope",
    slug: "laboratory-microscope",
    description: "Binocular laboratory microscope with LED illumination and 40x-1000x magnification for clinical analysis.",
    longDescription: "This professional Laboratory Microscope delivers exceptional optical performance for clinical pathology and research applications. The high-quality optical system provides magnification from 40x to 1000x with outstanding clarity and color fidelity. The LED illumination system provides bright, consistent lighting with adjustable intensity, while the ergonomic design reduces operator fatigue during extended sessions.",
    price: 1599.99,
    category: "laboratory",
    image: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=800&fit=crop",
    ],
    rating: 4.7,
    reviewCount: 134,
    inStock: true,
    featured: false,
    specifications: [
      { label: "Magnification", value: "40x - 1000x" },
      { label: "Eyepieces", value: "WF10x/20" },
      { label: "Illumination", value: "LED, adjustable" },
      { label: "Head", value: "Binocular, 30° incline" },
      { label: "Warranty", value: "5 Years" },
    ],
  },
  {
    id: "12",
    name: "Nebulizer System",
    slug: "nebulizer-system",
    description: "Quiet compressor nebulizer system with multiple masks for effective aerosol medication delivery.",
    longDescription: "The Nebulizer System provides effective aerosol medication delivery for patients with respiratory conditions. The powerful yet quiet compressor generates consistent particle sizes for optimal medication deposition in the lungs. The system includes adult and pediatric masks, a mouthpiece, and tubing. Easy to clean and maintain, it's suitable for both clinical and home use.",
    price: 149.99,
    category: "respiratory",
    image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=600&h=600&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=800&h=800&fit=crop",
      "https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&h=800&fit=crop",
    ],
    rating: 4.4,
    reviewCount: 278,
    inStock: true,
    featured: false,
    specifications: [
      { label: "Particle Size", value: "0.5-5 μm (MMAD)" },
      { label: "Nebulization Rate", value: "0.3ml/min" },
      { label: "Noise Level", value: "<50 dB" },
      { label: "Includes", value: "Adult & pediatric masks" },
      { label: "Warranty", value: "2 Years" },
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dr. Sarah Mitchell",
    role: "Chief of Surgery",
    company: "Metropolitan General Hospital",
    content: "MedEquip Store has been our go-to supplier for years. Their equipment quality is outstanding, and their customer service goes above and beyond. The surgical instruments we purchased are exceptional in precision and durability.",
    rating: 5,
    avatar: "SM",
  },
  {
    id: "2",
    name: "Dr. James Rodriguez",
    role: "Director of Emergency Medicine",
    company: "St. Luke's Medical Center",
    content: "The patient monitoring systems we acquired from MedEquip have significantly improved our emergency department's efficiency. The equipment arrived promptly and the setup support was excellent.",
    rating: 5,
    avatar: "JR",
  },
  {
    id: "3",
    name: "Dr. Emily Chen",
    role: "Lab Director",
    company: "Pacific Research Institute",
    content: "We outfitted our entire new laboratory with equipment from MedEquip Store. The quality-to-price ratio is unmatched, and their technical support team is always available when we need assistance.",
    rating: 4,
    avatar: "EC",
  },
  {
    id: "4",
    name: "Dr. Michael Foster",
    role: "Pulmonologist",
    company: "Riverside Respiratory Clinic",
    content: "The portable ventilators and respiratory equipment from MedEquip are reliable and easy to use. Our patients have benefited greatly from the quality of these devices. Highly recommended for any respiratory care facility.",
    rating: 5,
    avatar: "MF",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.category === categorySlug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.description.toLowerCase().includes(lowerQuery) ||
      p.category.toLowerCase().includes(lowerQuery)
  );
}
