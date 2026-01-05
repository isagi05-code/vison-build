import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary via-accent to-primary">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center space-y-8 text-white">
          <h2 className="text-4xl md:text-6xl font-bold animate-fade-in">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl md:text-2xl opacity-90 animate-fade-in">
            Let's bring your creative vision to life. Get in touch with us today and discover what we can create together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 animate-fade-in">
            <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6 group">
              <Link to="/contact">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent text-white border-white hover:bg-white/10">
              <Link to="/services">
                View Pricing
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
