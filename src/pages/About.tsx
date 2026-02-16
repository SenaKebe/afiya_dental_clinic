import { Target, Eye } from "lucide-react";
import Layout from "@/components/Layout";
import heroImage from "@/assets/hero-dental-clinic.jpg";

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 gradient-hero">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="About Afiya"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container-max mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
            <h1 className="section-title mt-2 mb-6">
              About Afiya Dental Clinic
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Afiya Dental Clinic, located in Jimma, specializes in cosmetic dentistry, dental prostheses, and advanced restorative procedures.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              With a strong focus on dental aesthetics and functional restoration, we combine compassionate care with the latest dental technologies to deliver outstanding results.
            </p>
          </div>
        </div>
      </section>

      {/* Working Hours */}
      <section className="section-padding">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Working Hours</span>
              <h2 className="section-title mt-2 mb-6">When We're Open</h2>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p className="text-lg font-medium text-foreground">Monday – Saturday: 8:00 AM – 8:00 PM</p>
                <p className="text-lg font-medium text-foreground">Sunday: 8:00 AM – 2:00 PM</p>
              </div>
            </div>
            <div className="relative">
              <img
                src={heroImage}
                alt="Our clinic"
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-muted/30">
        <div className="container-max mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl p-8 shadow-soft border border-border/50">
              <div className="w-14 h-14 rounded-xl gradient-teal flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is to be a trusted community partner, recognized for our commitment to innovation and excellence in dental care.
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 shadow-soft border border-border/50">
              <div className="w-14 h-14 rounded-xl gradient-teal flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                Afiya Dental Clinic envisions a world where every individual has access to compassionate dental care that prioritizes their well-being.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
