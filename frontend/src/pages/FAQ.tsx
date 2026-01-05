import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What video editing services do you offer?',
      answer: 'We offer comprehensive video editing services including social media reels, YouTube content, promotional videos, event coverage, corporate videos, color grading, motion graphics, and sound design. Each project is tailored to your specific needs and brand identity.',
    },
    {
      question: 'How long does it take to complete a project?',
      answer: 'Project timelines vary based on complexity and scope. Simple video edits or landing pages can be completed in 3-5 days, while comprehensive projects like full websites or long-form videos may take 2-3 weeks. We provide estimated timelines during consultation.',
    },
    {
      question: 'What is your pricing structure?',
      answer: 'We offer three main pricing tiers: Starter ($299), Professional ($799), and Enterprise ($1,999+). Each package includes different features and services. We also offer custom quotes for unique projects. Visit our Services page for detailed pricing information.',
    },
    {
      question: 'Do you offer revisions?',
      answer: 'Yes! All our packages include revisions. Starter packages include 2 revisions, Professional packages include 5 revisions, and Enterprise packages include unlimited revisions. We work closely with you to ensure complete satisfaction.',
    },
    {
      question: 'What file formats do you work with for video projects?',
      answer: 'We work with all major video formats including MP4, MOV, AVI, and more. For final deliverables, we typically provide MP4 files optimized for your intended platform (YouTube, Instagram, website, etc.). We can also provide files in other formats upon request.',
    },
    {
      question: 'Can you help with content strategy and planning?',
      answer: 'Absolutely! We don\'t just execute—we consult. Our team can help you develop content strategies, plan video series, design user journeys for websites, and create comprehensive digital marketing approaches.',
    },
    {
      question: 'Do you provide website hosting and maintenance?',
      answer: 'Yes, we offer ongoing website maintenance and support packages. We can also help you set up hosting with recommended providers or manage hosting on your behalf. Our maintenance packages include updates, security monitoring, and technical support.',
    },
    {
      question: 'What makes VISION BUILD STUDIO different from other agencies?',
      answer: 'We uniquely combine video editing and website design expertise under one roof, allowing for cohesive brand experiences. Our team focuses on quality over quantity, treating each project with personalized attention and creative excellence.',
    },
    {
      question: 'Do you work with clients internationally?',
      answer: 'Yes! We work with clients worldwide. Thanks to modern communication tools, we can collaborate effectively regardless of location. We\'re experienced in managing projects across different time zones.',
    },
    {
      question: 'How do I get started with a project?',
      answer: 'Getting started is easy! Simply contact us through our Contact page, email, or phone. We\'ll schedule a consultation to discuss your needs, provide a quote, and outline the project timeline. Once approved, we begin bringing your vision to life.',
    },
    {
      question: 'What information do you need to start a project?',
      answer: 'For video projects, we need your raw footage, project goals, brand guidelines, and any specific requirements. For websites, we need content (text, images), brand assets, design preferences, and functional requirements. We\'ll guide you through everything needed during consultation.',
    },
    {
      question: 'Do you offer rush delivery for urgent projects?',
      answer: 'Yes, we offer expedited services for urgent projects at an additional fee. Contact us to discuss your timeline, and we\'ll do our best to accommodate your needs while maintaining our quality standards.',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
              <HelpCircle className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Find answers to common questions about our services, process, and pricing
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary transition-all animate-fade-in"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <CardContent className="p-0">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-secondary/50 transition-colors"
                  >
                    <h3 className="font-semibold text-lg pr-4">{faq.question}</h3>
                    <ChevronDown
                      className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${
                        openIndex === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index ? 'max-h-96' : 'max-h-0'
                    }`}
                  >
                    <div className="p-6 pt-0 text-muted-foreground leading-relaxed border-t border-border">
                      {faq.answer}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <Card className="max-w-3xl mx-auto border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Still Have Questions?</h2>
              <p className="text-lg text-muted-foreground">
                Can't find the answer you're looking for? Our team is here to help. Get in touch and we'll respond as soon as possible.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover-lift"
                >
                  Contact Us
                </a>
                <a
                  href="mailto:hello@visionbuildstudio.com"
                  className="inline-flex items-center justify-center px-8 py-4 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-all hover-lift"
                >
                  Email Us
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
