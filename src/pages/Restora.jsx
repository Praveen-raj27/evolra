
import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChefHat,
  ClipboardList,
  CreditCard,
  QrCode,
  Smartphone,
  Utensils,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const scenes = [
  {
    number: '01',
    eyebrow: 'The restaurant, reimagined',
    title: 'Everything connected.',
    accent: 'One ecosystem.',
    description:
      'RESTORA brings every part of restaurant operations together in one intelligent platform. From the first guest interaction to the final payment.',
    icon: Utensils,
    visual: 'ecosystem',
    label: 'ONE CONNECTED PLATFORM',
  },
  {
    number: '02',
    eyebrow: 'Digital menu experience',
    title: 'A menu that',
    accent: 'comes alive.',
    description:
      'Give guests a beautiful digital menu. Explore dishes, discover options and browse directly from their phones.',
    icon: Smartphone,
    visual: 'menu',
    label: 'DIGITAL MENU',
  },
  {
    number: '03',
    eyebrow: 'Scan. Explore. Order.',
    title: 'No app.',
    accent: 'Just scan.',
    description:
      'Table QR ordering lets guests browse and place orders instantly, while RESTORA keeps every order connected to its table session.',
    icon: QrCode,
    visual: 'qr',
    label: 'QR ORDERING',
  },
  {
    number: '04',
    eyebrow: 'Kitchen operations',
    title: 'From order',
    accent: 'to preparation.',
    description:
      'Orders move into the kitchen workflow, helping staff follow preparation progress and coordinate service.',
    icon: ChefHat,
    visual: 'kitchen',
    label: 'KITCHEN MANAGEMENT',
  },
  {
    number: '05',
    eyebrow: 'Service coordination',
    title: 'Every table.',
    accent: EveryTable(),
    description:
      'Keep waiters and restaurant teams connected with clear order statuses, table context and service workflows.',
    icon: ClipboardList,
    visual: 'service',
    label: 'SMART SERVICE',
  },
  {
    number: '06',
    eyebrow: 'Cashier and billing',
    title: 'Billing made',
    accent: 'simpler.',
    description:
      'Generate bills from served orders, track payments and support UPI, cash and card payment workflows.',
    icon: CreditCard,
    visual: 'billing',
    label: 'BILLING AND PAYMENTS',
  },
  {
    number: '07',
    eyebrow: 'The bigger picture',
    title: 'Run your restaurant.',
    accent: 'With clarity.',
    description:
      'A connected restaurant operation gives owners and teams a clearer view of service, orders and daily activity.',
    icon: Check,
    visual: 'future',
    label: 'THE RESTORA ECOSYSTEM',
  },
];

function EveryTable() {
  return 'Every table.';
}

const visualItems = {
  ecosystem: ['Guest', 'Waiter', 'Kitchen', 'Cashier'],
  menu: ['Starters', 'Main course', 'Beverages', 'Desserts'],
  kitchen: ['New order', 'Preparing', 'Ready', 'Served'],
  service: ['Table 01', 'Table 02', 'Table 03', 'Table 04'],
  billing: ['Order total', 'Payment method', 'Confirmation'],
  future: ['Menu', 'Orders', 'Kitchen', 'Billing'],
};

function SceneVisual({ scene }) {
  const items = visualItems[scene.visual] || [];

  return (
    <div className={`scene-visual scene-visual-${scene.visual}`}>
      <div className="scene-visual-glow" />
      <div className="scene-visual-frame">
        <div className="scene-visual-top">
          <span className="scene-visual-brand">RESTORA</span>
          <span className="scene-visual-live">
            <i /> LIVE SYSTEM
          </span>
        </div>

        {scene.visual === 'qr' ? (
          <div className="qr-visual">
            <QrCode size={116} strokeWidth={1.1} />
            <span>SCAN TO EXPLORE MENU</span>
          </div>
        ) : (
          <div className="scene-visual-content">
            {items.map((item, index) => (
              <div className="scene-visual-item" key={item}>
                <span className="scene-item-number">
                  0{index + 1}
                </span>
                <span>{item}</span>
                <span className="scene-item-dot" />
              </div>
            ))}
          </div>
        )}

        <div className="scene-visual-bottom">
          <span>RESTAURANT OPERATIONS</span>
          <span>EVOLRA / RESTORA</span>
        </div>
      </div>
    </div>
  );
}

