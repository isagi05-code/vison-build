import { Target, Heart, Award, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower businesses and creators worldwide with exceptional digital solutions that drive growth, engagement, and success in the modern digital landscape.',
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Quality, creativity, and client satisfaction are at the heart of everything we do. We believe in building long-term relationships based on trust and exceptional results.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in every project, ensuring pixel-perfect designs and flawlessly edited videos that exceed expectations.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Staying ahead of industry trends and technologies, we continuously evolve our skills to deliver cutting-edge solutions to our clients.',
    },
  ];

  const team = [
    { name: 'Alex Johnson', role: 'Lead Video Editor', experience: '8+ years' },
    { name: 'Sarah Chen', role: 'Senior Web Designer', experience: '6+ years' },
    { name: 'Michael Brown', role: 'Creative Director', experience: '10+ years' },
    { name: 'Emma Davis', role: 'UX/UI Specialist', experience: '5+ years' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold">
              About <span className="gradient-text">VISION BUILD STUDIO</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              We're a passionate team of creative professionals dedicated to transforming your ideas into stunning digital experiences through expert video editing and innovative website design.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold">Who We Are</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                VISION BUILD STUDIO was founded with a simple vision: to help businesses and creators stand out in an increasingly digital world. With a combined expertise spanning video production and web development, we offer a unique blend of services that work seamlessly together.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our team consists of award-winning video editors, talented web designers, and creative strategists who are passionate about what they do. We don't just create content—we craft experiences that resonate with your audience and drive meaningful results.
              </p>
            </div>
            <div className="relative animate-slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Our Team"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center mb-16 space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold">What We Do</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We specialize in two core services that complement each other perfectly
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2 hover:border-primary transition-all hover-lift">
              <CardContent className="p-8 space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">🎬</span>
                </div>
                <h3 className="text-2xl font-bold">Video Editing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  From social media reels to corporate promotional videos, we transform your raw footage into compelling visual stories. Our services include color grading, motion graphics, sound design, and more.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-primary transition-all hover-lift">
              <CardContent className="p-8 space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">🌐</span>
                </div>
                <h3 className="text-2xl font-bold">Website Design</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We create beautiful, functional websites that convert visitors into customers. Whether you need a portfolio site, business website, or full e-commerce platform, we've got you covered.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-16 space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold">Our Mission & Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary transition-all hover-lift text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8 space-y-4">
                  <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto">
                    <value.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
