import type { GalleryItem, Testimonial } from "@/types/cms";

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Opening Gavel — TGYS Chapter 3",
    caption: "1,111+ delegates gathered at Shaheed Sukhdev College of Business Studies (University of Delhi) as the Secretary-General declared Chapter 3 open.",
    conference: "The Griffin Youth Summit Ch. 3",
    category: "Gavel & Crisis",
    imageUrl: "/images/gallery-gavel.svg",
    aspect: "tall",
  },
  {
    id: "gal-2",
    title: "Moderated Caucus Intensity",
    caption: "High-tempo bilateral points of order during the Global Chessboard Security Council crisis midnight update.",
    conference: "Goenka MUN Circuit",
    category: "Debate",
    imageUrl: "/images/gallery-debate.svg",
    aspect: "wide",
  },
  {
    id: "gal-3",
    title: "Championship Laurels & Merit Trophies",
    caption: "Handcrafted obsidian-and-gold Griffin trophies awarded across Best Delegation, High Commendation & Best Performer tiers.",
    conference: "TGYS • ₹2.63L Award Pool",
    category: "Awards",
    imageUrl: "/images/gallery-awards.svg",
    aspect: "square",
  },
  {
    id: "gal-4",
    title: "GD Goenka Institutional Colonnade",
    caption: "Turnkey campus assembly uniting faculty patrons, school dignitaries, and first-time student diplomats.",
    conference: "GDGPV MUN & GMUN 4.0",
    category: "Campus & Socials",
    imageUrl: "/images/conf-goenka.svg",
    aspect: "wide",
  },
  {
    id: "gal-5",
    title: "Indian Rajyaniti Floor Debate",
    caption: "Constitutional arguments echoing across AIPPM benches with vetted University of Delhi Executive Board moderators.",
    conference: "TGYS Chapter 4 Track",
    category: "Debate",
    imageUrl: "/images/conf-tgys4.svg",
    aspect: "square",
  },
  {
    id: "gal-6",
    title: "Delhi to Siliguri Summit Horizon",
    caption: "Bringing flagship youth diplomacy 1,400 km eastward to North Bengal schools under the Siliguri Chapter banner.",
    conference: "Griffin Global Youth Forum '26",
    category: "Campus & Socials",
    imageUrl: "/images/conf-siliguri.svg",
    aspect: "tall",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-inst-1",
    category: "Institutional",
    quote:
      "Partnering with Griffin Ventures elevated our campus MUN from a routine school activity into a benchmark academic summit. Their Secretariat handled Executive Board vetting, delegate training, and auditorium discipline with remarkable institutional poise.",
    authorName: "Dr. Meenakshi Verma",
    authorRole: "Principal & Patron",
    institution: "GD Goenka Circuit Partner Campus, Delhi NCR",
    edition: "Goenka MUN Series",
    rating: "Institutional Endorsement",
  },
  {
    id: "test-inst-2",
    category: "Institutional",
    quote:
      "What sets Nayan Bansal and his team apart is accountability. From MSME-verified documentation to structured Faculty Advisor briefings, parents and school leadership felt complete confidence entrusting over 400 students to their floor.",
    authorName: "Raghavendra Kulkarni",
    authorRole: "MUN Faculty Coordinator",
    institution: "Rohini Partner School Circuit, New Delhi",
    edition: "DIPS MUN '26 & Intra Series",
    rating: "Turnkey Execution",
  },
  {
    id: "test-inst-3",
    category: "Institutional",
    quote:
      "Collaborating on TGYS Chapter 3 at SSCBS proved that youth-led secretariats can command over 1,100 delegates smoothly. Their crisis pacing, cash-pool transparency, and campus coordination were genuinely collegiate-grade.",
    authorName: "Prof. & Society Council",
    authorRole: "Host Academic Committee",
    institution: "CBS MUN Society Collaborations, DU",
    edition: "TGYS Chapter 3",
    rating: "4.56 / 5 Edition Benchmark",
  },
  {
    id: "test-del-1",
    category: "Delegate",
    quote:
      "My very first MUN was in the Rookie Revolution track, and two editions later I won Best Delegation in UNGA Double Delegation at SSCBS. Griffin chairs actually teach you diplomacy instead of intimidating first-timers.",
    authorName: "Vanshika Arora",
    authorRole: "Best Delegation Winner (Grade XI)",
    institution: "GD Goenka Public School, Paschim Vihar",
    edition: "TGYS Chapter 3",
    rating: "5.0 / 5",
  },
  {
    id: "test-del-2",
    category: "Delegate",
    quote:
      "Spotlight Syndicate's Mock IPL Auction and Football Auction House are unmatched in Delhi. You get the analytical adrenaline of high-stakes bidding paired with real International Press accountability—plus zero delays on awards.",
    authorName: "Devansh Tandon",
    authorRole: "Best Team Laureate",
    institution: "University of Delhi Circuit",
    edition: "TGYS Chapter 3 & 4",
    rating: "4.8 / 5",
  },
  {
    id: "test-del-3",
    category: "Delegate",
    quote:
      "Seeing Griffin Ventures expand to Siliguri means North Bengal students finally get the exact research standards, background guides, and podium energy we used to only watch from Delhi reels.",
    authorName: "Srijan Chakraborty",
    authorRole: "Student Ambassador",
    institution: "Siliguri Inter-School Delegation",
    edition: "Griffin Global Youth Forum '26",
    rating: "Interstate Chapter",
  },
];
