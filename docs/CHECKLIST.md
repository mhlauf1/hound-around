# Hound Around Resort - Project Checklist

A comprehensive, page-by-page tracking document for the website build.

**Last Updated:** January 29, 2026
**Overall Progress:** ~75% Complete

---

## Table of Contents

- [Phase 1: Content & Pages](#phase-1-content--pages)
- [Phase 2: Design Iterations](#phase-2-design-iterations)
- [Phase 3: Pre-Launch](#phase-3-pre-launch)
- [Phase 4: Launch](#phase-4-launch)
- [Phase 5: Post-Launch](#phase-5-post-launch)

---

## Phase 1: Content & Pages

### Global Components

#### Header
- [x] Logo with hover state
- [x] Desktop navigation links
- [x] Services dropdown with descriptions and icons
- [x] Phone number display
- [x] "Book a Visit" CTA button
- [x] Mobile hamburger menu
- [x] Mobile menu with service grid
- [x] Mobile CTAs (call + book)
- [x] Fixed/sticky positioning
- [x] Backdrop blur effect
- [ ] Active page indicator styling
- [ ] Skip to main content link (accessibility)

#### Footer
- [x] Brand column with logo and description
- [x] Social links (Facebook, Instagram)
- [x] Services links column
- [x] Company links column
- [x] Contact info (address, phone, email)
- [x] Hours of operation
- [x] Copyright with dynamic year
- [x] Embark Pet Services attribution
- [x] Privacy Policy link (page not built)
- [x] Terms of Service link (page not built)
- [ ] Newsletter signup (optional)

#### Design System (globals.css)
- [x] Color variables (primary, secondary, accent)
- [x] Typography scale
- [x] Spacing scale
- [x] Border radius tokens
- [x] Shadow tokens (including glow)
- [x] Container widths
- [x] `.headline-hero` class
- [x] `.headline-section` class
- [x] `.headline-card` class
- [x] `.body-large` class
- [x] `.label` class
- [x] `.btn` base styles
- [x] `.btn-primary` styles with hover
- [x] `.btn-secondary` styles with hover
- [x] `.btn-ghost` styles
- [x] `.card` styles with hover lift
- [x] `.input` form styles with focus state
- [x] `.container` utility
- [x] `.section` utility with responsive padding
- [x] `.image-standard` treatment
- [x] Selection styling
- [x] Focus-visible styling (accessibility)

---

### 1. Homepage `/`

**Status:** ~90% Complete

#### Hero Section
- [x] Eyebrow text ("Cottage Grove's Premier Pet Resort")
- [x] Main headline ("Your dog's home away from home")
- [x] Terracotta accent on second line
- [x] Subheadline copy
- [x] Primary CTA ("Schedule Your Free Orientation")
- [x] Secondary CTA ("View Pricing")
- [x] Trust element with paw icons ("Trusted by hundreds")
- [x] Decorative background gradient
- [x] Decorative blob shapes
- [x] Floating "Live Webcams" card
- [x] Framer Motion animations
- [ ] **Hero image** (currently placeholder)

#### Trust Bar Section
- [x] 4-stat grid layout
- [x] "12+" years stat
- [x] "8,800" sq ft stat
- [x] "4.4" Google rating stat
- [x] "365" days stat
- [x] Forest green background
- [x] Responsive grid (2-col mobile, 4-col desktop)
- [x] Staggered animation on scroll

#### Services Section
- [x] Eyebrow text ("Our Services")
- [x] Section headline
- [x] 4-card responsive grid
- [x] Daycare card with icon, description, link
- [x] Boarding card with icon, description, link
- [x] Grooming card with icon, description, link
- [x] Self-Wash card with icon, description, link
- [x] Hover states (icon color change, arrow shift)
- [x] Card hover lift effect
- [x] Staggered animation on scroll
- [ ] **Service card images** (currently icon-only)

#### Why Hound Around Section
- [x] Eyebrow text ("Why Hound Around")
- [x] Section headline ("Suites, not kennels")
- [x] 6 differentiator items in 3-col grid
- [x] Live Webcams feature
- [x] Suites, Not Kennels feature
- [x] Genuine Care feature
- [x] Expert Staff feature
- [x] Play Included feature
- [x] Family Owned feature
- [x] Icon circles with shadow
- [x] Sand background tint
- [x] Staggered animation on scroll

#### Webcam Teaser Section
- [x] Two-column layout (video left, content right)
- [x] Video placeholder with play button
- [x] "LIVE" indicator badge
- [x] Eyebrow text ("Peace of Mind")
- [x] Section headline with terracotta "live" accent
- [x] Body copy
- [x] "View Webcams" CTA button
- [x] Slide-in animations
- [ ] **Actual webcam preview/embed**

#### Testimonials Section
- [x] Eyebrow text ("What Pet Parents Say")
- [x] Section headline ("Don't take our word for it")
- [x] 3 testimonial cards
- [x] 5-star ratings with gold fill
- [x] Quote text with proper curly quotes
- [x] Author name and description
- [x] Paw print avatar placeholder
- [x] Forest green background
- [x] Google Reviews badge link
- [x] Staggered animation on scroll
- [ ] Customer photos for avatars

#### Final CTA Section
- [x] Terracotta background
- [x] Decorative white blur shapes
- [x] Headline ("Ready to give your pup...")
- [x] Supporting copy
- [x] Primary CTA ("Schedule Free Orientation")
- [x] Secondary CTA ("Call 651-788-9797")
- [x] Centered layout
- [x] Animation on scroll

#### Homepage SEO
- [ ] Page title tag
- [ ] Meta description
- [ ] Open Graph tags
- [ ] Twitter card tags
- [ ] LocalBusiness schema markup

---

### 2. Services Pages

#### 2a. Daycare Page `/services/daycare`

**Status:** ~90% Complete

**Hero Section**
- [x] Service-specific headline ("A full day of friends, fun, and freedom")
- [x] Subheadline copy
- [ ] Hero image (placeholder)
- [x] Primary CTA
- [x] Quick stats (4,500 indoor, 4,300 outdoor, Live webcams)
- [x] Floating "Watch Live" badge

**Overview Section**
- [x] What daycare includes
- [x] Indoor play area description (4,500 sq ft)
- [x] Outdoor play area description (4,300 sq ft)
- [x] Ramps, tunnels, pools (summer) features
- [x] Socialization benefits

**Features Grid**
- [x] Play groups by size/temperament
- [x] Structured activities
- [x] Nap time/rest periods
- [x] Water play (summer)
- [x] Real fire hydrants
- [x] Temperature-controlled indoor space

**Process Section**
- [x] How a typical day works (4-step visual)
- [x] Drop-off process
- [x] Pick-up process
- [x] Webcam access info (in FAQ)

**Requirements Section**
- [x] Vaccination requirements
- [x] Age requirements (in FAQ)
- [x] Spay/neuter policy
- [x] Temperament evaluation
- [x] Link to new clients page

**Pricing Preview**
- [x] Full day rate ($32)
- [x] Half day rate ($22)
- [x] Package options preview
- [x] Link to full pricing page

**FAQ Accordion**
- [x] Service-specific FAQs (6 questions)
- [x] Accordion component with animation

**Related Services**
- [x] Cross-sell boarding
- [x] Cross-sell grooming

**CTA Section**
- [x] Schedule orientation CTA
- [x] Phone number

**Page SEO**
- [ ] Title: "Dog Daycare in Cottage Grove, MN | Indoor & Outdoor Play | Hound Around Resort"
- [ ] Meta description
- [ ] Schema markup

---

#### 2b. Boarding Page `/services/boarding`

**Status:** ~90% Complete

**Hero Section**
- [x] Service-specific headline ("Sleepovers they'll actually enjoy")
- [x] Subheadline about suites with TVs
- [ ] Hero image (placeholder)
- [x] Primary CTA
- [x] Quick stats (suite sizes, 365 days, live webcams)
- [x] Floating "TVs in Every Suite" badge

**Amenities Section**
- [x] Suite sizes (4×6 to 6×8 ft)
- [x] Flat-panel TVs for calming noise
- [x] Cots with comfy blankets
- [x] Pillow-top beds
- [x] Multi-dog suites (same family)
- [x] Climate control
- [x] Nighttime potty breaks
- [x] Playtime included

**What to Bring Section**
- [x] Food (home diet preferred)
- [x] Medications if needed
- [x] Favorite toy/blanket
- [x] Special instructions

**Special Needs Section**
- [x] Medication administration
- [x] Insulin shots
- [x] Elderly dog care
- [x] Shy/nervous dog accommodations
- [x] Special dietary requirements
- [x] Extra potty breaks

**Webcam Callout Section**
- [x] Peace of mind messaging
- [x] Link to webcams
- [x] Live preview placeholder

**Requirements Section**
- [x] Vaccination requirements
- [x] Evaluation requirements
- [x] Link to new clients page

**FAQ Accordion**
- [x] Boarding-specific FAQs (7 questions)
- [x] Check-in/check-out times
- [x] Multi-dog suites
- [x] Sick dog policy
- [x] Medications
- [x] Webcams
- [x] Cancellation policy
- [x] Holiday boarding

**Related Services**
- [x] Cross-sell grooming
- [x] Cross-sell self-wash

**CTA Section**
- [x] Book boarding CTA
- [x] Phone number

**Page SEO**
- [ ] Title: "Dog Boarding Cottage Grove MN | Suites with Webcams | Hound Around Resort"
- [ ] Meta description
- [ ] Schema markup

---

#### 2c. Grooming Page `/services/grooming`

**Status:** ~90% Complete

**Hero Section**
- [x] Service-specific headline ("Breed-specific cuts. Spa-level care.")
- [x] Subheadline
- [ ] Hero image (placeholder)
- [x] Primary CTA
- [x] Star rating with Meagan mention
- [x] Floating testimonial quote

**Services List**
- [x] Full-service bath
- [x] Haircuts/breed styling
- [x] Nail trimming
- [x] Ear cleaning
- [x] Teeth brushing
- [x] De-shedding treatments

**Meet the Groomer Section**
- [x] Meagan spotlight (mentioned in reviews)
- [x] Expertise in breed-specific cuts
- [ ] Photo of groomer (placeholder)
- [x] Testimonial quote
- [x] Key expertise points

**Process Section**
- [x] Consultation step
- [x] Bath & Prep step
- [x] Grooming step
- [x] Final touches step

**À La Carte Section**
- [x] Nail trim
- [x] Nail grind
- [x] Teeth brushing
- [x] Ear cleaning
- [x] De-shedding
- [x] Gland expression
- [x] Face trim
- [x] Sanitary trim

**FAQ Accordion**
- [x] Grooming-specific FAQs (6 questions)
- [x] Frequency question
- [x] Appointment question
- [x] Duration question
- [x] Nervous dogs question
- [x] Puppies question
- [x] Cats question

**Related Services**
- [x] Cross-sell daycare
- [x] Cross-sell boarding

**CTA Section**
- [x] Book grooming CTA
- [x] Phone number

**Page SEO**
- [ ] Title: "Professional Dog Grooming Cottage Grove | Full-Service Spa | Hound Around Resort"
- [ ] Meta description
- [ ] Schema markup

---

#### 2d. Self-Wash Page `/services/self-wash`

**Status:** ~90% Complete

**Hero Section**
- [x] Service-specific headline ("DIY, but with all the good stuff")
- [x] Subheadline about professional products
- [ ] Hero image (placeholder)
- [x] Primary CTA (Walk-Ins Welcome)
- [x] Benefits bar (no appointment, supplies included, we clean up)
- [x] Floating "Flat Rate" badge

**What's Included Section**
- [x] Professional-grade tubs
- [x] Premium shampoos & conditioners
- [x] Towels & aprons
- [x] Blow dryers
- [x] Brushes/combs
- [x] Cleanup supplies

**How It Works Section**
- [x] Step 1: Check in
- [x] Step 2: Choose your station
- [x] Step 3: Wash and dry
- [x] Step 4: Pay and go

**Benefits Section**
- [x] No mess at home
- [x] Professional products
- [x] Proper equipment
- [x] Staff support

**Pricing Callout**
- [x] Flat rate messaging
- [x] Everything included note
- [x] Link to full pricing

**FAQ Accordion**
- [x] Self-wash specific FAQs (6 questions)
- [x] Appointment question
- [x] Time limit question
- [x] Dog sizes question
- [x] Nervous dogs question
- [x] Own products question
- [x] Drying question

**Related Services**
- [x] Cross-sell grooming
- [x] Cross-sell daycare

**CTA Section**
- [x] Walk-ins welcome messaging
- [x] Phone number

**Page SEO**
- [ ] Title: "Self-Serve Dog Wash Cottage Grove MN | Professional Equipment | Hound Around Resort"
- [ ] Meta description
- [ ] Schema markup

---

### 3. Pricing Page `/pricing`

**Status:** ~95% Complete

**Hero Section**
- [x] Headline ("Transparent pricing, no surprises")
- [x] Subheadline about value

**Daycare Pricing Section**
- [x] Full Day: $32
- [x] Half Day: $22
- [x] Multi-day packages
- [x] 10-Day Pass: $280
- [x] 20-Day Pass: $520
- [x] What's included list

**Boarding Pricing Section**
- [x] Standard Suite: $45/night
- [x] Large Suite: $55/night
- [x] Additional dog: +$20
- [x] Holiday rates note
- [x] What's included list

**Grooming Pricing Section**
- [x] Pricing by dog size (Small/Medium/Large/X-Large)
- [x] Full groom packages
- [x] À la carte services grid
  - [x] Nail trim: $15
  - [x] Nail grind: $18
  - [x] Teeth brushing: $10
  - [x] Ear cleaning: $12
  - [x] De-shedding: From $25
  - [x] Gland expression: $15
  - [x] Face trim: $15
  - [x] Sanitary trim: $12

**Self-Wash Pricing Section**
- [x] Flat rate: $20
- [x] What's included list

**FAQ Section**
- [x] Payment methods accepted
- [x] Cancellation policy
- [x] Deposit requirements
- [x] Holiday rates question
- [x] Grooming pricing question
- [x] Package usage question

**CTA Section**
- [x] Schedule orientation
- [x] Phone number

**Page SEO**
- [ ] Title: "Dog Boarding & Daycare Pricing | Cottage Grove MN | Hound Around Resort"
- [ ] Meta description
- [ ] Schema markup

---

### 4. About Page `/about`

**Status:** ~90% Complete

**Hero Section**
- [x] Headline ("Family-owned. Dog-obsessed. Since 2013.")
- [ ] Hero image (placeholder)
- [x] Floating "Neighborhood Favorite" badge

**Stats Bar**
- [x] 12+ years in business
- [x] 8,800 sq ft total space
- [x] 4.4 Google rating
- [x] 365 days open

**Our Story Section (Timeline)**
- [x] 2013: The Beginning (founding)
- [x] 2015: Growing the Pack (expansion)
- [x] 2018: Full-Service Grooming
- [x] 2020: Community Recognition
- [x] 2023: Joining Embark
- [x] Today: Still Growing

**Values Section**
- [x] Genuine Care
- [x] Transparency
- [x] Quality Over Quantity
- [x] Community

**Meet the Team Section**
- [x] Meagan spotlight (Lead Groomer)
- [x] Daycare Team description
- [ ] Staff photos (placeholder)

**Embark Connection Section**
- [x] Part of Embark Pet Services family
- [x] Same local ownership message

**CTA Section**
- [x] Schedule a tour
- [x] Phone number

**Page SEO**
- [ ] Title: "About Hound Around Resort | Family-Owned Dog Boarding | Cottage Grove MN"
- [ ] Meta description
- [ ] Schema markup

---

### 5. Contact Page `/contact`

**Status:** ~85% Complete

**Hero Section**
- [x] Headline ("Let's chat")
- [x] Subheadline

**Contact Form**
- [x] Name field (required)
- [x] Email field (required)
- [x] Phone field (optional)
- [x] Service interest dropdown
  - [x] Daycare
  - [x] Boarding
  - [x] Grooming
  - [x] Self-Wash
  - [x] Other
- [x] Message field
- [x] Submit button
- [x] Form validation (HTML5)
- [x] Success state (visual)
- [x] Submitting state
- [ ] Form backend (Formspree or similar) - needs integration
- [x] Spam protection (honeypot)

**Direct Contact Info**
- [x] Phone number with click-to-call
- [x] Email with mailto link
- [x] Address with Google Maps link

**Hours Display**
- [x] Monday-Friday hours
- [x] Saturday hours
- [x] Sunday hours
- [x] 365 days note

**Map Section**
- [ ] Embedded Google Maps (placeholder)
- [x] Directions link

**FAQ Section**
- [x] Response time question
- [x] Orientation question
- [x] Tour question
- [x] After hours question

**Page SEO**
- [ ] Title: "Contact Hound Around Resort | Dog Boarding Cottage Grove MN"
- [ ] Meta description
- [ ] Schema markup

---

### 6. New Clients Page `/new-clients`

**Status:** ~90% Complete

**Hero Section**
- [x] Welcome headline ("Welcome to the pack")
- [x] Subheadline about what to expect
- [x] Schedule orientation CTA

**Process Steps**
- [x] Step 1: Schedule Orientation
- [x] Step 2: Meet & Greet
- [x] Step 3: First Visit
- [x] Visual step indicators with icons

**Requirements Section**
- [x] Spayed/Neutered requirement
- [x] Current Vaccinations requirement
- [x] Temperament Evaluation requirement
- [x] No Signs of Illness requirement

**Vaccinations Section**
- [x] Rabies (required)
- [x] Distemper/Parvo DHPP (required)
- [x] Bordetella (within 6 months)
- [x] Fax number for vet records

**What to Bring Checklist**
- [x] Vaccination records
- [x] Dog on leash
- [x] Payment method
- [x] Food for boarding
- [x] Medications in original containers
- [x] Positive attitude note

**Downloadable Forms**
- [ ] Registration form (not yet added)
- [ ] Vaccination record template (not yet added)
- [ ] Medical release form (not yet added)

**FAQ Section**
- [x] Temperament evaluation question
- [x] What if dog doesn't pass question
- [x] Can I stay during evaluation question
- [x] How long does orientation take question
- [x] Is orientation free question
- [x] Shy/nervous dogs question

**CTA Section**
- [x] Schedule orientation CTA
- [x] Phone number

**Page SEO**
- [ ] Title: "New Clients | Getting Started | Hound Around Resort"
- [ ] Meta description
- [ ] Schema markup

---

### 7. Webcams Page `/webcams`

**Status:** ~85% Complete

**Hero Section**
- [x] Headline ("Watch the fun unfold live")
- [x] Subheadline about being the only SE Metro facility with webcams

**Webcam Viewer**
- [x] Indoor play area cam option
- [x] Outdoor play area cam option
- [x] Camera selection tabs
- [ ] Actual webcam embed (placeholder)
- [x] Live indicator badge
- [x] Refresh button

**Tips Section**
- [x] Best viewing times
- [x] Works everywhere (device info)
- [x] Can't find your dog tips

**Peace of Mind Section**
- [x] Why webcams matter
- [x] Trust and transparency message
- [x] Feature bullet points

**FAQ Section**
- [x] Webcam availability hours
- [x] Why can't I see my dog
- [x] Audio availability
- [x] Phone access
- [x] Recording policy

**CTA Section**
- [x] Not a client CTA
- [x] Schedule orientation
- [x] Phone number

**Page SEO**
- [ ] Title: "Live Dog Webcams | Watch Your Pup Play | Hound Around Resort"
- [ ] Meta description
- [ ] Schema markup

---

### 8. Legal Pages

#### 8a. Privacy Policy `/privacy`

**Status:** Not Started

- [ ] Page layout
- [ ] Privacy policy content
- [ ] Data collection disclosure
- [ ] Cookie policy
- [ ] Contact info for privacy questions
- [ ] Last updated date

#### 8b. Terms of Service `/terms`

**Status:** Not Started

- [ ] Page layout
- [ ] Terms of service content
- [ ] Service policies
- [ ] Liability disclaimers
- [ ] Last updated date

---

## Phase 2: Design Iterations

### Animation Refinements
- [ ] Review Framer Motion animation timing
- [ ] Ensure reduced motion support
- [ ] Test animation performance on mobile
- [ ] Add loading skeleton states
- [ ] Add page transition animations

### Hover States Polish
- [ ] Review all button hover states
- [ ] Review all link hover states
- [ ] Review card hover effects
- [ ] Ensure consistent timing/easing
- [ ] Test focus states match hover states

### Mobile Optimizations
- [ ] Touch target sizes (48px minimum)
- [ ] Sticky phone button on mobile
- [ ] Mobile form optimizations
- [ ] Swipe gestures for carousels
- [ ] Bottom navigation consideration
- [ ] Test on various screen sizes

### Image Styling
- [ ] Define image aspect ratios per use case
- [ ] Create image placeholder component
- [ ] Add loading blur placeholder
- [ ] Implement lazy loading
- [ ] Add responsive image srcsets
- [ ] Review image border radius consistency

### Spacing Adjustments
- [ ] Review section spacing consistency
- [ ] Mobile vs desktop spacing audit
- [ ] Card internal padding review
- [ ] Typography spacing (margins)
- [ ] Form element spacing

---

## Phase 3: Pre-Launch

### SEO Optimization
- [ ] Install and configure sitemap generation
- [ ] Create robots.txt
- [ ] Implement LocalBusiness schema (homepage)
- [ ] Implement Service schema (service pages)
- [ ] Implement Review schema (testimonials)
- [ ] Implement FAQ schema (FAQ sections)
- [ ] Review all title tags
- [ ] Review all meta descriptions
- [ ] Implement Open Graph tags
- [ ] Implement Twitter Card tags
- [ ] Add canonical URLs
- [ ] Submit sitemap to Google Search Console
- [ ] Submit sitemap to Bing Webmaster Tools

### Performance Audit
- [ ] Run Lighthouse audit
- [ ] Target: Performance score 90+
- [ ] Target: FCP < 1.5s
- [ ] Target: LCP < 2.5s
- [ ] Target: CLS < 0.1
- [ ] Optimize images (WebP, compression)
- [ ] Implement image lazy loading
- [ ] Review bundle size
- [ ] Enable caching headers
- [ ] Test on slow 3G connection

### Accessibility Review
- [ ] Run automated accessibility audit (axe, Lighthouse)
- [ ] WCAG 2.1 AA compliance check
- [ ] Semantic HTML review
- [ ] Heading hierarchy check (h1 → h6)
- [ ] Alt text for all images
- [ ] Form labels and ARIA
- [ ] Keyboard navigation test
- [ ] Screen reader test (VoiceOver/NVDA)
- [ ] Color contrast verification
- [ ] Focus state visibility
- [ ] Skip to main content link
- [ ] Reduced motion support

### Cross-Browser Testing
- [ ] Chrome (desktop + mobile)
- [ ] Safari (desktop + mobile)
- [ ] Firefox (desktop)
- [ ] Edge (desktop)
- [ ] Test iOS Safari
- [ ] Test Android Chrome

### Content Proofread
- [ ] Spell check all pages
- [ ] Grammar review
- [ ] Consistent tone of voice
- [ ] Verify business info accuracy (address, phone, hours)
- [ ] Verify pricing accuracy
- [ ] Review CTAs for clarity
- [ ] Check all links work

---

## Phase 4: Launch

### Domain Setup
- [ ] Purchase/transfer domain (houndaroundresort.com)
- [ ] Configure DNS records
- [ ] Set up domain email (if needed)

### Deployment
- [ ] Set up Vercel project
- [ ] Connect GitHub repository
- [ ] Configure production environment variables
- [ ] Deploy to production
- [ ] Verify production build

### SSL Verification
- [ ] Verify HTTPS enabled
- [ ] Check SSL certificate
- [ ] Force HTTPS redirect
- [ ] Test secure pages

### Analytics Setup
- [ ] Install Google Analytics 4 (or Plausible)
- [ ] Configure conversion goals
- [ ] Set up event tracking
- [ ] Verify data collection

### Form Testing
- [ ] Test contact form submission
- [ ] Verify email delivery
- [ ] Test form validation
- [ ] Test spam protection
- [ ] Test success/error states

### Final Checks
- [ ] Test all navigation links
- [ ] Test all CTA buttons
- [ ] Test phone number links (click-to-call)
- [ ] Test email links
- [ ] Test map links
- [ ] Test social media links
- [ ] Test webcam integration
- [ ] Verify favicon
- [ ] Verify Open Graph preview (share on social)

---

## Phase 5: Post-Launch

### Weekly Tasks (First Month)
- [ ] Review analytics data
- [ ] Monitor form submissions
- [ ] Check for broken links
- [ ] Review webcam functionality
- [ ] Respond to any user feedback

### Monthly Tasks
- [ ] Analytics review
  - [ ] Traffic trends
  - [ ] Top pages
  - [ ] Bounce rate
  - [ ] Conversion rate
- [ ] SEO monitoring
  - [ ] Keyword rankings
  - [ ] Search Console data
  - [ ] Backlink monitoring
- [ ] Content updates
  - [ ] Update holiday hours
  - [ ] Add new testimonials
  - [ ] Update team info if needed
  - [ ] Update pricing if changed

### Quarterly Tasks
- [ ] Performance audit
- [ ] Accessibility review
- [ ] Security updates
- [ ] Dependency updates
- [ ] Content freshness review

### As Needed
- [ ] Add new services
- [ ] Update photos
- [ ] Add blog (optional future feature)
- [ ] Google Business Profile updates
- [ ] Respond to Google reviews

---

## Asset Checklist

### Photography Needed

**Facility**
- [ ] Exterior building shot (daytime)
- [ ] Interior entrance/lobby
- [ ] Indoor play area (multiple angles)
- [ ] Outdoor play area (multiple angles)
- [ ] Pools/water features (summer)
- [ ] Boarding suites (multiple)
- [ ] Grooming station
- [ ] Self-wash station

**Dogs**
- [ ] Dogs playing (candid, various breeds)
- [ ] Dogs sleeping in suites
- [ ] Dogs in grooming
- [ ] Dogs in pool/water
- [ ] Detail shots (paws, nose, toys)

**Staff**
- [ ] Team group photo
- [ ] Individual staff portraits
- [ ] Meagan (groomer) at work
- [ ] Staff interacting with dogs

### AI-Generated Assets
- [ ] Hero images (2-3 options for A/B testing)
- [ ] Service page headers
- [ ] Background textures
- [ ] Empty state illustrations
- [ ] 404 page illustration

### Icons
- [x] Service icons via Lucide (daycare, boarding, grooming, wash)
- [x] Feature icons via Lucide (webcam, suite, play, etc.)
- [x] UI icons via Lucide (menu, close, arrow, phone, email)
- [ ] Custom paw print logo (optional upgrade)

---

## Content Checklist

### Homepage
- [x] Hero headline and subhead
- [x] Trust bar stats (verified current)
- [x] Service descriptions
- [x] Why choose us points
- [x] Testimonials (3 power quotes)
- [x] Final CTA copy

### Service Pages
- [x] Daycare: Overview, features, process, requirements, FAQ
- [x] Boarding: Overview, suite details, what to bring, FAQ
- [x] Grooming: Services list, groomer spotlight, process
- [x] Self-Wash: How it works, what's provided, pricing

### About Page
- [x] Origin story (2013 founding with timeline)
- [x] Mission/values (4 core values)
- [x] Team bios (Meagan, Daycare team)
- [ ] Team photos (placeholders)
- [ ] Facility photos (placeholders)

### Legal Pages
- [ ] Privacy policy content
- [ ] Terms of service content

---

## Notes

### Key Business Info (Verified)
- **Address:** 8607 W Point Douglas Rd S, Cottage Grove, MN 55016
- **Phone:** 651-788-9797
- **Email:** contact@houndaroundresort.com
- **Hours:**
  - Mon-Fri: 6:30 AM - 7:00 PM
  - Saturday: 8:00 AM - 7:00 PM
  - Sunday: 8:00 AM - 6:00 PM
- **Open:** 365 days/year

### Key Differentiators to Emphasize
1. Live webcams (only in SE Metro)
2. Suites, not kennels
3. Family-owned since 2013
4. Play included (not extra cost)
5. Expert staff who know every dog
6. 8,800 sq ft play space

### Testimonial Sources
- Google Reviews (40+ reviews, 4.4 stars)
- Nextdoor Neighborhood Favorite (multiple years)

---

*This checklist is maintained alongside development. Update status as work progresses.*
