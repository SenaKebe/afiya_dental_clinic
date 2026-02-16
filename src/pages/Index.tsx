import { Link } from "react-router-dom";
import { Phone, Shield, Clock, Heart, Award, Star, ArrowRight, Quote } from "lucide-react";
import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import heroImage from "@/assets/hero-dental-clinic.jpg";
import clinicInterior1 from "@/assets/clinic-interior-1.jpg";
import clinicInterior2 from "@/assets/clinic-interior-2.jpg";
import clinicEquipment from "@/assets/clinic-equipment.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const testimonials = [
  {
    name: "Hanna Alemayehu",
    text: "Dr. Ahmeddin and the team were kind and professional. The check-up was gentle and everything was explained clearly.",
  },
  {
    name: "Yonas Tesfaye",
    text: "My orthodontic treatment has been smooth so far, and I'm happy with the progress. The staff takes time to answer questions.",
  },
  {
    name: "Meron Bekele",
    text: "Clean clinic, friendly staff, and well-organized appointments. I felt comfortable throughout my visit.",
  },
  {
    name: "Dawit Hailu",
    text: "I was nervous at first, but the team was patient and reassuring. The experience was much easier than I expected.",
  },
];

const services = [
  {
    icon: Heart,
    title: "General Dentistry",
    description: "Comprehensive dental check-ups, cleanings, and preventive care for your whole family.",
  },
  {
    icon: Star,
    title: "Cosmetic Dentistry",
    description: "Teeth whitening, veneers, and smile makeovers to enhance your confidence.",
  },
  {
    icon: Shield,
    title: "Orthodontics",
    description: "Modern braces and clear aligners for a perfectly aligned smile.",
  },
  {
    icon: Award,
    title: "Dental Implants",
    description: "Permanent tooth replacement solutions that look and feel natural.",
  },
];

const whyChooseUs = [
  {
    icon: Heart,
    title: "Gentle Care",
  },
  {
    icon: Clock,
    title: "Flexible Hours",
  },
  {
    icon: Award,
    title: "Expert Team",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center gradient-hero">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Afiya Dental Clinic"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        
        <div className="container-max mx-auto px-4 md:px-8 relative z-10">
          <motion.div 
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.span 
              variants={fadeInUp}
              className="inline-block px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium mb-6"
            >
              Welcome to Afiya Dental Clinic
            </motion.span>
            <motion.h1 variants={fadeInUp} className="section-title mb-6">
              Your Smile, <br />
              Our Passion
            </motion.h1>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Experience exceptional dental care in a warm, welcoming environment. Our expert team is dedicated to helping you achieve and maintain a healthy, beautiful smile.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a href="tel:0910258787" className="btn-book inline-flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Call to Book
              </a>
              <Link to="/services" className="btn-primary inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                Explore Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-muted/30">
        <div className="container-max mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="section-title mt-2 text-foreground">Comprehensive Dental Care</h2>
            <p className="section-subtitle mx-auto mt-4">
              From routine check-ups to advanced treatments, we offer a full range of dental services.
            </p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <ServiceCard {...service} />
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            className="text-center mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/services" className="btn-primary inline-flex items-center gap-2">
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Why Afiya</span>
              <h2 className="section-title mt-2 mb-6">Why Choose Our Clinic?</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                At Afiya, we believe everyone deserves access to quality dental care. Our commitment to excellence, combined with our compassionate approach, makes us the preferred choice for families in our community.
              </p>
              
              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                  {whyChooseUs.map((item, index) => (
                    <motion.div 
                      key={index} 
                      className="flex gap-4 items-center group"
                      variants={fadeInUp}
                    >
                      <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                        <item.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                      </div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                    </motion.div>
                  ))}
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid grid-cols-2 gap-4">
                <motion.img
                  src={clinicInterior1}
                  alt="Dental treatment room"
                  className="rounded-xl shadow-medium w-full h-48 object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.img
                  src={clinicInterior2}
                  alt="Clinic reception"
                  className="rounded-xl shadow-medium w-full h-48 object-cover mt-8"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <motion.div 
                className="absolute -bottom-6 -right-6 w-48 h-48 rounded-xl overflow-hidden shadow-lg border-4 border-background hidden lg:block"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={clinicEquipment}
                  alt="Dental equipment"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-secondary">
        <div className="container-max mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="section-title mt-2">What Our Patients Say</h2>
            <p className="section-subtitle mx-auto mt-4">
              Don't just take our word for it — hear from our happy patients.
            </p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-card rounded-2xl p-8 shadow-soft border border-border/50 relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
                <p className="text-muted-foreground mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-semibold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding gradient-teal text-primary-foreground">
        <motion.div 
          className="container-max mx-auto text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Book your appointment today and take the first step towards a healthier, more confident smile.
          </p>
          <motion.a 
            href="tel:0910258787" 
            className="inline-flex items-center gap-2 bg-background text-foreground px-8 py-4 rounded-full font-semibold hover:bg-background/90 transition-all duration-300 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Phone className="w-5 h-5" />
            Call 091 025 8787
          </motion.a>
        </motion.div>
      </section>
    </Layout>
  );
};

export default Index;
