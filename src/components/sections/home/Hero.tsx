'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, Star, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  restaurantName: "Luigi's Pizza",
  tagline: 'Authentic Italian Pizza in the Heart of Paris',
  subtitle: 'Made with Love',
  location: '15 Rue de Rivoli, 75001 Paris, France',
  openHours: 'Open Daily 11:30 AM - 11:00 PM',
  rating: '4.8',
  reviewCount: '250+ Reviews',
  ctaText: 'View Full Menu',
  ctaHref: '/menu',
  secondaryCtaText: 'Order Now',
  secondaryCtaHref: '/order',
  heroImageUrl:
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&h=800&fit=crop&crop=center',
  heroImageAlt: 'Delicious Italian pizza with fresh ingredients',
  specialties: [
    'Wood-fired Neapolitan Pizza',
    'Fresh Mozzarella di Bufala',
    'Imported Italian Ingredients',
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleMenuClick = () => {
    navigate(config.ctaHref);
  };

  const handleOrderClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-background dark:from-red-950/20 dark:to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-2 items-center min-h-[90vh] py-20">
          {/* Content Side */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Restaurant Name */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                <span
                  data-editable="restaurantName"
                  className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent"
                >
                  {config.restaurantName}
                </span>
              </h1>

              <p className="text-xl sm:text-2xl text-muted-foreground font-medium">
                <span data-editable="tagline">{config.tagline}</span>
              </p>

              <p className="text-lg text-accent-foreground italic">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* Location & Hours */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-red-600" />
                <span data-editable="location" className="text-sm sm:text-base">
                  {config.location}
                </span>
              </div>

              <div className="flex items-center gap-3 text-muted-foreground">
                <Clock className="h-5 w-5 text-red-600" />
                <span data-editable="openHours" className="text-sm sm:text-base">
                  {config.openHours}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Star className="h-5 w-5 text-yellow-500 fill-current" />
                <span data-editable="rating" className="font-semibold text-foreground">
                  {config.rating}
                </span>
                <span data-editable="reviewCount" className="text-muted-foreground text-sm">
                  ({config.reviewCount})
                </span>
              </div>
            </div>

            {/* Specialties */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground">Our Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {config.specialties.map((specialty, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 px-3 py-1"
                  >
                    <span data-editable={`specialties[${idx}]`}>{specialty}</span>
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={handleMenuClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg font-semibold group"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={handleOrderClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-8 py-3 text-lg font-semibold"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Image Side */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <Card className="overflow-hidden shadow-2xl border-0 bg-card">
              <CardContent className="p-0">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={config.heroImageUrl}
                    alt={config.heroImageAlt}
                    data-editable-src="heroImageUrl"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                    priority
                  />

                  {/* Overlay Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-red-600 text-white px-3 py-1 text-sm font-semibold">
                      Authentic Italian
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-full opacity-60" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-red-50 dark:bg-red-950/20 rounded-full opacity-40" />
          </div>
        </div>
      </div>
    </section>
  );
}
