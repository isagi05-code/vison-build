import { Video, Globe, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

const ServiceCards = () => {
  const services = [
    {
      icon: Video,
      title: 'Video Editing Services',
      description: 'Professional video editing for reels, promos, YouTube videos, event coverage, and more. Transform your raw footage into cinematic masterpieces.',
      gradient: 'from-purple-500 to-pink-500',
      features: ['Reels & Short Videos', 'YouTube Content', 'Event Coverage', 'Promotional Videos'],
    },
    {
      icon: Globe,
      title: 'Website Design Services',
      description: 'Custom website design and development tailored to your brand. From business sites to e-commerce platforms, we create digital experiences that convert.',
      gradient: 'from-blue-500 to-cyan-500',
      features: ['Business Websites', 'Portfolio Sites', 'E-commerce Stores', 'Landing Pages'],
    },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-16 space-y-4 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">Our Core Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Two powerful services to elevate your digital presence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover-lift border-2 hover:border-primary transition-all duration-300 overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`h-2 bg-gradient-to-r ${service.gradient}`}></div>
              <CardContent className="p-8 space-y-6">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold">{service.title}</h3>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient} mr-3`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button asChild variant="outline" className="w-full group/btn">
                  <Link to="/services">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;
