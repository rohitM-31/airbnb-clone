export const categories = [
  { id: "amazing-views", label: "Amazing views", icon: "🏞️" },
  { id: "cabins", label: "Cabins", icon: "🛖" },
  { id: "beachfront", label: "Beachfront", icon: "🏖️" },
  { id: "trending", label: "Trending", icon: "🔥" },
  { id: "tiny-homes", label: "Tiny homes", icon: "🏠" },
  { id: "countryside", label: "Countryside", icon: "🌾" },
  { id: "design", label: "Design", icon: "🛋️" },
  { id: "islands", label: "Islands", icon: "🏝️" },
  { id: "lakefront", label: "Lakefront", icon: "🚤" },
  { id: "mansions", label: "Mansions", icon: "🏛️" },
  { id: "treehouses", label: "Treehouses", icon: "🌳" },
  { id: "camping", label: "Camping", icon: "⛺" },
  { id: "arctic", label: "Arctic", icon: "❄️" },
  { id: "domes", label: "Domes", icon: "🔺" },
];

// Shared interior photo pool used to round out each listing's gallery
const interiorShots = {
  living: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
  bedroom: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
  kitchen: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&q=80",
  bathroom: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&q=80",
};

const amenityPool = {
  wifi: { icon: "📶", label: "Fast wifi" },
  kitchen: { icon: "🍳", label: "Full kitchen" },
  parking: { icon: "🚗", label: "Free parking on premises" },
  pool: { icon: "🏊", label: "Private pool" },
  hotTub: { icon: "🛁", label: "Hot tub" },
  fireplace: { icon: "🔥", label: "Indoor fireplace" },
  ac: { icon: "❄️", label: "Air conditioning" },
  washer: { icon: "🧺", label: "Washer & dryer" },
  workspace: { icon: "💻", label: "Dedicated workspace" },
  tv: { icon: "📺", label: "55-inch HDTV" },
  bbq: { icon: "🍖", label: "BBQ grill" },
  petsAllowed: { icon: "🐾", label: "Pets allowed" },
  view: { icon: "🌄", label: "Scenic view" },
  beachAccess: { icon: "🏖️", label: "Beach access" },
  ski: { icon: "🎿", label: "Ski-in / ski-out" },
  balcony: { icon: "🌇", label: "Private balcony" },
};

const offerPool = [
  "Free cancellation before check-in",
  "Self check-in with lockbox",
  "Superhost — highly rated, experienced host",
  "Rare find — this place is usually booked",
  "Great location — 95% of guests rated it 5 stars",
  "Includes airport pickup on request",
];

// Co-hosts who can be assigned to help run any given property
const cohostPool = [
  { name: "Alex", avatar: "https://i.pravatar.cc/150?img=12", role: "Co-host", bio: "Handles check-in and local recommendations." },
  { name: "Priya", avatar: "https://i.pravatar.cc/150?img=47", role: "Co-host", bio: "Takes care of cleaning and turnovers between guests." },
  { name: "Marcus", avatar: "https://i.pravatar.cc/150?img=33", role: "Co-host", bio: "Manages maintenance and is on call for anything urgent." },
  { name: "Yuki", avatar: "https://i.pravatar.cc/150?img=25", role: "Co-host", bio: "Answers messages fast and knows the neighborhood well." },
  { name: "Diego", avatar: "https://i.pravatar.cc/150?img=53", role: "Co-host", bio: "Coordinates early check-ins and late checkouts." },
  { name: "Hannah", avatar: "https://i.pravatar.cc/150?img=44", role: "Co-host", bio: "Curates the welcome basket and area guidebook." },
];

const hostAvatarPool = [
  "https://i.pravatar.cc/150?img=5",
  "https://i.pravatar.cc/150?img=15",
  "https://i.pravatar.cc/150?img=32",
  "https://i.pravatar.cc/150?img=8",
  "https://i.pravatar.cc/150?img=41",
  "https://i.pravatar.cc/150?img=9",
  "https://i.pravatar.cc/150?img=68",
  "https://i.pravatar.cc/150?img=36",
  "https://i.pravatar.cc/150?img=19",
  "https://i.pravatar.cc/150?img=57",
  "https://i.pravatar.cc/150?img=64",
  "https://i.pravatar.cc/150?img=29",
];

