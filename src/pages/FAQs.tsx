import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Layout from "@/components/Layout";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const faqs = [
  {
    question: "Do you accept insurance?",
    answer: "Yes, we accept most major dental insurance plans. We recommend contacting our office with your insurance information, and our team will verify your coverage and explain your benefits. We also offer flexible payment plans for uninsured patients.",
  },
  {
    question: "What should I expect during my first visit?",
    answer: "Your first visit will include a comprehensive oral examination, dental X-rays, and a professional cleaning. Our dentist will discuss your dental history, address any concerns, and create a personalized treatment plan. The visit typically takes about 60-90 minutes.",
  },
  {
    question: "How often should I get dental checkups?",
    answer: "We recommend visiting the dentist every six months for routine check-ups and cleanings. However, some patients may need more frequent visits depending on their oral health needs. Our team will advise you on the best schedule for your situation.",
  },
  {
    question: "What should I do during a dental emergency?",
    answer: "For dental emergencies, call our office immediately. We offer same-day emergency appointments when possible. If you're experiencing severe pain, swelling, or bleeding, seek immediate care. For a knocked-out tooth, try to preserve it in milk and see us within an hour.",
  },
  {
    question: "Do braces hurt?",
    answer: "You may experience some discomfort when braces are first placed or adjusted, but this typically subsides within a few days. Over-the-counter pain relievers and soft foods can help manage any discomfort. Modern braces and aligners are designed to minimize discomfort.",
  },
  {
    question: "How long does teeth whitening last?",
    answer: "Professional teeth whitening can last anywhere from 6 months to 2 years, depending on your diet, oral hygiene habits, and lifestyle factors like smoking. Touch-up treatments can help maintain your results over time.",
  },
  {
    question: "Are dental implants safe?",
    answer: "Yes, dental implants are a safe and well-established treatment. With a success rate of over 95%, they are considered one of the most reliable tooth replacement options. Our experienced team ensures proper placement and aftercare for optimal results.",
  },
  {
    question: "How can I prevent cavities?",
    answer: "Preventing cavities involves brushing twice daily with fluoride toothpaste, flossing daily, limiting sugary foods and drinks, and visiting the dentist regularly. We may also recommend dental sealants or fluoride treatments for added protection.",
  },
];

const FAQs = () => {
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
            <span className="text-primary font-medium text-sm uppercase tracking-wider">FAQs</span>
            <h1 className="section-title mt-2 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Find answers to common questions about our services, treatments, and what to expect at Afiya Dental Clinic.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-padding">
        <div className="container-max mx-auto max-w-3xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <AccordionItem
                    value={`item-${index}`}
                    className="bg-card border border-border/50 rounded-xl px-6 shadow-soft hover:shadow-lg transition-shadow duration-300"
                  >
                    <AccordionTrigger className="text-left font-serif text-lg font-semibold hover:text-primary py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary">
        <motion.div 
          className="container-max mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Still Have Questions?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Our friendly team is always happy to help. Contact us and we'll get back to you as soon as possible.
          </p>
          <a
            href="tel:0910258787"
            className="btn-primary inline-flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            Call to Book
          </a>
        </motion.div>
      </section>
    </Layout>
  );
};

export default FAQs;
