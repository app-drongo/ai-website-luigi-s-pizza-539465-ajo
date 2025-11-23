'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Pizza } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: "Luigi's Pizza",
  brandTagline: 'Authentic Italian Pizza in the Heart of Paris',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Full Menu', href: '/menu' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaText: 'Order Now',
  ctaHref: '#contact',
  phoneNumber: '+33 1 42 86 87 88',
  location: 'Paris, France',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsMobileMenuOpen(false);
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
    setIsMobileMenuOpen(false);
  };

  return (
    <section
      id="navigation"
      className="bg-background text-foreground border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-background/95"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Brand Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <Pizza className="h-6 w-6 lg:h-8 lg:w-8" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg lg:text-xl font-bold">
                <span data-editable="brandName">{config.brandName}</span>
              </h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                <span data-editable="location">{config.location}</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {config.navItems.map((item, idx) => (
              <Button
                key={idx}
                variant="ghost"
                onClick={() => handleNavClick(item.href)}
                data-editable-href={`navItems[${idx}].href`}
                data-href={item.href}
                className="text-foreground hover:text-primary hover:bg-accent transition-colors"
              >
                <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
              </Button>
            ))}
          </nav>

          {/* Desktop CTA & Contact */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="text-sm text-muted-foreground">
              <span data-editable="phoneNumber">{config.phoneNumber}</span>
            </div>
            <Button
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-card text-card-foreground w-80">
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="flex items-center justify-between pb-6 border-b border-border">
                  <div className="flex items-center space-x-3">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                      <Pizza className="h-6 w-6" />
                    </div>
                    <div>
                      <h2 className="font-bold">
                        <span data-editable="brandName">{config.brandName}</span>
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        <span data-editable="location">{config.location}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex flex-col space-y-4 py-6 flex-1">
                  {config.navItems.map((item, idx) => (
                    <Button
                      key={idx}
                      variant="ghost"
                      onClick={() => handleNavClick(item.href)}
                      data-editable-href={`navItems[${idx}].href`}
                      data-href={item.href}
                      className="justify-start text-left h-12 text-base hover:bg-accent hover:text-accent-foreground"
                    >
                      <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                    </Button>
                  ))}
                </nav>

                {/* Mobile Footer */}
                <div className="border-t border-border pt-6 space-y-4">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Call us:</p>
                    <p className="font-medium">
                      <span data-editable="phoneNumber">{config.phoneNumber}</span>
                    </p>
                  </div>
                  <Button
                    onClick={handleCTAClick}
                    data-editable-href="ctaHref"
                    data-href={config.ctaHref}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <span data-editable="ctaText">{config.ctaText}</span>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </section>
  );
}
