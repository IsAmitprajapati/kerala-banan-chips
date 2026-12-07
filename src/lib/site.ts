// Central content + brand config. Change the brand name / copy here and the
// whole site (including the 3D pack texture) updates.

export const brand = {
  name: "Kerala Crunch",
  short: "KC",
  tagline: "Original Style",
  promise: "Super Thin Chips",
  phone: "+91 93079 61978",
  email: "hello@keralacrunch.in",
  whatsapp: "https://wa.me/919307961978",
};

export type Flavour = {
  id: string;
  name: string;
  malayalam: string;
  subtitle: string;
  description: string;
  top: string; // pack top colour
  topDark: string;
  bottom: string; // pack bottom colour
  accent: string;
  chip: string; // chip tint
  price: number;
  weight: string;
  heat: number; // 0–3
};

export const flavours: Flavour[] = [
  {
    id: "original",
    name: "Original Salted",
    malayalam: "ഉപ്പേരി",
    subtitle: "Original Style",
    description:
      "Nendran bananas sliced paper-thin and fried in pure coconut oil with a pinch of sea salt. The way every Kerala home makes it for Onam.",
    top: "#F6B21A",
    topDark: "#E08A00",
    bottom: "#1F5E2A",
    accent: "#C62828",
    chip: "#F2C94C",
    price: 149,
    weight: "200 g",
    heat: 0,
  },
  {
    id: "pepper",
    name: "Malabar Pepper",
    malayalam: "കുരുമുളക്",
    subtitle: "Black Pepper",
    description:
      "Tossed in coarsely cracked Malabar black pepper from Wayanad hills. Warm, aromatic and seriously moreish.",
    top: "#2B2B2B",
    topDark: "#111111",
    bottom: "#B8860B",
    accent: "#F6B21A",
    chip: "#E0B23C",
    price: 169,
    weight: "200 g",
    heat: 2,
  },
  {
    id: "sharkara",
    name: "Sharkara Varatti",
    malayalam: "ശർക്കര വരട്ടി",
    subtitle: "Jaggery Coated",
    description:
      "Thick-cut chips glazed in jaggery, dry ginger and cardamom. The sweet star of every Onam sadya leaf.",
    top: "#7A3E12",
    topDark: "#4E2408",
    bottom: "#E9A23B",
    accent: "#FFE08A",
    chip: "#A0521D",
    price: 189,
    weight: "200 g",
    heat: 0,
  },
  {
    id: "chilli",
    name: "Kanthari Chilli",
    malayalam: "കാന്താരി",
    subtitle: "Fiery Masala",
    description:
      "Bird's eye kanthari chilli and curry leaf masala for those who like their crunch with a kick.",
    top: "#C62828",
    topDark: "#8E1515",
    bottom: "#1F5E2A",
    accent: "#F6B21A",
    chip: "#E39A2B",
    price: 169,
    weight: "200 g",
    heat: 3,
  },
];

export const steps = [
  {
    no: "01",
    title: "Harvested Nendran",
    text: "Hand-picked raw Nendran bananas from family farms in Thrissur & Palakkad, at just the right firmness.",
    image: "/images/kadalikkula.jpg",
  },
  {
    no: "02",
    title: "Peeled & Sliced",
    text: "Peeled by hand and sliced 1.2 mm thin straight into the pan. That's the secret to our signature crunch.",
    image: "/images/green-bananas.jpg",
  },
  {
    no: "03",
    title: "Fried in Coconut Oil",
    text: "Fried in small batches in a traditional uruli with 100% pure coconut oil, never palm oil.",
    image: "/images/chips-heap.jpg",
  },
  {
    no: "04",
    title: "Salted the Old Way",
    text: "A splash of turmeric salt water sizzles in at the end, giving that golden colour and even seasoning.",
    image: "/images/chips-plate.jpg",
  },
  {
    no: "05",
    title: "Packed Fresh",
    text: "Cooled, sorted and nitrogen-packed the same day, so the crunch you get is the crunch we made.",
    image: "/images/chips-bowl.jpg",
  },
];

export const stats = [
  { value: 100, suffix: "%", label: "Pure coconut oil" },
  { value: 1.2, suffix: "mm", label: "Super-thin slices", decimals: 1 },
  { value: 0, suffix: "", label: "Preservatives" },
  { value: 50, suffix: "K+", label: "Happy crunchers" },
];

export const testimonials = [
  { name: "Anjali M.", city: "Kochi", text: "Tastes exactly like my ammachi's Onam upperi. Thin, crisp and that coconut oil aroma!" },
  { name: "Rahul S.", city: "Bengaluru", text: "The pepper one is dangerous. One pack disappears in one movie." },
  { name: "Fatima K.", city: "Dubai", text: "Finally real Kerala chips abroad. Arrives crunchy every single time." },
  { name: "Vivek N.", city: "Pune", text: "Sharkara varatti is perfect with chai. My whole office is hooked." },
  { name: "Meera P.", city: "Chennai", text: "Love that there's no palm oil. You can taste the difference." },
  { name: "Arjun R.", city: "Mumbai", text: "Kanthari chilli has real heat. Best spicy chips I've had." },
];

export const gallery = [
  { src: "/images/backwaters.jpg", alt: "Houseboats on the Kerala backwaters", credit: "Kerala backwaters, Houseboats, India, Wikimedia Commons, CC BY 4.0" },
  { src: "/images/chips-heap.jpg", alt: "Banana chips frying in a large uruli in Palakkad", credit: "Banana Chips in Palakkad, Wikimedia Commons, CC BY-SA 4.0" },
  { src: "/images/kathakali.jpg", alt: "A Kathakali artist having face paint applied", credit: "Kathakali BN3Q4336, Wikimedia Commons, CC BY-SA 4.0" },
  { src: "/images/chips-bowl.jpg", alt: "Fresh banana chips in bags at a Kerala shop", credit: "Banana Chips-Payyoli-Kerala, Wikimedia Commons, CC BY-SA 4.0" },
  { src: "/images/kadalikkula.jpg", alt: "A bunch of raw bananas on the tree", credit: "Kadalikkula, Wikimedia Commons, CC BY 2.5" },
  { src: "/images/backwater-scene.jpg", alt: "Coconut palms lining a Kerala backwater", credit: "Kerala backwater scene, Wikimedia Commons, CC BY 2.0" },
  { src: "/images/chips-plate.jpg", alt: "Golden banana chips on a steel plate", credit: "Banana chips 04, Wikimedia Commons, CC BY 4.0" },
  { src: "/images/green-bananas.jpg", alt: "Raw green bananas ready for slicing", credit: "Green raw bananas, Wikimedia Commons, CC BY-SA 4.0" },
];

export const nav = [
  { href: "#story", label: "Our Story" },
  { href: "#process", label: "Process" },
  { href: "#flavours", label: "Flavours" },
  { href: "#lab", label: "Crunch Lab" },
  { href: "#love", label: "Reviews" },
];
