export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://houndaroundresort.com/#business",
  name: "Hound Around Resort",
  description:
    "Family-owned dog resort in Cottage Grove, MN offering daycare, boarding, grooming, and self-serve dog wash services. Live webcams, spacious suites, 8,800 sq ft of play space.",
  url: "https://houndaroundresort.com",
  telephone: "+1-651-788-9797",
  email: "contact@houndaroundresort.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "8607 W Point Douglas Rd S",
    addressLocality: "Cottage Grove",
    addressRegion: "MN",
    postalCode: "55016",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 44.8186,
    longitude: -92.9439,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "06:30",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "08:00",
      closes: "18:00",
    },
  ],
  priceRange: "$$",
  image: "https://houndaroundresort.com/og-image.jpg",
  sameAs: ["https://g.page/houndaroundresort"],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.4",
    reviewCount: "150",
    bestRating: "5",
    worstRating: "1",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Pet Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Dog Daycare",
          description: "Full-day supervised play with 8,800 sq ft of indoor and outdoor space",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Dog Boarding",
          description: "Overnight boarding in spacious suites with TVs and daily play",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Dog Grooming",
          description: "Professional grooming with breed-specific cuts and spa treatments",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Self-Serve Dog Wash",
          description: "DIY dog washing with professional equipment and products",
        },
      },
    ],
  },
};
