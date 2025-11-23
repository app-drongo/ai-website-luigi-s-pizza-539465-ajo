'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: "Contact Luigi's Pizza",
  subtitle:
    'Get in touch with us for reservations, catering, or any questions about our authentic Italian cuisine.',
  formTitle: 'Send us a Message',
  namePlaceholder: 'Your Name',
  emailPlaceholder: 'Your Email',
  messagePlaceholder: 'Tell us how we can help you...',
  submitText: 'Send Message',
  locationTitle: 'Visit Our Restaurant',
  address: '42 Rue de Rivoli, 75001 Paris, France',
  phone: '+33 1 42 97 48 85',
  email: 'bonjour@luigispizza.paris',
  hours: [
    'Monday - Thursday: 11:30 AM - 10:30 PM',
    'Friday - Saturday: 11:30 AM - 11:30 PM',
    'Sunday: 12:00 PM - 10:00 PM',
  ],
  mapTitle: 'Find Us in the Heart of Paris',
  mapDescription: 'Located near the Louvre Museum, in the historic 1st arrondissement',
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    // Reset success message after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">
                <span data-editable="formTitle">{config.formTitle}</span>
              </h3>

              {isSubmitted && (
                <div className="bg-accent text-accent-foreground p-4 rounded-lg mb-6 border border-border">
                  <p className="font-medium">Grazie! Your message has been sent successfully.</p>
                  <p className="text-sm mt-1">We'll get back to you within 24 hours.</p>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="6922dd187c6d5d723ca4fc0a"
              >
                <div>
                  <Input
                    type="text"
                    placeholder={config.namePlaceholder}
                    value={formData.name}
                    onChange={e => handleInputChange('name', e.target.value)}
                    required
                    className="bg-background text-foreground border-border"
                    data-editable="namePlaceholder"
                  />
                </div>

                <div>
                  <Input
                    type="email"
                    placeholder={config.emailPlaceholder}
                    value={formData.email}
                    onChange={e => handleInputChange('email', e.target.value)}
                    required
                    className="bg-background text-foreground border-border"
                    data-editable="emailPlaceholder"
                  />
                </div>

                <div>
                  <Textarea
                    placeholder={config.messagePlaceholder}
                    value={formData.message}
                    onChange={e => handleInputChange('message', e.target.value)}
                    required
                    rows={5}
                    className="bg-background text-foreground border-border resize-none"
                    data-editable="messagePlaceholder"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <Send className="w-4 h-4 mr-2" />
                  <span data-editable="submitText">
                    {isSubmitting ? 'Sending...' : config.submitText}
                  </span>
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">
                  <span data-editable="locationTitle">{config.locationTitle}</span>
                </h3>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-muted-foreground">
                        <span data-editable="address">{config.address}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-muted-foreground">
                        <span data-editable="phone">{config.phone}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-muted-foreground">
                        <span data-editable="email">{config.email}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Opening Hours</p>
                      <div className="text-muted-foreground space-y-1">
                        {config.hours.map((hour, idx) => (
                          <p key={idx}>
                            <span data-editable={`hours[${idx}]`}>{hour}</span>
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map Placeholder */}
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">
                  <span data-editable="mapTitle">{config.mapTitle}</span>
                </h3>
                <p className="text-muted-foreground mb-6">
                  <span data-editable="mapDescription">{config.mapDescription}</span>
                </p>
                <div className="bg-muted rounded-lg h-48 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-muted-foreground">Interactive Map</p>
                    <p className="text-sm text-muted-foreground">42 Rue de Rivoli, Paris</p>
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
