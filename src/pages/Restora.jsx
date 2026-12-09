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
} from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RestoraVisual from "../components/RestoraVisual";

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
    eyebrow: "Step 04 · Order received",
    title: "The team knows.",
    accent: "The order is in.",
    description:
      "The new order reaches both the waiter and kitchen, keeping the service team informed from the beginning.",
    icon: Bell,
    visual: "service",
    label: "ORDER NOTIFICATIONS",
  },
  {
    number: "05",
    eyebrow: "Step 05 · Preparation",
    title: "Waiter claims.",
    accent: "Kitchen prepares.",
    description:
      "The waiter claims the order, and kitchen staff starts preparing the requested dishes. Everyone knows what needs to happen next.",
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
              <span className="eyebrow">A product by REVOLRA</span>

              <h1>
                Meet <span>RESTORA.</span>
              </h1>

              <p>
                From scanning a table QR code to enjoying the last moment of
                service. RESTORA connects the complete restaurant experience.
              </p>

              <a href="#restora-story" className="primary-button">
                Experience the journey <ArrowDown size={17} />
              </a>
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

        <section className="restora-ending section-padding">
          <div className="container">
            <span className="eyebrow">Powered by REVOLRA</span>

            <h2 className="section-title">
              Every order connected.
              <br />
              <span className="accent-text">Every guest cared for.</span>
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
