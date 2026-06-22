export type Wedding = {
  couple: string;
  venue: string;
  location: string;
  image: string;
  alt: string;
  story: string;
};

export const heroImage =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=88";

export const finalImage =
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=2400&q=88";

export const jacquelynImage =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1400&q=85";

export const moments = [
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=84",
    alt: "Couple holding hands during an elegant wedding ceremony",
    size: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1200&q=84",
    alt: "Fine art wedding table setting with candles and florals",
    size: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=84",
    alt: "Newlyweds walking through a shower of petals",
    size: "standard",
  },
  {
    src: "https://images.unsplash.com/photo-1529634597503-139d3726fed5?auto=format&fit=crop&w=1200&q=84",
    alt: "Bride in a couture gown near a window",
    size: "standard",
  },
  {
    src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=84",
    alt: "Wedding guests celebrating at an outdoor reception",
    size: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=84",
    alt: "Couple embracing in soft evening light",
    size: "tall",
  },
];

export const weddings: Wedding[] = [
  {
    couple: "Elena & James",
    venue: "Villa Astor",
    location: "Lake Como, Italy",
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1800&q=86",
    alt: "Luxury destination wedding reception under string lights",
    story: "A weekend of quiet grandeur, lakeside vows, and candlelit celebration.",
  },
  {
    couple: "Camille & Theo",
    venue: "The Maybourne",
    location: "Beverly Hills, California",
    image: "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=1800&q=86",
    alt: "Editorial wedding portrait in a sophisticated interior",
    story: "An intimate city wedding shaped by fashion, family, and late-night music.",
  },
  {
    couple: "Mara & Julien",
    venue: "Chateau de Sannes",
    location: "Provence, France",
    image: "https://images.unsplash.com/photo-1505944357431-27579db47558?auto=format&fit=crop&w=1800&q=86",
    alt: "Bride and groom walking through historic stone architecture",
    story: "Sun-warmed vows, linen textures, and a dinner that lasted until morning.",
  },
];

export const testimonials = [
  {
    quote:
      "Jacquelyn gave us photographs that feel like our memories, only more honest and more beautiful.",
    name: "Amelia & Grant",
    detail: "New York Public Library",
  },
  {
    quote:
      "Nothing felt staged, yet every frame looked considered. She saw the day the way we hoped we would remember it.",
    name: "Nora & Ellis",
    detail: "Blackberry Farm",
  },
  {
    quote:
      "The film made my father cry before the vows even started. It was artful without losing the truth of the room.",
    name: "Sofia & Adrian",
    detail: "Aman Venice",
  },
  {
    quote:
      "Our planner called her the calmest person on the property. The images look like a magazine, but they feel like us.",
    name: "Claire & Matteo",
    detail: "Ojai Valley Inn",
  },
];
