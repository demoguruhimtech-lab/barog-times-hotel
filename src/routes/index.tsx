import { createFileRoute } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  BedDouble,
  BriefcaseBusiness,
  CalendarDays,
  CarFront,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleParking,
  Clock3,
  ConciergeBell,
  ExternalLink,
  Gamepad2,
  Hotel,
  Shirt,
  Mail,
  MapPin,
  Menu,
  Mountain,
  Phone,
  Plane,
  ShieldCheck,
  Sparkles,
  Star,
  UtensilsCrossed,
  Users,
  Wifi,
  Wine,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import exterior from "../assets/image.png";
import roomWarm from "../assets/image-2.png";
import restaurantBright from "../assets/image-3.png";
import restaurantService from "../assets/image-4.png";
import diningView from "../assets/image-5.png";
import livingRoom from "../assets/image-6.png";
import lobby from "../assets/image-7.png";
import standardRoom from "../assets/image-8.png";
import hotelDay from "../assets/image-9.png";
import terrace from "../assets/image-10.png";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Barog Times Hotel | Valley View Hotel in Barog, Himachal Pradesh" },
      {
        name: "description",
        content:
          "Experience a comfortable mountain stay at Barog Times on Old Kalka-Shimla Highway in Barog, Solan. Enjoy scenic valley views, comfortable rooms, an on-site restaurant, parking, and warm hospitality.",
      },
      { property: "og:title", content: "Barog Times | A comfortable stay in Barog" },
      {
        property: "og:description",
        content:
          "A warm mountain retreat with valley views, comfortable rooms, and welcoming hospitality in Barog, Himachal Pradesh.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
});

type RoomPreference = "Standard Room" | "Super Deluxe Room" | "Luxury Suite" | "Any Available Room";

type BookingForm = {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  room: RoomPreference;
  message: string;
};

type Amenity = {
  icon: LucideIcon;
  title: string;
  description: string;
  tag?: string;
};

const heroImages = [exterior, terrace, hotelDay];

const galleryItems = [
  {
    image: exterior,
    title: "Barog Times by night",
    alt: "Barog Times hotel exterior illuminated at night",
  },
  {
    image: hotelDay,
    title: "A welcoming mountain address",
    alt: "Barog Times hotel exterior in daylight",
  },
  {
    image: terrace,
    title: "Terrace views",
    alt: "Open terrace with mountain views at Barog Times",
  },
  { image: roomWarm, title: "Warm wood interiors", alt: "Warmly lit guest room with wood details" },
  {
    image: standardRoom,
    title: "A restful room",
    alt: "Comfortable guest bedroom with a neatly made bed",
  },
  { image: livingRoom, title: "Room comforts", alt: "Guest room seating and television area" },
  {
    image: restaurantBright,
    title: "The dining room",
    alt: "Bright dining room with wood details and seating",
  },
  { image: diningView, title: "Dining with a view", alt: "Dining service set near large windows" },
  {
    image: restaurantService,
    title: "Freshly prepared meals",
    alt: "Restaurant buffet service at Barog Times",
  },
  {
    image: lobby,
    title: "Arrive and unwind",
    alt: "Hotel lobby entrance with warm wood and marble",
  },
];

const roomCards = [
  {
    name: "Standard Room",
    eyebrow: "Simple, comfortable, welcoming",
    description:
      "A comfortable accommodation option for guests looking for a practical and relaxing stay in the hills.",
    image: standardRoom,
    features: ["Comfortable guest accommodation", "Warm, restful interiors"],
  },
  {
    name: "Super Deluxe Room",
    eyebrow: "More room to settle in",
    description:
      "A considered stay with reported hill and valley views, with balcony options available in select rooms.",
    image: roomWarm,
    features: ["Hill and valley views reported", "Balcony options where available"],
  },
  {
    name: "Luxury Suite",
    eyebrow: "A spacious-style stay",
    description:
      "A premium accommodation category for guests who prefer a little more room to relax during their mountain escape.",
    image: livingRoom,
    features: ["Spacious-style accommodation", "Comfortable living area"],
  },
];