// Reviewer pool + comment templates used to generate a review set per listing
const reviewerPool = [
  { name: "Sophia", avatar: "https://i.pravatar.cc/150?img=1" },
  { name: "Liam", avatar: "https://i.pravatar.cc/150?img=13" },
  { name: "Ava", avatar: "https://i.pravatar.cc/150?img=21" },
  { name: "Noah", avatar: "https://i.pravatar.cc/150?img=14" },
  { name: "Mia", avatar: "https://i.pravatar.cc/150?img=45" },
  { name: "Ethan", avatar: "https://i.pravatar.cc/150?img=51" },
  { name: "Isabella", avatar: "https://i.pravatar.cc/150?img=60" },
  { name: "Lucas", avatar: "https://i.pravatar.cc/150?img=6" },
  { name: "Grace", avatar: "https://i.pravatar.cc/150?img=48" },
  { name: "Owen", avatar: "https://i.pravatar.cc/150?img=52" },
];

const reviewMonths = [
  "October 2026", "September 2026", "August 2026", "July 2026",
  "June 2026", "May 2026", "April 2026", "March 2026",
];

function reviewTemplates(listing) {
  const place = listing.location.split(",")[0];
  return [
    `${listing.host} was an incredible host — the place exceeded every photo. We'd book again in a heartbeat.`,
    `Exactly as described and spotlessly clean. ${place} is even more beautiful in person.`,
    `Communication was fast and check-in was seamless. Would highly recommend to anyone visiting ${place}.`,
    `The location can't be beat and the space had everything we needed for a relaxing stay.`,
    `A couple of small maintenance quirks, but the host team resolved them right away. Great stay overall.`,
    `Beautiful place, comfortable beds, and views that didn't disappoint. One of our best trips this year.`,
    `Checked every box for a family trip — space, cleanliness, and a host who really knows the area.`,
    `Quiet, comfortable, and better than the listing photos. We're already planning our next visit.`,
  ];
}

function generateHosts(listing) {
  const primary = {
    name: listing.host,
    avatar: hostAvatarPool[(listing.id - 1) % hostAvatarPool.length],
    role: "Host",
    isSuperhost: listing.isSuperhost,
    bio: `Has been welcoming guests to ${listing.location.split(",")[0]} for ${3 + (listing.id % 6)} years.`,
  };
  const cohostCount = listing.bedrooms >= 3 ? 2 : 1;
  const cohosts = Array.from({ length: cohostCount }, (_, i) => {
    const cohost = cohostPool[(listing.id - 1 + i) % cohostPool.length];
    return { ...cohost, isSuperhost: false };
  });
  return [primary, ...cohosts];
}

function generateReviews(listing) {
  const templates = reviewTemplates(listing);
  const count = 4 + (listing.id % 3); // 4-6 reviews per listing
  return Array.from({ length: count }, (_, i) => {
    const reviewer = reviewerPool[(listing.id * 3 + i) % reviewerPool.length];
    const comment = templates[(listing.id + i) % templates.length];
    const rating = [5, 5, 5, 4][(listing.id + i) % 4];
    return {
      id: `${listing.id}-${i}`,
      name: reviewer.name,
      avatar: reviewer.avatar,
      date: reviewMonths[(listing.id + i) % reviewMonths.length],
      rating,
      comment,
    };
  });
}

function generateRatingBreakdown(listing) {
  const base = listing.rating;
  const jitter = (seed) => Math.round((base - (seed % 3) * 0.05) * 100) / 100;
  return {
    cleanliness: jitter(listing.id),
    accuracy: jitter(listing.id + 1),
    checkIn: jitter(listing.id + 2),
    communication: jitter(listing.id + 3),
    location: jitter(listing.id + 4),
    value: jitter(listing.id + 5),
  };
}

function buildGallery(hero) {
  return [hero, interiorShots.living, interiorShots.bedroom, interiorShots.kitchen, interiorShots.bathroom];
}

