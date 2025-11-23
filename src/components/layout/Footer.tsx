'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  restaurantName: "Luigi's Pizza",
  tagline: 'Authentic Italian Pizza in the Heart of Paris - Made with Love',
  address: '123 Rue de Rivoli, 75001 Paris, France',
  phone: '+33 1 42 60 34 56',
  email: 'contact@luigispizza.paris',
  hours: 'Mon-Sun: 11:30 AM - 11:00 PM',

  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Full Menu', href: '/menu' },
  ],

  menuCategories: [
    { label: 'Classic Pizzas', href: '/menu#classic' },
    { label: 'Specialty Pizzas', href: '/menu#specialty' },
  ],

  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com/luigispizzaparis', icon: 'Facebook' },
    { platform: 'Instagram', href: 'https://instagram.com/luigispizzaparis', icon: 'Instagram' },
    { platform: 'Twitter', href: 'https://twitter.com/luigispizzaparis', icon: 'Twitter' },
  ],

  certifications: [
    '🇮🇹 Certified Authentic Italian',
    '⭐ TripAdvisor Excellence Award',
    '🌿 Fresh Local Ingredients',
  ],

  bottomText:
    "© 2024 Luigi's Pizza Paris. All rights reserved. | Proudly serving authentic Italian cuisine since 1987.",

  reservationText: 'Make a Reservation',
  reservationHref: 'tel:+33142603456',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('http')) {
      window.open(href, href.startsWith('tel:') || href.startsWith('mailto:') ? '_self' : '_blank');
    } else {
      navigate(href);
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Facebook':
        return <Facebook className="h-5 w-5" />;
      case 'Instagram':
        return <Instagram className="h-5 w-5" />;
      case 'Twitter':
        return <Twitter className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Restaurant Info */}
          <div className="space-y-4">
            <div>
              <h3 className="text-2xl font-bold mb-2">
                <span data-editable="restaurantName">{config.restaurantName}</span>
              </h3>
              <p className="text-primary-foreground/80 text-sm">
                <span data-editable="tagline">{config.tagline}</span>
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                <span className="text-sm" data-editable="address">
                  {config.address}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm" data-editable="phone">
                  {config.phone}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm" data-editable="email">
                  {config.email}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm" data-editable="hours">
                  {config.hours}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="space-y-2">
              {config.quickLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 justify-start"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`quickLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`quickLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </nav>
          </div>

          {/* Menu Categories */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Our Menu</h4>
            <nav className="space-y-2">
              {config.menuCategories.map((category, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  className="h-auto p-0 text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 justify-start"
                  onClick={() => handleNavigation(category.href)}
                  data-editable-href={`menuCategories[${idx}].href`}
                  data-href={category.href}
                >
                  <span data-editable={`menuCategories[${idx}].label`}>{category.label}</span>
                </Button>
              ))}
            </nav>

            <Button
              className="bg-accent text-accent-foreground hover:bg-accent/90 mt-4"
              onClick={() => handleNavigation(config.reservationHref)}
              data-editable-href="reservationHref"
              data-href={config.reservationHref}
            >
              <Phone className="h-4 w-4 mr-2" />
              <span data-editable="reservationText">{config.reservationText}</span>
            </Button>
          </div>

          {/* Social & Certifications */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Follow Us</h4>
            <div className="flex gap-3">
              {config.socialLinks.map((social, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="icon"
                  className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                  onClick={() => handleNavigation(social.href)}
                  data-editable-href={`socialLinks[${idx}].href`}
                  data-href={social.href}
                  aria-label={social.platform}
                >
                  {renderIcon(social.icon)}
                </Button>
              ))}
            </div>

            <div className="space-y-2 mt-6">
              <h5 className="font-medium text-sm">Our Certifications</h5>
              {config.certifications.map((cert, idx) => (
                <div key={idx} className="text-xs text-primary-foreground/80">
                  <span data-editable={`certifications[${idx}]`}>{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/20" />

        {/* Bottom Text */}
        <div className="text-center">
          <p className="text-sm text-primary-foreground/60">
            <span data-editable="bottomText">{config.bottomText}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
