
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Lightbulb,
  Target,
  Workflow,
  Code2,
  Globe2,
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We question conventional approaches and explore better ways to solve problems.",
  },
  {
    icon: Target,
    title: "Purpose Driven",
    description:
      "Every product starts with a clear purpose and a meaningful real-world problem.",
  },
  {
    icon: Workflow,
    title: "Intelligent Systems",
    description:
      "We combine software, automation and thoughtful design to create connected experiences.",
  },
];

const achievements = [
  {
    icon: Code2,
    value: "8+ Years",
    label: "Software Development",
  },
  {
  icon: Workflow,
  value: "Cross-Team",
  label: "Communication & Collaboration",
},
  {
    icon: Globe2,
    value: "Global",
    label: "Product Experience",
  },
];

function About() {
  return (
    <>
      <section className="about-section section-padding" id="about">
        <div className="container">
          <div className="about-intro">
            <div className="about-heading">
              <span className="eyebrow">Who we are</span>

              <h2 className="section-title">
                Revolution is not
                <br />
                a destination.
                <br />
                It's a <span className="accent-text">mindset.</span>
              </h2>
            </div>

            <div className="about-copy">
              <p>
                REVOLRA is a technology-driven product company
                focused on building digital solutions that make
                businesses smarter, simpler and more connected.
              </p>

              <p>
                We believe meaningful innovation happens when
                technology meets purpose. Our approach brings
                together product thinking, engineering and
                automation to turn ideas into useful experiences.
              </p>

              <a href="#contact" className="about-link">
                Get to know us
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>

          <div className="about-values">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <motion.div
                  className="value-card"
                  key={value.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <Icon size={26} strokeWidth={1.4} />
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ABOUT OUR CEO */}
      <section className="ceo-section section-padding" id="ceo">
        <div className="container">
          <div className="ceo-layout">
            <motion.div
              className="ceo-image-column"
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="ceo-image-frame">
                <div className="ceo-image-orbit" />

                <img
                  src="/praveenraj-founder.jpg"
                  alt="Praveenraj Maran, Founder and CEO of REVOLRA"
                  className="ceo-image"
                  loading="lazy"
                />

                <div className="ceo-image-caption">
                  <span className="ceo-caption-line" />
                  <div>
                    <span>FOUNDER & CEO</span>
                    <strong>Praveenraj Maran</strong>
                    <small>REVOLRA</small>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="ceo-content"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <span className="eyebrow">The person behind REVOLRA</span>

              <h2 className="section-title">
                About our
                <br />
                <span className="accent-text">CEO.</span>
              </h2>

              <h3>
                Building technology with purpose.
              </h3>

              <p className="ceo-lead">
                I'm Praveenraj Maran, Founder & CEO of REVOLRA
                and a software engineering professional with
                over Eight years of experience building digital
                products.
              </p>

              <p>
                My journey in technology has taken me through
                enterprise product development, scalable
                frontend architecture and international
                product experiences. 
              </p>

              <p>
                I believe great technology should solve real
                problems, simplify everyday experiences and
                create lasting value. That belief drives the
                products and direction we're building at REVOLRA.
              </p>

              <div className="ceo-achievements">
                {achievements.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      className="ceo-achievement"
                      key={item.value}
                    >
                      <Icon size={21} strokeWidth={1.5} />
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <a
                href="https://www.linkedin.com/in/praveenraj-maran-142246193/"
                target="_blank"
                rel="noreferrer"
                className="about-link ceo-link"
              >
                Connect with me
                <ArrowUpRight size={17} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
