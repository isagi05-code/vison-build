import { Target, Users, Zap } from 'lucide-react';

const AboutSection = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower businesses and creators with cutting-edge digital solutions that drive real results.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Passionate professionals with years of experience in video production and web development.',
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising on quality or attention to detail.',
    },
  ];

  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-fade-in">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
              About VISION BUILD STUDIO
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Crafting Digital Excellence Since Day One
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We're a team of creative professionals dedicated to helping businesses and individuals stand out in the digital world. With expertise in both video editing and website design, we offer comprehensive solutions that bring your vision to life.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From stunning promotional videos to beautiful, functional websites, every project is treated with the care and attention it deserves. We don't just deliver services—we build lasting partnerships.
            </p>
          </div>

          {/* Right Content - Values Grid */}
          <div className="grid gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 bg-card rounded-xl border border-border hover:border-primary transition-all hover-lift animate-slide-in-right"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <value.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
