import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const Contact = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 md:py-32 gradient-hero">
        <div className="container-max mx-auto px-4 md:px-8">
          <motion.div
            className="max-w-3xl text-center mx-auto"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Contact Us
            </span>
            <h1 className="section-title mt-2 mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Have questions or ready to book your appointment? We're here to
              help. Reach out to us through any of the channels below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding">
        <div className="container-max mx-auto max-w-3xl">
          <motion.h2
            className="font-serif text-2xl font-semibold mb-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Contact Information
          </motion.h2>

          <motion.div
            className="grid md:grid-cols-2 gap-6 mb-10"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              variants={fadeInUp}
              className="flex items-start gap-4 bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Address</h4>
                <p className="text-muted-foreground">
                  Jimma Merkato, Abajifar Building
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex items-start gap-4 bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                <a
                  href="tel:0910258787"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  091 025 8787
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex items-start gap-4 bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Email</h4>
                <a
                  href="mailto:ahimadenhusen@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  ahimadenhusen@gmail.com
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex items-start gap-4 bg-card rounded-2xl p-6 shadow-soft border border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">WhatsApp</h4>
                <a
                  href="https://wa.me/251910258787"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  091 025 8787
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="flex items-start gap-4 bg-card rounded-2xl p-6 shadow-soft border border-border/50 md:col-span-2 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-teal flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">
                  Opening Hours
                </h4>
                <div className="text-muted-foreground text-sm space-y-1">
                  <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                  <p>Saturday: 9:00 AM - 5:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <a
              href="tel:0910258787"
              className="btn-book inline-flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call to Book
            </a>
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5!2d36.8344!3d7.6731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x17a5707e7!2sJimma!5e0!3m2!1sen!2set!4v1700000000000!5m2!1sen!2set"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Afiya Dental Clinic Location"
        />
      </section>
    </Layout>
  );
};

export default Contact;
