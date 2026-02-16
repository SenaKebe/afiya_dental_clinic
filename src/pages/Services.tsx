import { 
  Stethoscope, 
  Sparkles, 
  Shield, 
  Heart, 
  Syringe, 
   
  Baby, 
  AlertCircle,
  Smile
} from "lucide-react";
import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";

const services = [
  {
    icon: Stethoscope,
    title: "General Dentistry",
    description: "Comprehensive dental care including regular check-ups, professional cleanings, and preventive treatments to maintain your oral health.",
  },
  {
    icon: Shield,
    title: "Orthodontics",
    description: "Transform your smile with our orthodontic solutions including traditional braces, clear aligners, and retainers for all ages.",
  },
  {
    icon: Sparkles,
    title: "Teeth Cleaning",
    description: "Professional cleaning services to remove plaque and tartar buildup, polish your teeth, and freshen your breath.",
  },
  {
    icon: Syringe,
    title: "Dental Implants",
    description: "Permanent, natural-looking tooth replacement solutions that restore both function and aesthetics to your smile.",
  },
  {
    icon: Heart,
    title: "Root Canal Treatment",
    description: "Advanced endodontic therapy to save damaged or infected teeth while relieving pain and preserving your natural smile.",
  },
  {
    icon: Baby,
    title: "Pediatric Dentistry",
    description: "Gentle, child-friendly dental care designed to create positive experiences and establish lifelong healthy habits.",
  },
  {
    icon: Smile,
    title: "Cosmetic Dentistry",
    description: "Enhance your smile with teeth whitening, veneers, bonding, and other aesthetic treatments for a confident look.",
  },
  {
    icon: AlertCircle,
    title: "Emergency Dental Care",
    description: "Immediate care for dental emergencies including severe toothaches, broken teeth, and other urgent dental issues.",
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 md:py-32 gradient-hero">
        <div className="container-max mx-auto px-4 md:px-8">
          <div className="max-w-3xl text-center mx-auto">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="section-title mt-2 mb-6">
              Comprehensive <span className="text-gradient">Dental Care</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From routine check-ups to advanced treatments, we offer a complete range of dental services to meet all your oral health needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-max mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <div className="container-max mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Our team is here to help. Schedule a consultation and we'll create a personalized treatment plan just for you.
          </p>
          <a
            href="tel:0910258787"
            className="btn-book inline-flex items-center gap-2"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
