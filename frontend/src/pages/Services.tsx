import { Video, Globe, Check } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';

const Services = () => {
  const videoServices = [
    'Social Media Reels & Short Videos',
    'YouTube Content Editing',
    'Promotional & Marketing Videos',
    'Event Coverage & Highlights',
    'Corporate Videos',
    'Tutorial & Educational Content',
    'Color Grading & Correction',
    'Motion Graphics & Animations',
    'Sound Design & Audio Enhancement',
  ];

  const websiteServices = [
    'Business Websites',
    'Portfolio Websites',
    'E-commerce Stores',
    'Landing Pages',
    'Responsive Design',
    'SEO Optimization',
    'Custom Web Applications',
    'Website Maintenance',
    'Performance Optimization',
  ];

  const pricingPlans = [
    {
      name: 'Starter',
      price: '₹299',
      description: 'Perfect for small projects',
      features: [
        'Basic Video Editing (up to 5 min)',
        'Simple Landing Page',
        '2 Revisions',
        '3-5 Day Delivery',
        'Email Support',
      ],
      type: 'video',
    },
    {
      name: 'Professional',
      price: '₹799',
      description: 'Ideal for growing businesses',
      features: [
        'Advanced Video Editing (up to 15 min)',
        'Multi-page Website (up to 5 pages)',
        '5 Revisions',
        'Motion Graphics Included',
        '7-10 Day Delivery',
        'Priority Support',
      ],
      type: 'both',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '₹1,999',
      description: 'For comprehensive projects',
      features: [
        'Premium Video Package (unlimited length)',
        'Full E-commerce Website',
        'Unlimited Revisions',
        'Advanced Animations & Effects',
        'SEO & Performance Optimization',
        '2-3 Week Delivery',
        '24/7 Priority Support',
      ],
      type: 'website',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Comprehensive digital solutions tailored to your needs. From stunning videos to beautiful websites, we've got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Video Editing Services */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <Video className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl font-bold">Video Editing Services</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Transform your raw footage into captivating visual stories. Our expert video editors use industry-leading software and techniques to deliver professional-quality videos that engage your audience.
              </p>
              <div className="grid gap-3">
                {videoServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative animate-slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=600&fit=crop"
                alt="Video Editing"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Website Design Services */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1 animate-fade-in">
              <img
                src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop"
                alt="Website Design"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-6 order-1 lg:order-2 animate-slide-in-right">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-4xl font-bold">Website Design Services</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Create a powerful online presence with our custom website design and development services. We build responsive, SEO-friendly websites that look great and perform even better.
              </p>
              <div className="grid gap-3">
                {websiteServices.map((service, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-16 space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold">Pricing Plans</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the perfect package for your project
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`relative border-2 transition-all hover-lift animate-fade-in ${
                  plan.popular ? 'border-primary shadow-2xl scale-105' : 'border-border'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="mb-2">
                    <span className="text-5xl font-bold gradient-text">{plan.price}</span>
                  </div>
                  <p className="text-muted-foreground">{plan.description}</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 bg-primary/20 rounded-full flex items-center justify-center mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button asChild className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                    <Link to="/contact">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
