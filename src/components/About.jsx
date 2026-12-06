
import { motion } from 'framer-motion';
import { ArrowUpRight, Lightbulb, Target, Workflow } from 'lucide-react';

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description:
      'We question conventional approaches and explore better ways to solve problems.',
  },
  {
    icon: Target,
    title: 'Purpose Driven',
    description:
      'Every product starts with a clear purpose and a meaningful real-world problem.',
  },
  {
    icon: Workflow,
    title: 'Intelligent Systems',
    description:
      'We combine software, automation and thoughtful design to create connected experiences.',
  },
];

function About() {
  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="about-intro">
          <div className="about-heading">
            <span className="eyebrow">Who we are</span>
            <h2 className="section-title">
              Evolution is not
              <br />
              a destination.
              <br />
              It's a <span className="accent-text">mindset.</span>
            </h2>
          </div>

          <div className="about-copy">
            <p>
              EVOLRA is a technology-driven product company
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
  );
}

export default About;
