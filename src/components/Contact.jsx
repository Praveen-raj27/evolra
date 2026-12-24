
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { WhatsAppIcon, whatsappUrl } from './WhatsAppContact';

function Contact() {
  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-copy">
            <span className="eyebrow">Start a conversation</span>

            <h2 className="section-title">
              Have an idea?
              <br />
              Let's <span className="accent-text">build it.</span>
            </h2>

            <p>
              Whether you have a product idea, a business
              challenge or an opportunity to collaborate,
              we'd love to hear from you.
            </p>

            <a
              href="mailto:askpravinraj@gmail.com"
              className="primary-button"
            >
              Get in touch
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-details">
            <div className="contact-detail">
              <WhatsAppIcon size={20} />
              <div>
                <span>WhatsApp</span>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">+91 63797 27040</a>
              </div>
            </div>

            <div className="contact-detail">
              <Mail size={20} />
              <div>
                <span>Email us</span>
                <a href="mailto:askpravinraj@gmail.com">
                 askpravinraj@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <MapPin size={20} />
              <div>
                <span>Our focus</span>
                <p>Building for a global audience</p>
              </div>
            </div>

            <div className="contact-decoration">
              R<span>.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
