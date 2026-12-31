import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  QrCode,
  Smartphone,
  ShoppingBag,
  Bell,
  ChefHat,
  Activity,
  Utensils,
  Receipt,
  LayoutGrid,
  PhoneCall,
  BellRing,
  MonitorSmartphone,
  Leaf,
  Clock3,
  Layers,
  ChartNoAxesCombined,
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RestoraVisual from "../components/RestoraVisual";
import { whatsappUrl } from "../components/WhatsAppContact";
import Seo from "../components/Seo";
import { RESTORA_DESCRIPTION, RESTORA_TITLE, restoraStructuredData } from "../seo";

const features = [
  { icon: QrCode, title: "QR Menu", description: "Guests scan a table QR code to browse the digital menu and place orders." },
  { icon: Activity, title: "Live Order Tracking", description: "Track orders from confirmation to preparation and service." },
  { icon: LayoutGrid, title: "Draggable Table Layout", description: "Arrange tables visually and monitor occupancy." },
  { icon: PhoneCall, title: "Waiter Call Assistance", description: "Guests can call their waiter directly from the table." },
  { icon: MonitorSmartphone, title: "Progressive Web App (PWA)", description: "Access RESTORA across phones, tablets and desktops." },
  { icon: BellRing, title: "Push Notifications", description: "Staff receive alerts for orders, assistance calls and bill requests." },
];

const benefits = [
  { icon: MonitorSmartphone, title: "No Software Installation", description: "Access RESTORA directly through a browser." },
  { icon: Leaf, title: "No Paper Menus", description: "Replace printed menus with digital menus." },
  { icon: Clock3, title: "Less Waiting", description: "Guests can order and request assistance from their tables." },
  { icon: Layers, title: "Smarter Operations", description: "Connect waiters, kitchen staff and cashiers in real time." },
  { icon: Receipt, title: "Digital KOT", description: "Send Kitchen Order Tickets (KOTs) directly to the kitchen display and track preparation without paper." },
  { icon: ChartNoAxesCombined, title: "Easy Management", description: "Manage tables, menus, employees and revenue from one dashboard." },
];

const scenes = [
  {
    number: "01",
    eyebrow: "Step 01 · At the table",
    title: "Every table has",
    accent: "its own QR code.",
    description:
      "A unique RESTORA QR code is placed on every restaurant table. Guests simply scan it using their mobile phone to get started.",
    icon: QrCode,
    visual: "qr",
    label: "TABLE QR CODE",
  },
  {
    number: "02",
    eyebrow: "Step 02 · Explore",
    title: "The menu is",
    accent: "in their hands.",
    description:
      "The digital menu opens instantly on the guest’s mobile. They can explore food categories, discover dishes and view prices without installing an app.",
    icon: Smartphone,
    visual: "menu",
    label: "DIGITAL MENU",
  },
  {
    number: "03",
    eyebrow: "Step 03 · Place order",
    title: "Choose food.",
    accent: "Place your order.",
    description:
      "Guests select their favourite dishes, customise their order and submit it directly from their table.",
    icon: ShoppingBag,
    visual: "ecosystem",
    label: "GUEST ORDERING",
  },
 
{
  number: "04",
  eyebrow: "Step 04 · Waiter confirms",
  title: "The waiter confirms.",
  accent: "Then the kitchen gets it.",
  description:
    "The waiter reviews and confirms the guest's order. Once confirmed, it is sent to the kitchen so the team can begin preparation.",
  icon: Bell,
  visual: "service",
  label: "WAITER CONFIRMATION",
},

  {
    number: "05",
    eyebrow: "Step 05 · Preparation",
    title: "Kitchen",
    accent: "prepares.",
    description:
      "kitchen staff starts preparing the requested dishes. Everyone knows what needs to happen next.",
    icon: ChefHat,
    visual: "kitchen",
    label: "WAITER AND KITCHEN WORKFLOW",
  },
  {
    number: "06",
    eyebrow: "Step 06 · Live tracking",
    title: "Every update.",
    accent: "Right on mobile.",
    description:
      "Guests can follow the live status of their food, from order placement through preparation and readiness.",
    icon: Activity,
    visual: "future",
    label: "LIVE ORDER TRACKING",
  },
  {
    number: "07",
    eyebrow: "Step 07 · Food served",
    title: "Fresh from",
    accent: "the kitchen.",
    description:
      "Once the food is ready, the waiter serves the order at the guest’s table.",
    icon: Utensils,
    visual: "service",
    label: "TABLE SERVICE",
  },
  {
    number: "08",
    eyebrow: "Step 08 · Bill request",
    title: "Ready to finish?",
    accent: "Request the bill.",
    description:
      "When guests finish their meal, they can request the bill directly from their mobile experience.",
    icon: Receipt,
    visual: "bill-request",
    label: "BILL REQUEST",
  },
  {
    number: "09",
    eyebrow: "Step 09 · Final service",
    title: "The waiter brings",
    accent: "the bill to you.",
    description:
      "The waiter receives the bill request and brings the bill directly to the guest’s table, completing the dining experience.",
    icon: Receipt,
    visual: "billing",
    label: "BILLING EXPERIENCE",
  },
];

