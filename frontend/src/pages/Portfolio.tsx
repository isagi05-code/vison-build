import { useState } from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ExternalLink, Play } from 'lucide-react';

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Tech Startup Promo',
      category: 'video',
      type: 'Promotional Video',
      description: 'High-energy promotional video for a tech startup launch, featuring motion graphics and dynamic transitions.',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=600&fit=crop',
      tags: ['Promo', 'Motion Graphics', '2D Animation'],
    },
    {
      id: 2,
      title: 'E-commerce Fashion Store',
      category: 'website',
      type: 'E-commerce Website',
      description: 'Modern, responsive e-commerce platform with seamless checkout experience and product showcase.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      tags: ['E-commerce', 'Responsive', 'SEO'],
    },
    {
      id: 3,
      title: 'Wedding Highlights Reel',
      category: 'video',
      type: 'Event Video',
      description: 'Cinematic wedding highlights with color grading, slow motion, and emotional storytelling.',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop',
      tags: ['Wedding', 'Cinematic', 'Color Grading'],
    },
    {
      id: 4,
      title: 'Creative Portfolio Site',
      category: 'website',
      type: 'Portfolio Website',
      description: 'Minimalist portfolio website for a photographer, featuring smooth animations and gallery layouts.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
      tags: ['Portfolio', 'Minimal', 'Animations'],
    },
    {
      id: 5,
      title: 'YouTube Tech Review',
      category: 'video',
      type: 'YouTube Content',
      description: 'Professional tech review video with B-roll, graphics overlays, and engaging transitions.',
      image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=600&fit=crop',
      tags: ['YouTube', 'Tech', 'B-Roll'],
    },
    {
      id: 6,
      title: 'Corporate Website',
      category: 'website',
      type: 'Business Website',
      description: 'Professional corporate website with CMS integration and multi-language support.',
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop',
      tags: ['Corporate', 'CMS', 'Multi-language'],
    },
    {
      id: 7,
      title: 'Instagram Reels Package',
      category: 'video',
      type: 'Social Media',
      description: 'Series of engaging Instagram reels for a fitness brand with trending effects and music.',
      image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=800&h=600&fit=crop',
      tags: ['Instagram', 'Reels', 'Social Media'],
    },
    {
      id: 8,
      title: 'Restaurant Website',
      category: 'website',
      type: 'Business Website',
      description: 'Appetizing restaurant website with online ordering, reservations, and menu showcase.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
      tags: ['Restaurant', 'Booking', 'Menu'],
    },
    {
      id: 9,
      title: 'Conference Event Recap',
      category: 'video',
      type: 'Event Video',
      description: 'Dynamic event recap video with interviews, highlights, and atmospheric footage.',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop',
      tags: ['Conference', 'Event', 'Interviews'],
    },
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'video', label: 'Video Editing' },
    { id: 'website', label: 'Web Design' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 via-accent/5 to-background">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold">
              Our <span className="gradient-text">Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Explore our recent projects and see the quality of work we deliver to our clients
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeFilter === filter.id
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={project.id}
                className="group overflow-hidden border-2 hover:border-primary transition-all hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white">
                      {project.category === 'video' ? (
                        <Play className="w-8 h-8 text-white ml-1" />
                      ) : (
                        <ExternalLink className="w-8 h-8 text-white" />
                      )}
                    </div>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline">{project.type}</Badge>
                    </div>
                    <h3 className="font-bold text-xl mb-2">{project.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-secondary text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-muted-foreground">
              Let's create something amazing together. Get in touch to discuss your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all hover-lift"
              >
                Get Started
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 bg-secondary text-foreground rounded-lg font-semibold hover:bg-secondary/80 transition-all hover-lift"
              >
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
