export const continents = [
  {
    id: "africa",
    name: "Africa",
    apiRegion: "Africa",
    slug: "Africa",
    countryCount: 54,
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5",
    tagline: "A continent of extraordinary diversity",
    introduction:
      "Africa is a continent of remarkable cultural, linguistic and geographical diversity. Its landscapes range from tropical rainforests and vast savannas to deserts, mountains and coastal regions.",
    highlights: [
      "Rich historical and cultural heritage",
      "Thousands of languages and cultural traditions",
      "Growing technology and innovation ecosystems",
      "Important contributions to global agriculture, minerals and manufacturing"
    ],
    geography:
      "Africa includes extensive deserts, tropical forests, grasslands, mountain ranges, major river systems and long coastlines.",
    themes: [
      "History and heritage",
      "People and languages",
      "Education and research",
      "Healthcare and public health",
      "Technology and innovation",
      "Manufacturing and economic activities"
    ]
  },
  {
    id: "asia",
    name: "Asia",
    apiRegion: "Asia",
    slug: "Asia",
    countryCount: 48,
    image:
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc",
    tagline: "Ancient civilizations, modern possibilities",
    introduction:
      "Asia is the world's largest continent by land area and population. It contains extraordinary geographical, linguistic, religious, cultural and economic diversity.",
    highlights: [
      "Some of the world's oldest civilizations",
      "Major global technology and manufacturing industries",
      "Diverse languages and cultural traditions",
      "Important centres of scientific research and education"
    ],
    geography:
      "Asia includes the Himalayas, extensive deserts, tropical islands, fertile river valleys, forests and some of the world's largest peninsulas.",
    themes: [
      "Civilizations and history",
      "People and languages",
      "Education and research",
      "Healthcare and public health",
      "Technology and innovation",
      "Manufacturing and trade"
    ]
  },
  {
    id: "europe",
    name: "Europe",
    apiRegion: "Europe",
    slug: "Europe",
    countryCount: 44,
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
    tagline: "Heritage, ideas and transformation",
    introduction:
      "Europe is known for its diverse nations, languages, historical institutions, scientific contributions, cultural heritage and interconnected economies.",
    highlights: [
      "Extensive historical and architectural heritage",
      "Established universities and research institutions",
      "Advanced industrial and technology sectors",
      "Regional cooperation and international trade"
    ],
    geography:
      "Europe features mountain systems, plains, peninsulas, islands, river networks and extensive coastlines.",
    themes: [
      "History and architecture",
      "People and languages",
      "Education and research",
      "Healthcare systems",
      "Technology and innovation",
      "Industry and economic cooperation"
    ]
  },
  {
    id: "americas",
    name: "Americas",
    apiRegion: "Americas",
    slug: "Americas",
    countryCount: 35,
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390",
    tagline: "Connected landscapes and diverse societies",
    introduction:
      "The Americas extend across North, Central and South America and the Caribbean. The region contains diverse societies, ecosystems, languages, economies and cultural traditions.",
    highlights: [
      "Extensive ecological and geographical diversity",
      "Indigenous, European, African and other cultural influences",
      "Major agricultural, industrial and technology economies",
      "Important scientific and educational institutions"
    ],
    geography:
      "The Americas include the Arctic, tropical rainforests, major mountain ranges, extensive plains, islands and long coastlines.",
    themes: [
      "Indigenous history and heritage",
      "People and languages",
      "Education and research",
      "Healthcare and public health",
      "Technology and innovation",
      "Agriculture, manufacturing and trade"
    ]
  },
  {
    id: "oceania",
    name: "Oceania",
    apiRegion: "Oceania",
    slug: "Oceania",
    countryCount: 14,
    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9",
    tagline: "Island cultures and remarkable ecosystems",
    introduction:
      "Oceania includes Australia, New Zealand, Papua New Guinea and the Pacific island nations. It is distinguished by its island geography, Indigenous cultures and marine ecosystems.",
    highlights: [
      "Distinctive Pacific Island cultures and traditions",
      "Unique biodiversity and marine environments",
      "Important Indigenous knowledge systems",
      "Research in climate, marine science and environmental conservation"
    ],
    geography:
      "Oceania includes continental landmasses, volcanic islands, coral atolls, tropical forests, reefs and extensive ocean environments.",
    themes: [
      "Indigenous history and heritage",
      "People and languages",
      "Education and research",
      "Healthcare and public health",
      "Technology and innovation",
      "Marine environments and economic activities"
    ]
  }
];

export const getContinentByName = (name) => {
  return continents.find(
    (continent) =>
      continent.name.toLowerCase() === String(name).toLowerCase()
  );
};

export const getContinentById = (id) => {
  return continents.find(
    (continent) => continent.id === String(id).toLowerCase()
  );
};
