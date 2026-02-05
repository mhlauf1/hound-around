interface FAQItem {
  question: string;
  answer: string;
}

export function createFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

// Pre-built FAQ schemas for each page

export const daycareFAQSchema = createFAQSchema([
  {
    question: "What age can my puppy start daycare?",
    answer:
      "Puppies can start daycare once they've completed their full vaccination series, typically around 16 weeks of age. They must also be spayed or neutered by 6 months to continue attending.",
  },
  {
    question: "How do you handle shy or nervous dogs?",
    answer:
      "We have special accommodations for shy dogs, including smaller play groups and quieter areas. Our staff is trained to help nervous pups build confidence at their own pace.",
  },
  {
    question: "What if my dog doesn't get along with others?",
    answer:
      "During the temperament evaluation, we assess how your dog interacts with others. Some dogs do better in smaller groups or may need one-on-one attention. We'll work with you to find the best solution.",
  },
  {
    question: "Can I watch my dog on the webcams?",
    answer:
      "Yes! We're the only facility in the SE Metro with live webcams. You can check in on your pup anytime from your phone or computer.",
  },
  {
    question: "What's the difference between full day and half day?",
    answer:
      "Full day is for dogs staying more than 5 hours. Half day is perfect for shorter visits under 5 hours. Both include the same great play experience!",
  },
]);

export const boardingFAQSchema = createFAQSchema([
  {
    question: "What time is check-in and check-out?",
    answer:
      "Check-in is anytime during our regular business hours. Check-out is by 12:00 PM on departure day. Late check-outs after 12 PM may incur a half-day daycare charge.",
  },
  {
    question: "Can my dogs share a suite?",
    answer:
      "Absolutely! Dogs from the same family can share a suite at no additional charge. We have larger suites specifically for multi-dog families.",
  },
  {
    question: "What happens if my dog gets sick during their stay?",
    answer:
      "We'll contact you immediately if anything seems off. For emergencies, we have relationships with local veterinary clinics and will seek care with your authorization.",
  },
  {
    question: "Do you give medications?",
    answer:
      "Yes! Our staff can administer pills, liquid medications, and even insulin injections. Just bring medications in their original containers with clear instructions.",
  },
  {
    question: "Can I check on my dog while I'm away?",
    answer:
      "Yes! Our live webcams let you watch your pup play anytime. We're also happy to send updates upon request.",
  },
  {
    question: "Do you board during holidays?",
    answer:
      "Yes, we're open 365 days a year! Holiday periods book up quickly, so we recommend reserving well in advance. Holiday rates may apply.",
  },
]);

export const groomingFAQSchema = createFAQSchema([
  {
    question: "How often should my dog be groomed?",
    answer:
      "It depends on the breed and coat type. Most dogs benefit from grooming every 4-8 weeks. Long-haired breeds may need more frequent visits, while short-haired breeds can go longer.",
  },
  {
    question: "Do I need an appointment for grooming?",
    answer:
      "Yes, grooming appointments are required. This ensures we have dedicated time for your dog without rushing. Call us or stop by to schedule.",
  },
  {
    question: "How long does grooming take?",
    answer:
      "A full groom typically takes 2-4 hours depending on your dog's size, coat condition, and the services requested. Bath-only visits are usually 1-2 hours.",
  },
  {
    question: "What if my dog is nervous about grooming?",
    answer:
      "Our groomers are experienced with anxious pups. We take breaks as needed, use gentle handling, and never rush. For extremely nervous dogs, we may recommend shorter sessions.",
  },
  {
    question: "Can you groom puppies?",
    answer:
      "Yes! We recommend starting grooming early (around 12-16 weeks) to get them comfortable with the process. Puppy grooms are gentler and focus on positive experiences.",
  },
]);