function Restora() {
  const storyRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);
  const [billingCycle, setBillingCycle] = useState("monthly");
  const isYearlyBilling = billingCycle === "yearly";
  const yearlySavings = 899 * 12 - 9999;
  const yearlyDiscount = Math.round((yearlySavings / (899 * 12)) * 100);
  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    setActiveScene(0);
  }, []);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextScene = Math.min(
      scenes.length - 1,
      Math.floor(progress * scenes.length),
    );

    setActiveScene(nextScene);
  });

  const scene = scenes[activeScene];
  const SceneIcon = scene.icon;

  const navigateToScene = (index) => {
  const story = storyRef.current;
  if (!story) return;

  const storyTop =
    window.scrollY + story.getBoundingClientRect().top;

  const scrollableHeight =
    story.offsetHeight - window.innerHeight;

  // Navigate to the middle of the selected scene's scroll range.
  const sceneProgress = (index + 0.5) / scenes.length;

  const target =
    storyTop + scrollableHeight * sceneProgress;

  window.scrollTo({
    top: target,
    behavior: "smooth",
  });
};
  return (
    <div className="restora-page">
      <Seo
        title={RESTORA_TITLE}
        description={RESTORA_DESCRIPTION}
        path="/restora"
        structuredData={restoraStructuredData}
      />
      <Header />

      <main>
        <section className="restora-intro">
          <div className="container">
            <Link to="/" className="restora-back">
              <ArrowLeft size={15} /> REVOLRA
            </Link>

            <motion.div
              className="restora-intro-content"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="eyebrow">Restaurant management software by REVOLRA</span>

              <h1>
                Meet <span>RESTORA.</span>
              </h1>

              <p>
                RESTORA is browser-based restaurant management software that
                connects QR menu ordering, digital kitchen tickets, table
                management, waiter assistance and live order tracking.
              </p>

              <a href="#restora-story" className="primary-button">
                Experience the journey <ArrowDown size={17} />
              </a>

              <nav className="restora-intro-links" aria-label="RESTORA sections">
                <span className="restora-explore-label">Explore RESTORA</span>
                <div className="restora-explore-grid">
                  <a href="#restora-features">
                    <span className="restora-explore-icon"><LayoutGrid size={19} aria-hidden="true" /></span>
                    <strong>Key Features</strong>
                    <small>Explore the tools</small>
                    <ArrowDown className="restora-explore-arrow" size={16} aria-hidden="true" />
                  </a>
                  <a href="#restora-benefits">
                    <span className="restora-explore-icon"><Layers size={19} aria-hidden="true" /></span>
                    <strong>Why RESTORA?</strong>
                    <small>Discover the benefits</small>
                    <ArrowDown className="restora-explore-arrow" size={16} aria-hidden="true" />
                  </a>
                  <a href="#restora-pricing">
                    <span className="restora-explore-icon"><Receipt size={19} aria-hidden="true" /></span>
                    <strong>Pricing</strong>
                    <small>See the simple pricing</small>
                    <ArrowDown className="restora-explore-arrow" size={16} aria-hidden="true" />
                  </a>
                </div>
              </nav>
            </motion.div>

            <div className="restora-intro-caption">
              <span>FROM SCAN TO SERVICE</span>
              <span>01 — 09</span>
            </div>
          </div>
        </section>

        <section className="restora-story" id="restora-story" ref={storyRef}>
          <div className="restora-sticky">
            <div className="container restora-scene-container">
              <div className="restora-scene-sidebar">
                <span className="eyebrow">The guest journey</span>

                <div className="scene-progress">
                  {scenes.map((item, index) => (
                    <button
                      key={item.number}
                      className={
                        activeScene === index ? "scene-progress-active" : ""
                      }
                      onClick={() => navigateToScene(index)}
                      aria-label={`Go to step ${item.number}`}
                    >
                      <span>{item.number}</span>
                      <i />
                    </button>
                  ))}
                </div>

                <span className="scene-sidebar-caption">SCROLL TO EXPLORE</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  className="restora-scene-copy"
                  key={scene.number}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.45 }}
                >
                  <span className="eyebrow">{scene.eyebrow}</span>

                  <div className="scene-icon">
                    <SceneIcon size={25} strokeWidth={1.4} />
                  </div>

                  <h2>
                    {scene.title}
                    <br />
                    <span>{scene.accent}</span>
                  </h2>

                  <p>{scene.description}</p>

                  <span className="scene-label">{scene.label}</span>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  className="restora-visual-wrapper"
                  key={scene.number}
                  initial={{ opacity: 0, scale: 0.94, x: 35 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 1.03, x: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  <RestoraVisual
                    scene={scene}
                    progress={scrollYProgress}
                    index={activeScene}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="restora-scene-counter">
                <span>{scene.number}</span>
                <i />
                <span>09</span>
              </div>
            </div>
          </div>
        </section>

        <section id="restora-features" className="restora-features section-padding" aria-labelledby="restora-features-title">
          <div className="container">
            <span className="eyebrow">Restaurant management software</span>
            <h2 className="section-title" id="restora-features-title">Tools for connected <span className="accent-text">restaurant service.</span></h2>
            <p className="section-description">
              Manage QR menus, guest orders, digital Kitchen Order Tickets (KOT),
              table layouts, waiter calls and kitchen updates in one web-based
              restaurant management system.
            </p>
            <div className="restora-feature-grid">
              {features.map(({ icon: Icon, title, description }) => (
                <article className="restora-feature-card" key={title}>
                  <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="restora-benefits" className="restora-benefits section-padding" aria-labelledby="restora-benefits-title">
          <div className="container">
            <span className="eyebrow">The benefits</span>
            <h2 className="section-title" id="restora-benefits-title">Why <span className="accent-text">RESTORA?</span></h2>
            <div className="restora-benefit-grid">
              {benefits.map(({ icon: Icon, title, description }) => (
                <article className="restora-benefit" key={title}>
                  <span className="restora-benefit-icon"><Icon size={21} strokeWidth={1.6} aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="restora-pricing" className="restora-pricing section-padding" aria-labelledby="restora-pricing-title">
          <div className="container">
            <div className="restora-pricing-heading">
              <span className="eyebrow">Straightforward pricing</span>
              <h2 className="section-title" id="restora-pricing-title">Everything your restaurant needs.</h2>
              <p className="section-description">One complete RESTORA package, with no tiered plans.</p>
            </div>

            <div className="restora-pricing-card">
              <div className="restora-trial-banner">
                <span className="restora-trial-mark">30</span>
                <div>
                  <strong>Try RESTORA free for one month</strong>
                  <span>Experience the complete platform at your restaurant.</span>
                </div>
              </div>

              <div className="restora-pricing-main">
                <div className="restora-price-block">
                  <span className="restora-price-label">One time initial setup</span>
                  <strong className="restora-setup-price">₹9,999</strong>
                  <span className="restora-price-note">Kitchen POS tablet included</span>
                </div>
                <div className="restora-price-divider" aria-hidden="true" />
                <div className="restora-price-block">
                  <span className="restora-price-label">Subscription after trial</span>
                  <div className="restora-billing-toggle" role="group" aria-label="Choose billing period">
                    <button type="button" className={!isYearlyBilling ? "active" : ""} aria-pressed={!isYearlyBilling} onClick={() => setBillingCycle("monthly")}>Monthly</button>
                    <button type="button" className={isYearlyBilling ? "active" : ""} aria-pressed={isYearlyBilling} onClick={() => setBillingCycle("yearly")}>Yearly</button>
                  </div>
                  <strong className="restora-monthly-price">
                    {isYearlyBilling ? "₹9,999" : "₹899"}
                    <span>{isYearlyBilling ? "/year" : "/month"}</span>
                  </strong>
                  {isYearlyBilling ? (
                    <span className="restora-savings-badge">Save ₹{yearlySavings.toLocaleString("en-IN")} · {yearlyDiscount}% off</span>
                  ) : (
                    <span className="restora-price-note">One complete plan for your restaurant</span>
                  )}
                </div>
              </div>

              <div className="restora-included">
                <h3>Included with RESTORA</h3>
                <ul>
                  <li>Unlimited staff logins</li>
                  <li>Unlimited menu items</li>
                  <li>Unlimited categories</li>
                  <li>Unlimited orders</li>
                  <li>Menu import option for one year</li>
                  <li>Analytics dashboard</li>
                  <li>Kitchen POS tablet for digital KOT</li>
                  <li>Email support</li>
                </ul>
              </div>

              <a className="primary-button restora-pricing-cta" href={`${whatsappUrl}?text=${encodeURIComponent(`Hi, I’m interested in starting the RESTORA free trial with ${isYearlyBilling ? "yearly" : "monthly"} billing.`)}`} target="_blank" rel="noopener noreferrer">
                Start your free trial <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="restora-ending section-padding">
          <div className="container">
            <span className="eyebrow">RESTORA · Powered by REVOLRA</span>

            <h2 className="section-title">
              From QR scan to final bill,
              <br />
              <span className="accent-text">everything connected.</span>
            </h2>

            <p className="section-description">
              RESTORA brings guests, waiters and kitchen teams together in one
              connected restaurant experience.
            </p>

            <a href="mailto:hello@evolra.com" className="primary-button">
              Connect with us <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Restora;