export const listings = [
  {
    id: 1,
    title: "Coastal cottage in Big Sur",
    location: "Big Sur, California",
    distance: "412 miles away",
    dates: "Nov 12 – 17",
    price: 245,
    rating: 4.98,
    reviewsCount: 214,
    isGuestFavorite: true,
    host: "Marianne",
    isSuperhost: true,
    maxGuests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 1,
    description:
      "A weathered-wood cottage perched above the Pacific, with a wraparound deck for watching the fog roll in. Wake up to crashing waves and fall asleep under more stars than you've ever seen.",
    image: interiorShots.living,
    heroImage: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80"),
    amenities: [amenityPool.wifi, amenityPool.kitchen, amenityPool.fireplace, amenityPool.view, amenityPool.parking, amenityPool.washer],
    offers: [offerPool[0], offerPool[2], offerPool[4]],
  },
  {
    id: 2,
    title: "Modern loft with skyline views",
    location: "Chicago, Illinois",
    distance: "612 miles away",
    dates: "Dec 3 – 8",
    price: 189,
    rating: 4.87,
    reviewsCount: 156,
    isGuestFavorite: false,
    host: "David",
    isSuperhost: false,
    maxGuests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    description:
      "Floor-to-ceiling windows frame the Chicago skyline in this industrial-chic loft. Exposed brick, a fast espresso machine, and a five-minute walk to the L train.",
    image: interiorShots.kitchen,
    heroImage: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80"),
    amenities: [amenityPool.wifi, amenityPool.workspace, amenityPool.ac, amenityPool.tv, amenityPool.kitchen],
    offers: [offerPool[1], offerPool[4]],
  },
  {
    id: 3,
    title: "Cliffside villa with private pool",
    location: "Santorini, Greece",
    distance: "5,412 miles away",
    dates: "Jan 9 – 14",
    price: 410,
    rating: 4.99,
    reviewsCount: 331,
    isGuestFavorite: true,
    host: "Eleni",
    isSuperhost: true,
    maxGuests: 6,
    bedrooms: 3,
    beds: 4,
    baths: 3,
    description:
      "Carved into the caldera cliffside, this whitewashed villa has an infinity pool that seems to spill into the Aegean. Every room frames a postcard-perfect sunset.",
    image: interiorShots.bedroom,
    heroImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80"),
    amenities: [amenityPool.pool, amenityPool.view, amenityPool.wifi, amenityPool.ac, amenityPool.balcony, amenityPool.kitchen],
    offers: [offerPool[0], offerPool[2], offerPool[3]],
  },
  {
    id: 4,
    title: "Rustic A-frame cabin",
    location: "Lake Tahoe, California",
    distance: "298 miles away",
    dates: "Nov 20 – 25",
    price: 156,
    rating: 4.92,
    reviewsCount: 189,
    isGuestFavorite: false,
    host: "Tom",
    isSuperhost: false,
    maxGuests: 5,
    bedrooms: 2,
    beds: 3,
    baths: 1,
    description:
      "A classic A-frame tucked in the pines, ten minutes from the lake and the slopes. Big timber beams, a wood-burning stove, and a hammock strung between two trees out front.",
    image: interiorShots.living,
    heroImage: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1200&q=80"),
    amenities: [amenityPool.fireplace, amenityPool.ski, amenityPool.wifi, amenityPool.kitchen, amenityPool.parking],
    offers: [offerPool[1], offerPool[4]],
  },
  {
    id: 5,
    title: "Minimalist desert house",
    location: "Joshua Tree, California",
    distance: "521 miles away",
    dates: "Dec 15 – 20",
    price: 220,
    rating: 4.95,
    reviewsCount: 267,
    isGuestFavorite: true,
    host: "Priya",
    isSuperhost: true,
    maxGuests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    description:
      "Concrete, glass, and 360-degree desert views. A soaking tub under the stars, a fire pit for the golden hour, and total silence once the sun goes down.",
    image: interiorShots.bathroom,
    heroImage: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80"),
    amenities: [amenityPool.hotTub, amenityPool.view, amenityPool.wifi, amenityPool.ac, amenityPool.workspace],
    offers: [offerPool[0], offerPool[2], offerPool[4]],
  },
  {
    id: 6,
    title: "Beachfront bungalow",
    location: "Tulum, Mexico",
    distance: "1,204 miles away",
    dates: "Jan 2 – 7",
    price: 175,
    rating: 4.9,
    reviewsCount: 142,
    isGuestFavorite: false,
    host: "Carlos",
    isSuperhost: false,
    maxGuests: 3,
    bedrooms: 1,
    beds: 2,
    baths: 1,
    description:
      "Palm-thatched roof, powder-white sand steps from your door, and a hammock on the porch for afternoon naps. Snorkel gear included.",
    image: interiorShots.bedroom,
    heroImage: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200&q=80"),
    amenities: [amenityPool.beachAccess, amenityPool.wifi, amenityPool.ac, amenityPool.kitchen],
    offers: [offerPool[1], offerPool[3]],
  },
  {
    id: 7,
    title: "Historic brownstone apartment",
    location: "Brooklyn, New York",
    distance: "204 miles away",
    dates: "Nov 28 – Dec 2",
    price: 265,
    rating: 4.85,
    reviewsCount: 198,
    isGuestFavorite: false,
    host: "Rachel",
    isSuperhost: false,
    maxGuests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 1,
    description:
      "Original crown moulding, a wood-burning fireplace, and a stoop that gets the best afternoon light in Fort Greene. Subway two blocks away.",
    image: interiorShots.kitchen,
    heroImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80"),
    amenities: [amenityPool.wifi, amenityPool.fireplace, amenityPool.workspace, amenityPool.washer, amenityPool.kitchen],
    offers: [offerPool[4]],
  },
  {
    id: 8,
    title: "Treehouse retreat",
    location: "Asheville, North Carolina",
    distance: "389 miles away",
    dates: "Dec 10 – 15",
    price: 198,
    rating: 4.97,
    reviewsCount: 301,
    isGuestFavorite: true,
    host: "Jonah",
    isSuperhost: true,
    maxGuests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    description:
      "Suspended 20 feet up in a canopy of oaks, with a wraparound deck and a claw-foot tub. The forest sounds like static and it is the best kind of quiet.",
    image: interiorShots.living,
    heroImage: "https://images.unsplash.com/photo-1517824806704-9040b037703b?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1517824806704-9040b037703b?w=1200&q=80"),
    amenities: [amenityPool.view, amenityPool.hotTub, amenityPool.wifi, amenityPool.fireplace],
    offers: [offerPool[0], offerPool[2], offerPool[3]],
  },
  {
    id: 9,
    title: "Alpine chalet with hot tub",
    location: "Aspen, Colorado",
    distance: "870 miles away",
    dates: "Jan 18 – 23",
    price: 380,
    rating: 4.96,
    reviewsCount: 274,
    isGuestFavorite: true,
    host: "Ingrid",
    isSuperhost: true,
    maxGuests: 8,
    bedrooms: 4,
    beds: 5,
    baths: 3,
    description:
      "Ski-in, ski-out at the base of Ajax. Radiant-heated floors, a chef's kitchen, and a hot tub on the deck with mountain views in every direction.",
    image: interiorShots.bedroom,
    heroImage: "https://images.unsplash.com/photo-1518602164578-cd0074062767?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1518602164578-cd0074062767?w=1200&q=80"),
    amenities: [amenityPool.ski, amenityPool.hotTub, amenityPool.fireplace, amenityPool.wifi, amenityPool.kitchen, amenityPool.parking],
    offers: [offerPool[2], offerPool[4]],
  },
  {
    id: 10,
    title: "Lakeside farmhouse",
    location: "Door County, Wisconsin",
    distance: "455 miles away",
    dates: "Nov 15 – 20",
    price: 142,
    rating: 4.89,
    reviewsCount: 121,
    isGuestFavorite: false,
    host: "Karen",
    isSuperhost: false,
    maxGuests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 2,
    description:
      "A restored 1900s farmhouse with a wraparound porch looking out over the water. Kayaks included, and the orchard out back is fair game for snacking.",
    image: interiorShots.kitchen,
    heroImage: "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200&q=80"),
    amenities: [amenityPool.wifi, amenityPool.kitchen, amenityPool.bbq, amenityPool.parking, amenityPool.petsAllowed],
    offers: [offerPool[1], offerPool[4]],
  },
  {
    id: 11,
    title: "Contemporary hillside villa",
    location: "Malibu, California",
    distance: "349 miles away",
    dates: "Dec 22 – 27",
    price: 520,
    rating: 4.99,
    reviewsCount: 402,
    isGuestFavorite: true,
    host: "Sasha",
    isSuperhost: true,
    maxGuests: 10,
    bedrooms: 5,
    beds: 6,
    baths: 5,
    description:
      "Glass walls fold away to blend indoors and out. An infinity pool overlooks the Pacific, and the primary suite has a private balcony made for sunrise coffee.",
    image: interiorShots.bathroom,
    heroImage: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80"),
    amenities: [amenityPool.pool, amenityPool.view, amenityPool.balcony, amenityPool.ac, amenityPool.wifi, amenityPool.workspace],
    offers: [offerPool[0], offerPool[2], offerPool[3], offerPool[4]],
  },
  {
    id: 12,
    title: "Charming stone cottage",
    location: "Cotswolds, England",
    distance: "3,921 miles away",
    dates: "Jan 5 – 10",
    price: 210,
    rating: 4.94,
    reviewsCount: 176,
    isGuestFavorite: false,
    host: "Oliver",
    isSuperhost: false,
    maxGuests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    description:
      "Honey-colored Cotswold stone, low beamed ceilings, and a garden thick with roses in summer. The village pub is a five-minute stroll down the lane.",
    image: interiorShots.living,
    heroImage: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
    images: buildGallery("https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80"),
    amenities: [amenityPool.wifi, amenityPool.fireplace, amenityPool.kitchen, amenityPool.parking, amenityPool.petsAllowed],
    offers: [offerPool[1], offerPool[4]],
  },
];

// Attach generated co-host teams, reviews, and rating breakdowns to every listing
listings.forEach((listing) => {
  listing.hosts = generateHosts(listing);
  listing.reviews = generateReviews(listing);
  listing.ratingBreakdown = generateRatingBreakdown(listing);
});

export function getListingById(id) {
  return listings.find((l) => String(l.id) === String(id));
}