export const selfWashFAQSchema = createFAQSchema([
  {
    question: "Do I need an appointment for self-wash?",
    answer:
      "Nope! Self-wash is available on a walk-in basis during our regular business hours. Just stop by when it's convenient for you.",
  },
  {
    question: "How long can I use the self-wash station?",
    answer:
      "Take as long as you need! Most washes take 30-60 minutes depending on your dog's size and coat. There's no time limit.",
  },
  {
    question: "What sizes of dogs can use the self-wash?",
    answer:
      "Our tubs accommodate dogs of all sizes, from small pups to large breeds. The elevated design and adjustable restraints make it easy to wash any size dog.",
  },
  {
    question: "What's included in the self-wash price?",
    answer:
      "Everything! Professional tubs, premium shampoos and conditioners, high-velocity dryers, towels, aprons, brushes—and we handle the cleanup.",
  },
]);

export const pricingFAQSchema = createFAQSchema([
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, all major credit cards, and debit cards. Payment is due at the time of service.",
  },
  {
    question: "Do you require a deposit for boarding?",
    answer:
      "We may require a deposit for extended stays or holiday bookings. This will be communicated at the time of booking.",
  },
  {
    question: "What's your cancellation policy?",
    answer:
      "We require 48 hours notice for daycare and regular boarding cancellations. Holiday reservations require 7 days notice. Cancellations without proper notice may be subject to a fee.",
  },
  {
    question: "Are there additional fees during holidays?",
    answer:
      "Holiday rates may apply for boarding during major holidays (Thanksgiving, Christmas, New Year's, etc.). Please inquire when booking.",
  },
  {
    question: "How do the daycare packages work?",
    answer:
      "Daycare packages are pre-paid for a set number of full-day visits. They don't expire and can be used anytime. Half-day visits are deducted at the half-day rate.",
  },
]);

export const contactFAQSchema = createFAQSchema([
  {
    question: "How quickly will I hear back?",
    answer:
      "We typically respond to messages within 1 business day. For urgent matters, please call us directly at 651-788-9797.",
  },
  {
    question: "Do I need to schedule an orientation before my first visit?",
    answer:
      "Yes! All new clients need to complete an orientation and temperament evaluation before their first daycare or boarding visit.",
  },
  {
    question: "Can I tour the facility?",
    answer:
      "Absolutely! We love showing off our space. Call or message us to schedule a tour during our regular business hours.",
  },
]);

export const newClientsFAQSchema = createFAQSchema([
  {
    question: "What happens during the temperament evaluation?",
    answer:
      "We introduce your dog to our space and a few calm, friendly dogs. We observe their body language, play style, and how they respond. Most dogs pass with flying colors! The evaluation takes about 30 minutes to an hour.",
  },
  {
    question: "What if my dog doesn't pass the evaluation?",
    answer:
      "If your dog isn't quite ready for group play, we'll discuss options. Some dogs do better after more socialization or in smaller groups. We're here to work with you.",
  },
  {
    question: "Is the orientation free?",
    answer:
      "Yes! The orientation and temperament evaluation are completely free with no obligation.",
  },
  {
    question: "My dog is shy/nervous. Can they still come?",
    answer:
      "Absolutely! We have experience with shy dogs and can accommodate their needs. We may recommend smaller play groups or gradual introductions.",
  },
]);

export const webcamsFAQSchema = createFAQSchema([
  {
    question: "What hours are the webcams available?",
    answer:
      "Webcams are live during our business hours when dogs are actively playing. During rest periods, you may see an empty play area—that just means the dogs are taking their naps!",
  },
  {
    question: "Why can't I see my dog on the webcam?",
    answer:
      "Our play areas are large, so dogs may be just out of camera view. They also rotate between indoor and outdoor areas and take nap breaks. Try checking both cameras.",
  },
  {
    question: "Can I access the webcams on my phone?",
    answer:
      "Yes! The webcams work on any device with a web browser—smartphones, tablets, and computers. No app download required.",
  },
  {
    question: "Do you record the webcam footage?",
    answer:
      "We maintain security recordings for safety purposes, but we don't provide recordings to pet parents. The live webcams are for real-time viewing only.",
  },
]);