function Restora() {
  const storyRef = useRef(null);
  const [activeScene, setActiveScene] = useState(0);

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const nextScene = Math.min(
      scenes.length - 1,
      Math.floor(progress * scenes.length)
    );

    setActiveScene(nextScene);
  });

  const scene = scenes[activeScene];
  const SceneIcon = scene.icon;

  return (
    <div className="restora-page">
      <Header />

      <main>
        <section className="restora-intro">
          <div className="container">
            <Link to="/" className="restora-back">
              <ArrowLeft size={15} />
              EVOLRA
            </Link>

            <motion.div
              className="restora-intro-content"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="eyebrow">
                A product by EVOLRA
              </span>

              <h1>
                Meet <span>RESTORA.</span>
              </h1>

              <p>
                The connected restaurant management platform
                designed to bring menus, orders, kitchen
                operations and billing into one place.
              </p>

              <a href="#restora-story" className="primary-button">
                Discover RESTORA
                <ArrowDown size={17} />
              </a>
            </motion.div>

            <div className="restora-intro-caption">
              <span>RESTAURANT MANAGEMENT REIMAGINED</span>
              <span>01 — 07</span>
            </div>
          </div>
        </section>

        <section
          className="restora-story"
          id="restora-story"
          ref={storyRef}
        >
          <div className="restora-sticky">
            <div className="container restora-scene-container">
              <div className="restora-scene-sidebar">
                <span className="eyebrow">The experience</span>

                <div className="scene-progress">
                  {scenes.map((item, index) => (
                    <button
                      key={item.number}
                      className={
                        activeScene === index ? 'scene-progress-active' : ''
                      }
                      onClick={() => {
                        const story = storyRef.current;
                        if (!story) return;

                        const start =
                          window.scrollY +
                          story.getBoundingClientRect().top;

                        const scrollableHeight =
                          story.offsetHeight - window.innerHeight;

                        const target =
                          start +
                          (index / scenes.length) * scrollableHeight;

                        window.scrollTo({
                          top: target,
                          behavior: 'smooth',
                        });
                      }}
                      aria-label={`Go to scene ${item.number}`}
                    >
                      <span>{item.number}</span>
                      <i />
                    </button>
                  ))}
                </div>

                <span className="scene-sidebar-caption">
                  SCROLL TO EXPLORE
                </span>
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
                  <span className="eyebrow">
                    {scene.eyebrow}
                  </span>

                  <div className="scene-icon">
                    <SceneIcon size={25} strokeWidth={1.4} />
                  </div>

                  <h2>
                    {scene.title}
                    <br />
                    <span>{scene.accent}</span>
                  </h2>

                  <p>{scene.description}</p>

                  <span className="scene-label">
                    {scene.label}
                  </span>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={scene.number}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.03 }}
                  transition={{ duration: 0.5 }}
                >
                  <SceneVisual scene={scene} />
                </motion.div>
              </AnimatePresence>

              <div className="restora-scene-counter">
                <span>{scene.number}</span>
                <i />
                <span>07</span>
              </div>
            </div>
          </div>
        </section>

        <section className="restora-ending section-padding">
          <div className="container">
            <span className="eyebrow">Powered by EVOLRA</span>

            <h2 className="section-title">
              Better operations.
              <br />
              <span className="accent-text">
                Better experiences.
              </span>
            </h2>

            <p className="section-description">
              RESTORA brings restaurant teams and workflows
              together through one connected digital experience.
            </p>

            <a href="mailto:hello@evolra.com" className="primary-button">
              Connect with us
              <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Restora;