const amenities: Amenity[] = [
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    description: "Stay connected during your time in the hills.",
    tag: "Complimentary",
  },
  {
    icon: CarFront,
    title: "On-site parking",
    description: "Convenient parking at the property.",
    tag: "Complimentary",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant",
    description: "Freshly prepared meals at Times Restaurant.",
  },
  { icon: ConciergeBell, title: "Room service", description: "Enjoy added ease during your stay." },
  {
    icon: Mountain,
    title: "Open terrace",
    description: "Relax outdoors with mountain surroundings.",
  },
  {
    icon: BedDouble,
    title: "Valley views",
    description: "Balcony and valley views where available.",
  },
  { icon: Shirt, title: "Laundry service", description: "A practical service for longer stays." },
  { icon: Gamepad2, title: "Indoor games", description: "Unwind with an easy indoor activity." },
  {
    icon: BriefcaseBusiness,
    title: "Business centre",
    description: "A useful space for work while travelling.",
  },
  {
    icon: Plane,
    title: "Airport shuttle",
    description: "Available as a paid service.",
    tag: "Paid service",
  },
  { icon: Wine, title: "Bar / lounge", description: "A relaxed space to enjoy the evening." },
  { icon: Hotel, title: "Comfortable rooms", description: "A warm base for your Barog stay." },
];

const destinations = [
  {
    name: "Barog",
    detail:
      "A peaceful hill destination in Solan district, surrounded by scenic landscapes and mountain roads.",
    label: "At your doorstep",
  },
  {
    name: "Barog Railway Station",
    detail:
      "A heritage railway landmark and a memorable way to experience the character of the hills.",
    label: "Nearby landmark",
  },
  {
    name: "Solan",
    detail:
      "A nearby town for shopping, local experiences, and convenient access to the surrounding hills.",
    label: "Explore locally",
  },
  {
    name: "Kasauli",
    detail:
      "A popular hill destination with a colonial character, peaceful atmosphere, and scenic surroundings.",
    label: "A day to remember",
  },
];

const initialForm: BookingForm = {
  name: "",
  phone: "",
  email: "",
  checkIn: "",
  checkOut: "",
  adults: "2",
  children: "0",
  room: "Any Available Room",
  message: "",
};

