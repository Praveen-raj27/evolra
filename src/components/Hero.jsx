
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-grid" />
      </div>

      <div className="container hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <span className="eyebrow">
            Revolution through technology
          </span>

          <h1>
            Building what
            <br />
            comes <span className="accent-text">next.</span>
          </h1>

          <p>
            We transform ideas into intelligent digital
            experiences through software, automation and
            innovative technology.
          </p>

          <div className="hero-actions">
            <a href="#products" className="primary-button">
              Explore Our Products
              <ArrowUpRight size={17} />
            </a>

            <a href="#about" className="outline-button">
              Discover REVOLRA
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <div className="hero-circle circle-outer" />
          <div className="hero-circle circle-middle" />
          <div className="hero-circle circle-inner">
            <img src="/revolra-logo.png" alt="REVOLRA" className="brand-logo" />
          </div>
          <div className="hero-floating-label">
            <span className="status-dot" />
            INNOVATION IN MOTION
          </div>
          <div className="hero-side-label">EST. 2026</div>
        </motion.div>
      </div>

      <a href="#products" className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={16} />
      </a>
    </section>
  );
}

export default Hero;
