'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CONTACT = {
  title: "Contact Luigi's Pizza",
  subtitle:
    'Get in touch with us for reservations, catering, or any questions about our authentic Italian cuisine.',
  formTitle: 'Send us a Message',
  locationTitle: 'Visit Our Restaurant',
  address: '123 Rue de Rivoli, 75001 Paris, France',
  phone: '+33 1 42 60 34 56',
  email: 'info@luigispizza.fr',
  hours: 'Mon-Sun: 11:30 AM - 11:00 PM',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937595!2d2.3414!3d48.8566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDUxJzI0LjAiTiAywrAyMCcyOS4wIkU!5e0!3m2!1sen!2sfr!4v1234567890',
  submitText: 'Send Message',
  successMessage: "Thank you! We'll get back to you soon.",
  contactInfo: [
    {
      icon: 'MapPin',
      label: 'Address',
      value: '123 Rue de Rivoli, 75001 Paris',
    },
    {
      icon: 'Phone',
      label: 'Phone',
      value: '+33 1 42 60 34 56',
    },
    {
      icon: 'Mail',
      label: 'Email',
      value: 'info@luigispizza.fr',
    },
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const navigate = useSmartNavigation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement form submission logic
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MapPin':
        return <MapPin className="h-5 w-5" />;
      case 'Phone':
        return <Phone className="h-5 w-5" />;
      case 'Mail':
        return <Mail className="h-5 w-5" />;
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  return (
    <section id="contact" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground">
            <CardHeader>
              <CardTitle className="text-2xl font-bold">
                <span data-editable="formTitle">{config.formTitle}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="bg-accent text-accent-foreground p-6 rounded-lg text-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="bg-primary text-primary-foreground rounded-full p-3">
                      <Send className="h-6 w-6" />
                    </div>
                  </div>
                  <p className="text-lg font-medium">
                    <span data-editable="successMessage">{config.successMessage}</span>
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-form-id="6922dd3b7c6d5d723ca4fc0d"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="bg-background border-border"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="bg-background border-border"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="bg-background border-border"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="bg-background border-border resize-none"
                      placeholder="Tell us about your inquiry, reservation request, or any questions..."
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    <span data-editable="submitText">{config.submitText}</span>
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-card text-card-foreground">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">
                  <span data-editable="locationTitle">{config.locationTitle}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {config.contactInfo.map((info, idx) => (
                  <div key={idx} className="flex items-start space-x-4">
                    <div className="bg-primary text-primary-foreground rounded-full p-2 mt-1">
                      {getIcon(info.icon)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        <span data-editable={`contactInfo[${idx}].label`}>{info.label}</span>
                      </h3>
                      <p className="text-muted-foreground">
                        <span data-editable={`contactInfo[${idx}].value`}>{info.value}</span>
                      </p>
                    </div>
                  </div>
                ))}
                <div className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground rounded-full p-2 mt-1">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Hours</h3>
                    <p className="text-muted-foreground">
                      <span data-editable="hours">{config.hours}</span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card className="bg-card text-card-foreground overflow-hidden">
              <div className="aspect-video">
                <iframe
                  src={config.mapEmbedUrl}
                  data-editable-src="mapEmbedUrl"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Luigi's Pizza Location"
                  className="w-full h-full"
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