function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [form, setForm] = useState<BookingForm>(initialForm);
  const [formError, setFormError] = useState("");
  const [formSent, setFormSent] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const bookingFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onScroll = (): void => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroImages.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight")
        setLightboxIndex((current) => (current === null ? 0 : (current + 1) % galleryItems.length));
      if (event.key === "ArrowLeft")
        setLightboxIndex((current) =>
          current === null ? 0 : (current - 1 + galleryItems.length) % galleryItems.length,
        );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex]);

  const closeMenu = (): void => setMenuOpen(false);

  const openRoomEnquiry = (room: RoomPreference): void => {
    setForm((current) => ({ ...current, room }));
    scrollToSection("booking");
    window.setTimeout(
      () => bookingFormRef.current?.querySelector<HTMLInputElement>("input")?.focus(),
      600,
    );
  };

  const handleBookingSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setFormError("");
    setFormSent(false);

    if (
      !form.name.trim() ||
      !form.phone.trim() ||
      !form.email.trim() ||
      !form.checkIn ||
      !form.checkOut
    ) {
      setFormError("Please complete your name, phone, email, and stay dates.");
      return;
    }
    if (!/^[+]?([\d\s-]){10,}$/.test(form.phone.trim())) {
      setFormError("Please enter a valid phone number.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    if (new Date(form.checkOut) <= new Date(form.checkIn)) {
      setFormError("Check-out must be after check-in.");
      return;
    }

    const message = [
      "Hello Barog Times, I would like to make a booking enquiry.",
      `Guest name: ${form.name}`,
      `Contact number: ${form.phone}`,
      `Email: ${form.email}`,
      `Check-in: ${form.checkIn}`,
      `Check-out: ${form.checkOut}`,
      `Adults: ${form.adults}`,
      `Children: ${form.children}`,
      `Room preference: ${form.room}`,
      `Additional message: ${form.message || "None"}`,
    ].join("\n");

    window.open(
      `https://wa.me/919805479790?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setFormSent(true);
  };

  const lightboxItem = lightboxIndex === null ? undefined : galleryItems[lightboxIndex];

  return (
    <div className="site-shell">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Hotel",
          name: "Barog Times",
          url: "https://barogtimes.com",
          telephone: ["+91 80547 97900", "+91 97804 44440"],
          email: ["puneetverma13@gmail.com", "holidayplanners13@gmail.com"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Old Kalka-Shimla Highway, Opposite Bee Gee Tata Motors",
            addressLocality: "Barog",
            addressRegion: "Himachal Pradesh",
            postalCode: "173229",
            addressCountry: "IN",
          },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.4", reviewCount: "336" },
        })}
      </script>

      <header className={`site-nav ${isScrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Barog Times home">
          <span className="brand-mark">
            <Hotel size={20} strokeWidth={1.5} />
          </span>
          <span>
            <strong>Barog Times</strong>
            <small>Mountain hospitality</small>
          </span>
        </a>
        <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
          {["about", "rooms", "restaurant", "amenities", "gallery", "contact"].map((item) => (
            <a key={item} href={`#${item}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
          <a className="nav-cta" href="#booking" onClick={closeMenu}>
            Book your stay <ArrowRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((current) => !current)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section id="home" className="hero-section">
          <div className="hero-images" aria-hidden="true">
            {heroImages.map((image, index) => (
              <img
                key={image}
                src={image}
                alt=""
                className={index === heroIndex ? "is-active" : ""}
              />
            ))}
          </div>
          <div className="hero-overlay" />
          <div className="hero-content page-width">
            <div className="hero-kicker">
              <span className="eyebrow-line" /> Old Kalka-Shimla Highway{" "}
              <span className="eyebrow-dot">·</span> Barog, Himachal Pradesh
            </div>
            <h1>
              Experience the beauty of Barog, <em>stay in comfort.</em>
            </h1>
            <p>
              Welcome to Barog Times — your comfortable mountain getaway with scenic valley views,
              warm hospitality, and a relaxed stay in the beautiful hills of Himachal Pradesh.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#rooms">
                Explore our rooms <ArrowRight size={17} />
              </a>
              <a className="button button-outline-light" href="#booking">
                Book your stay
              </a>
              <a className="hero-call" href="tel:+918054797900">
                <Phone size={17} /> Call now
              </a>
            </div>
            <div className="hero-proof">
              <div className="rating-lockup">
                <span className="rating-number">4.4</span>
                <span className="stars" aria-label="4.4 out of 5 stars">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} />
                </span>
                <span>336 Google reviews</span>
              </div>
              <span className="proof-divider" />
              <span className="proof-location">
                <MapPin size={15} /> 1.2 km from Barog Railway Station
              </span>
            </div>
          </div>
          <div className="hero-controls" aria-label="Hero image controls">
            <div className="hero-dots">
              {heroImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={index === heroIndex ? "is-active" : ""}
                  onClick={() => setHeroIndex(index)}
                  aria-label={`Show hero image ${index + 1}`}
                />
              ))}
            </div>
            <span className="hero-counter">
              0{heroIndex + 1} <span>/ 0{heroImages.length}</span>
            </span>
          </div>
          <a className="scroll-prompt" href="#about">
            <span>Scroll to explore</span>
            <ArrowDown size={18} />
          </a>
        </section>

        <section id="about" className="section section-cream about-section">
          <div className="page-width about-grid">
            <div className="about-media reveal">
              <img src={hotelDay} alt="Barog Times hotel exterior in the hills" loading="lazy" />
              <div className="image-stamp">
                <span>Since</span>
                <strong>Barog</strong>
                <span>Times</span>
              </div>
            </div>
            <div className="about-copy reveal reveal-delay-1">
              <p className="section-label">A place to pause</p>
              <h2>
                A comfortable stay in the <em>heart of Barog.</em>
              </h2>
              <p className="lead">
                Barog Times welcomes travellers to enjoy a relaxing mountain stay in the beautiful
                surroundings of Barog, Himachal Pradesh.
              </p>
              <p>
                Conveniently situated along the Old Kalka-Shimla Highway, opposite Bee Gee Tata
                Motors, our property offers easy road access, scenic hill surroundings, comfortable
                accommodation, and a welcoming hospitality experience.
              </p>
              <div className="highlight-list">
                <span>
                  <Sparkles size={18} /> Scenic valley and hill views
                </span>
                <span>
                  <CarFront size={18} /> Convenient highway location & parking
                </span>
                <span>
                  <ConciergeBell size={18} /> Approachable, cooperative staff
                </span>
                <span>
                  <UtensilsCrossed size={18} /> On-site dining
                </span>
              </div>
              <a className="text-link" href="#rooms">
                Discover your room <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section id="rooms" className="section section-ivory rooms-section">
          <div className="page-width">
            <div className="section-heading reveal">
              <div>
                <p className="section-label">Stay awhile</p>
                <h2>
                  Rooms made for <em>mountain mornings.</em>
                </h2>
              </div>
              <p className="heading-note">
                A considered selection of comfortable accommodation for quiet getaways, family
                stays, and easy stopovers in the hills.
              </p>
            </div>
            <div className="room-grid">
              {roomCards.map((room, index) => (
                <article className={`room-card reveal reveal-delay-${index + 1}`} key={room.name}>
                  <div className="room-image">
                    <img src={room.image} alt={`${room.name} at Barog Times`} loading="lazy" />
                    <span className="room-number">0{index + 1}</span>
                  </div>
                  <div className="room-body">
                    <p className="card-eyebrow">{room.eyebrow}</p>
                    <h3>{room.name}</h3>
                    <p>{room.description}</p>
                    <div className="room-features">
                      {room.features.map((feature) => (
                        <span key={feature}>
                          <CheckCircle2 size={15} /> {feature}
                        </span>
                      ))}
                    </div>
                    <button
                      className="card-link"
                      type="button"
                      onClick={() => openRoomEnquiry(room.name as RoomPreference)}
                    >
                      Enquire now <ArrowRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <p className="rates-note">
              <Clock3 size={16} /> Room rates are subject to dates, availability, and booking plans.
              Contact us for the latest tariff.
            </p>
          </div>
        </section>

        <section className="view-section">
          <div className="view-image-wrap">
            <img
              src={terrace}
              alt="Mountain view from the open terrace at Barog Times"
              loading="lazy"
            />
            <div className="view-overlay" />
          </div>
          <div className="view-content page-width reveal">
            <p className="section-label light">The view from here</p>
            <h2>
              Wake up to beautiful <em>valley views.</em>
            </h2>
            <p>
              Slow mornings feel different in Barog. Find a quiet corner on the terrace, watch the
              light move across the hills, and let the mountain air set the pace.
            </p>
            <div className="view-tags">
              <span>Scenic hill surroundings</span>
              <span>Open terrace seating</span>
              <span>Balcony views where available</span>
            </div>
          </div>
        </section>

        <section id="restaurant" className="section section-cream dining-section">
          <div className="page-width dining-grid">
            <div className="dining-copy reveal">
              <p className="section-label">At the table</p>
              <h2>
                Good food, beautiful views & <em>memorable moments.</em>
              </h2>
              <p className="lead">
                Enjoy freshly prepared meals and a comfortable dining experience at Times
                Restaurant.
              </p>
              <p>
                Whether you are travelling through the hills or staying at Barog Times, the on-site
                restaurant offers a convenient place to enjoy your meals, with a warm setting and a
                welcoming atmosphere.
              </p>
              <div className="dining-points">
                <span>
                  <UtensilsCrossed size={18} /> On-site restaurant
                </span>
                <span>
                  <ConciergeBell size={18} /> Room service
                </span>
                <span>
                  <Wine size={18} /> Bar / lounge area
                </span>
              </div>
              <a className="button button-dark" href="tel:+918054797900">
                Call to enquire <Phone size={16} />
              </a>
            </div>
            <div className="dining-collage reveal reveal-delay-1">
              <img
                className="dining-main"
                src={restaurantBright}
                alt="Times Restaurant dining room"
                loading="lazy"
              />
              <img
                className="dining-small"
                src={restaurantService}
                alt="Freshly prepared restaurant buffet service"
                loading="lazy"
              />
              <span className="collage-caption">Times Restaurant</span>
            </div>
          </div>
        </section>

        <section id="amenities" className="section section-ivory amenities-section">
          <div className="page-width">
            <div className="section-heading centered reveal">
              <div>
                <p className="section-label">Thoughtful comforts</p>
                <h2>
                  Everything you need for an <em>easy stay.</em>
                </h2>
              </div>
              <p className="heading-note">
                From the practical to the pleasurable, enjoy the comforts that make a mountain stay
                feel effortless.
              </p>
            </div>
            <div className="amenity-grid">
              {amenities.map((amenity, index) => (
                <article
                  className={`amenity-card reveal reveal-delay-${(index % 3) + 1}`}
                  key={amenity.title}
                >
                  <div className="amenity-icon">
                    <amenity.icon size={21} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3>{amenity.title}</h3>
                    <p>{amenity.description}</p>
                    {amenity.tag && <span className="amenity-tag">{amenity.tag}</span>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-green destinations-section">
          <div className="page-width">
            <div className="section-heading destinations-heading reveal">
              <div>
                <p className="section-label light">Go a little further</p>
                <h2>
                  Discover the beauty of the hills <em>around Barog.</em>
                </h2>
              </div>
              <p className="heading-note">
                A scenic base for wandering, exploring, and finding your own favourite corner of
                Himachal Pradesh.
              </p>
            </div>
            <div className="destination-grid">
              {destinations.map((destination, index) => (
                <article
                  className={`destination-card reveal reveal-delay-${(index % 3) + 1}`}
                  key={destination.name}
                >
                  <span className="destination-index">0{index + 1}</span>
                  <Mountain size={22} strokeWidth={1.4} />
                  <p>{destination.label}</p>
                  <h3>{destination.name}</h3>
                  <span className="destination-line" />
                  <div className="destination-detail">{destination.detail}</div>
                  <ArrowRight className="destination-arrow" size={18} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-cream reviews-section">
          <div className="page-width reviews-grid">
            <div className="review-score reveal">
              <p className="section-label">The Barog Times feeling</p>
              <div className="score-number">4.4</div>
              <div className="score-stars">
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} fill="currentColor" />
                <Star size={18} />
              </div>
              <p className="score-caption">out of 5 on Google</p>
              <strong>336 Google Reviews</strong>
              <a
                className="text-link"
                href="https://www.google.com/maps/search/?api=1&query=Barog+Times+Old+Kalka+Shimla+Highway+Barog+Solan"
                target="_blank"
                rel="noreferrer"
              >
                Read on Google <ExternalLink size={14} />
              </a>
            </div>
            <div className="review-copy reveal reveal-delay-1">
              <span className="quote-mark">“</span>
              <h2>
                Warm hospitality, scenic views, and a stay that feels <em>easy.</em>
              </h2>
              <p>
                Guests often appreciate the helpful and cooperative staff, scenic balcony and valley
                views, homely food, convenient roadside location, parking convenience, and
                comfortable mountain stay.
              </p>
              <div className="review-note">
                <ShieldCheck size={19} />
                <span>Experiences may vary by room category and stay.</span>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="section section-ivory gallery-section">
          <div className="page-width">
            <div className="section-heading reveal">
              <div>
                <p className="section-label">A glimpse inside</p>
                <h2>
                  Small moments, <em>beautifully kept.</em>
                </h2>
              </div>
              <p className="heading-note">
                Explore the warm interiors, relaxed dining spaces, and mountain-facing corners of
                Barog Times.
              </p>
            </div>
            <div className="gallery-grid">
              {galleryItems.map((item, index) => (
                <button
                  type="button"
                  className={`gallery-item gallery-item-${index + 1} reveal reveal-delay-${(index % 3) + 1}`}
                  key={item.title}
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${item.title} photo`}
                >
                  <img src={item.image} alt={item.alt} loading="lazy" />
                  <span className="gallery-hover">
                    <span>{item.title}</span>
                    <span className="gallery-plus">+</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="booking" className="booking-section">
          <div className="booking-backdrop">
            <img src={roomWarm} alt="" loading="lazy" />
            <div />
          </div>
          <div className="page-width booking-layout">
            <div className="booking-intro reveal">
              <p className="section-label light">Your mountain stay awaits</p>
              <h2>
                Plan your stay at <em>Barog Times.</em>
              </h2>
              <p>
                Tell us a little about your plans and we will help you find the right stay. This is
                an enquiry only — availability and rates are confirmed directly by the property.
              </p>
              <div className="booking-contact">
                <a href="tel:+918054797900">
                  <Phone size={17} /> +91 80547 97900
                </a>
                <a href="mailto:puneetverma13@gmail.com">
                  <Mail size={17} /> puneetverma13@gmail.com
                </a>
              </div>
            </div>
            <form
              className="booking-form reveal reveal-delay-1"
              ref={bookingFormRef}
              onSubmit={handleBookingSubmit}
              noValidate
            >
              <div className="form-header">
                <span>Booking enquiry</span>
                <span>
                  <span className="required-dot" /> Required fields
                </span>
              </div>
              <div className="form-grid">
                <label>
                  Guest name{" "}
                  <input
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, name: event.target.value }))
                    }
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                </label>
                <label>
                  Phone number{" "}
                  <input
                    value={form.phone}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, phone: event.target.value }))
                    }
                    placeholder="+91"
                    inputMode="tel"
                    autoComplete="tel"
                  />
                </label>
                <label>
                  Email address{" "}
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, email: event.target.value }))
                    }
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </label>
                <span />
                <label>
                  Check-in{" "}
                  <span className="input-icon">
                    <CalendarDays size={16} />
                    <input
                      type="date"
                      value={form.checkIn}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, checkIn: event.target.value }))
                      }
                    />
                  </span>
                </label>
                <label>
                  Check-out{" "}
                  <span className="input-icon">
                    <CalendarDays size={16} />
                    <input
                      type="date"
                      value={form.checkOut}
                      min={form.checkIn || new Date().toISOString().split("T")[0]}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, checkOut: event.target.value }))
                      }
                    />
                  </span>
                </label>
                <label>
                  Adults{" "}
                  <span className="input-icon">
                    <Users size={16} />
                    <select
                      value={form.adults}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, adults: event.target.value }))
                      }
                    >
                      {["1", "2", "3", "4", "5+"].map((value) => (
                        <option key={value}>{value}</option>
                      ))}
                    </select>
                  </span>
                </label>
                <label>
                  Children{" "}
                  <span className="input-icon">
                    <Users size={16} />
                    <select
                      value={form.children}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, children: event.target.value }))
                      }
                    >
                      {["0", "1", "2", "3+"].map((value) => (
                        <option key={value}>{value}</option>
                      ))}
                    </select>
                  </span>
                </label>
                <label className="full-field">
                  Room preference{" "}
                  <span className="input-icon">
                    <BedDouble size={16} />
                    <select
                      value={form.room}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          room: event.target.value as RoomPreference,
                        }))
                      }
                    >
                      <option>Standard Room</option>
                      <option>Super Deluxe Room</option>
                      <option>Luxury Suite</option>
                      <option>Any Available Room</option>
                    </select>
                  </span>
                </label>
                <label className="full-field">
                  Additional message{" "}
                  <textarea
                    value={form.message}
                    onChange={(event) =>
                      setForm((current) => ({ ...current, message: event.target.value }))
                    }
                    placeholder="Anything you would like us to know?"
                    rows={3}
                  />
                </label>
              </div>
              {formError && (
                <div className="form-message form-error">
                  <AlertCircle size={17} /> {formError}
                </div>
              )}
              {formSent && (
                <div className="form-message form-success">
                  <CheckCircle2 size={17} /> Your enquiry is ready in WhatsApp. Please send it to
                  contact the property.
                </div>
              )}
              <button className="button button-gold form-submit" type="submit">
                Send booking enquiry on WhatsApp <ArrowRight size={17} />
              </button>
              <p className="form-disclaimer">
                By sending an enquiry, you are asking the property to respond with current
                availability and tariff. No reservation is confirmed by this form.
              </p>
            </form>
          </div>
        </section>

        <section className="section section-cream info-section">
          <div className="page-width info-grid">
            <div className="info-block reveal">
              <div className="info-icon">
                <Clock3 size={22} />
              </div>
              <div>
                <p className="section-label">A little planning</p>
                <h3>Check-in & check-out</h3>
                <div className="timing-row">
                  <span>Check-in</span>
                  <strong>2:00 PM</strong>
                </div>
                <div className="timing-row">
                  <span>Check-out</span>
                  <strong>11:00 AM</strong>
                </div>
                <p>
                  Check-in timings may vary depending on the booking plan. Please contact the
                  property directly to confirm your expected arrival time and any special
                  arrangements.
                </p>
              </div>
            </div>
            <div className="info-block reveal reveal-delay-1">
              <div className="info-icon">
                <ShieldCheck size={22} />
              </div>
              <div>
                <p className="section-label">Good to know</p>
                <h3>Hotel policies</h3>
                <ul className="policy-list">
                  <li>Valid government-issued identification is required at check-in.</li>
                  <li>Accepted ID examples include Aadhaar, Passport, and Driving Licence.</li>
                  <li>Outside food is not permitted.</li>
                  <li>
                    Room availability and rates depend on the selected dates and booking plan.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section section-ivory contact-section">
          <div className="page-width">
            <div className="section-heading reveal">
              <div>
                <p className="section-label">Find your way here</p>
                <h2>
                  Come up to <em>Barog.</em>
                </h2>
              </div>
              <p className="heading-note">
                Easy road access, a scenic setting, and a warm welcome waiting at the end of the
                journey.
              </p>
            </div>
            <div className="contact-grid">
              <div className="contact-card reveal">
                <div className="contact-brand">
                  <span className="brand-mark dark">
                    <Hotel size={20} strokeWidth={1.5} />
                  </span>
                  <div>
                    <strong>Barog Times</strong>
                    <span>Hotel · Restaurant · Accommodation</span>
                  </div>
                </div>
                <div className="contact-detail">
                  <MapPin size={18} />
                  <p>
                    Old Kalka-Shimla Highway,
                    <br />
                    Opposite Bee Gee Tata Motors,
                    <br />
                    Barog, Solan, Himachal Pradesh 173229, India.
                  </p>
                </div>
                <div className="contact-links">
                  <a href="tel:+918054797900">
                    <Phone size={16} /> +91 80547 97900
                  </a>
                  <a href="tel:+919780444440">
                    <Phone size={16} /> +91 97804 44440
                  </a>
                  <a href="mailto:puneetverma13@gmail.com">
                    <Mail size={16} /> puneetverma13@gmail.com
                  </a>
                  <a href="mailto:holidayplanners13@gmail.com">
                    <Mail size={16} /> holidayplanners13@gmail.com
                  </a>
                </div>
                <a
                  className="button button-dark directions-button"
                  href="https://www.google.com/maps/search/?api=1&query=Barog+Times+Old+Kalka+Shimla+Highway+Barog+Solan"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions <ExternalLink size={16} />
                </a>
              </div>
              <div className="map-wrap reveal reveal-delay-1">
                <iframe
                  title="Map showing the location of Barog Times"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.6704320136705!2d77.07162891120656!3d30.895879274399654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f87b079f0f509%3A0x9fc1aa6aa1c2303e!2sBarog%20Times!5e0!3m2!1sen!2sin!4v1797913280924!5m2!1sen!2sin"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-top">
          <div className="footer-brand">
            <a className="brand" href="#home">
              <span className="brand-mark">
                <Hotel size={20} strokeWidth={1.5} />
              </span>
              <span>
                <strong>Barog Times</strong>
                <small>Mountain hospitality</small>
              </span>
            </a>
            <p>
              A comfortable mountain stay in Barog, Himachal Pradesh — with scenic views, thoughtful
              comforts, and a warm welcome.
            </p>
            <a
              className="footer-directions"
              href="https://www.google.com/maps/search/?api=1&query=Barog+Times+Old+Kalka+Shimla+Highway+Barog+Solan"
              target="_blank"
              rel="noreferrer"
            >
              Old Kalka-Shimla Highway, Barog <ExternalLink size={14} />
            </a>
          </div>
          <div className="footer-column">
            <p>Explore</p>
            <a href="#about">About Barog Times</a>
            <a href="#rooms">Rooms & stays</a>
            <a href="#restaurant">Times Restaurant</a>
            <a href="#gallery">Photo gallery</a>
          </div>
          <div className="footer-column">
            <p>Connect</p>
            <a href="#booking">Booking enquiry</a>
            <a href="#contact">Contact & location</a>
            <a href="tel:+918054797900">+91 80547 97900</a>
            <a href="mailto:puneetverma13@gmail.com">puneetverma13@gmail.com</a>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© {new Date().getFullYear()} Barog Times. All rights reserved.</span>
          <span>Barog · Solan · Himachal Pradesh</span>
        </div>
      </footer>

      {lightboxItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo viewer"
          >
            <X size={24} />
          </button>
          <button
            className="lightbox-arrow lightbox-prev"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex((current) =>
                current === null ? 0 : (current - 1 + galleryItems.length) % galleryItems.length,
              );
            }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={28} />
          </button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={lightboxItem.image} alt={lightboxItem.alt} />
            <figcaption>{lightboxItem.title}</figcaption>
          </figure>
          <button
            className="lightbox-arrow lightbox-next"
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxIndex((current) =>
                current === null ? 0 : (current + 1) % galleryItems.length,
              );
            }}
            aria-label="Next photo"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}

      <a className="floating-call" href="tel:+918054797900" aria-label="Call Barog Times">
        <Phone size={19} />
      </a>
    </div>
  );
}
