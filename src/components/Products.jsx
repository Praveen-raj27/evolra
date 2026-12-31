
import { motion } from 'framer-motion';
import { ArrowUpRight, Utensils, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
  {
    number: '01',
    name: 'RESTORA',
    category: 'Restaurant Management',
    description:
      'Restaurant management software connecting QR menu ordering, digital kitchen tickets, table service and live order updates.',
    icon: Utensils,
    status: 'LIVE PRODUCT',
    link: '/restora',
  },
  {
    number: '02',
    name: 'COMING NEXT',
    category: 'Intelligent Technology',
    description:
      'Exploring new possibilities in automation and intelligent digital experiences. More innovation is on the way.',
    icon: Sparkles,
    status: 'IN DEVELOPMENT',
    link: '#contact',
  },
];

function Products() {
  return (
    <section className="products-section section-padding" id="products">
      <div className="container">
        <div className="products-heading">
          <div>
            <span className="eyebrow">Our ecosystem</span>
            <h2 className="section-title">
              Technology built
              <br />
              for <span className="accent-text">real impact.</span>
            </h2>
          </div>

          <p className="section-description">
            We build focused digital products that solve
            real-world problems and create meaningful
            experiences.
          </p>
        </div>

        <div className="products-grid">
          {products.map((product, index) => {
            const Icon = product.icon;

            return (
              <motion.article
                className="product-card"
                key={product.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="product-card-top">
                  <span className="product-number">{product.number}</span>
                  <span className="product-status">{product.status}</span>
                </div>

                <div className="product-icon">
                  <Icon size={28} strokeWidth={1.4} />
                </div>

                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <Link to={product.link} className="product-link">
                  Explore product
                  <ArrowUpRight size={18} />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Products;
