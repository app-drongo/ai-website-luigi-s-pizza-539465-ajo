'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Phone, Clock, ArrowLeft } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PAGE_HEADER = {
  title: 'Full Menu',
  subtitle: 'Discover Our Complete Selection of Authentic Italian Pizzas',
  restaurantName: "Luigi's Pizza",
  location: 'Paris, France',
  phone: '+33 1 42 86 87 88',
  hours: 'Open Daily 11:30 AM - 11:00 PM',
  backText: 'Back to Home',
  backHref: '/',
  specialBadge: 'Authentic Italian',
  description:
    'From traditional Margherita to our signature creations, each pizza is crafted with imported Italian ingredients and baked in our wood-fired oven.',
  menuCategories: ['Classic Pizzas', 'Gourmet Selection', 'Vegetarian Options'],
} as const;

type PageHeaderProps = Partial<typeof DEFAULT_PAGE_HEADER>;

export default function Pageheader(props: PageHeaderProps) {
  const config = { ...DEFAULT_PAGE_HEADER, ...props };
  const navigate = useSmartNavigation();

  const handleBackClick = () => {
    navigate(config.backHref);
  };

  return (
    <section id="page-header" className="bg-background text-foreground py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={handleBackClick}
            data-editable-href="backHref"
            data-href={config.backHref}
            className="text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            <span data-editable="backText">{config.backText}</span>
          </Button>
        </div>

        {/* Header Content */}
        <div className="grid gap-8 lg:gap-12 lg:grid-cols-2 items-center">
          {/* Left Column - Main Content */}
          <div className="space-y-6">
            {/* Badge */}
            <div className="flex items-center gap-3">
              <Badge
                variant="secondary"
                className="bg-destructive/10 text-destructive border-destructive/20 px-3 py-1"
              >
                <span data-editable="specialBadge">{config.specialBadge}</span>
              </Badge>
            </div>

            {/* Title */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                <span data-editable="title">{config.title}</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Menu Categories */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Browse Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                {config.menuCategories.map((category, idx) => (
                  <Badge
                    key={idx}
                    variant="outline"
                    className="border-border hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
                  >
                    <span data-editable={`menuCategories[${idx}]`}>{category}</span>
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Restaurant Info */}
          <div className="lg:justify-self-end w-full lg:max-w-md">
            <Card className="bg-card text-card-foreground border-border shadow-lg">
              <CardContent className="p-6 space-y-6">
                {/* Restaurant Name */}
                <div className="text-center border-b border-border pb-4">
                  <h2 className="text-2xl font-bold text-destructive">
                    <span data-editable="restaurantName">{config.restaurantName}</span>
                  </h2>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                  {/* Location */}
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-destructive flex-shrink-0" />
                    <span className="text-sm">
                      <span data-editable="location">{config.location}</span>
                    </span>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Phone className="w-5 h-5 text-destructive flex-shrink-0" />
                    <span className="text-sm">
                      <span data-editable="phone">{config.phone}</span>
                    </span>
                  </div>

                  {/* Hours */}
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="w-5 h-5 text-destructive flex-shrink-0" />
                    <span className="text-sm">
                      <span data-editable="hours">{config.hours}</span>
                    </span>
                  </div>
                </div>

                {/* Decorative Element */}
                <div className="pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 text-destructive">
                      <div className="w-2 h-2 bg-destructive rounded-full"></div>
                      <span className="text-sm font-medium">Buon Appetito!</span>
                      <div className="w-2 h-2 bg-destructive rounded-full"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
