interface ServiceSchemaOptions {
  name: string;
  description: string;
  url: string;
  provider?: string;
  areaServed?: string;
  serviceType?: string;
  priceRange?: string;
}

export function createServiceSchema(options: ServiceSchemaOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: options.name,
    description: options.description,
    url: options.url,
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://houndaroundresort.com/#business",
      name: options.provider || "Hound Around Resort",
    },
    areaServed: {
      "@type": "City",
      name: options.areaServed || "Cottage Grove, MN",
    },
    serviceType: options.serviceType || options.name,
    ...(options.priceRange && { priceRange: options.priceRange }),
  };
}

export const daycareServiceSchema = createServiceSchema({
  name: "Dog Daycare",
  description:
    "Full-day dog daycare with 8,800 sq ft of indoor and outdoor play space. Live webcams, play groups by size, structured activities. Cottage Grove, MN.",
  url: "https://houndaroundresort.com/services/daycare",
  serviceType: "Dog Daycare",
  priceRange: "$22-$32",
});

export const boardingServiceSchema = createServiceSchema({
  name: "Dog Boarding",
  description:
    "Overnight dog boarding in spacious suites with TVs, comfy beds, and daily play included. 4x6 to 6x8 ft suites. Open 365 days. Cottage Grove, MN.",
  url: "https://houndaroundresort.com/services/boarding",
  serviceType: "Dog Boarding",
  priceRange: "$45-$75",
});

export const groomingServiceSchema = createServiceSchema({
  name: "Dog Grooming",
  description:
    "Professional dog grooming with breed-specific cuts, baths, nail trims, and spa treatments. Expert groomers, premium products. Cottage Grove, MN.",
  url: "https://houndaroundresort.com/services/grooming",
  serviceType: "Dog Grooming",
  priceRange: "$45-$85+",
});

export const selfWashServiceSchema = createServiceSchema({
  name: "Self-Serve Dog Wash",
  description:
    "DIY dog washing with professional equipment and products. Elevated tubs, premium shampoos, high-velocity dryers. $20 flat rate, all supplies included. Cottage Grove, MN.",
  url: "https://houndaroundresort.com/services/self-wash",
  serviceType: "Self-Service Dog Wash",
  priceRange: "$20",
});
