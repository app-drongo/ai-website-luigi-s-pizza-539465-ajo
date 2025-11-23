'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Heart, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRODUCT_SHOWCASE = {
  title: 'Our Signature Pizzas',
  subtitle:
    'Handcrafted with authentic Italian ingredients, baked to perfection in our traditional wood-fired oven',
  ctaText: 'View Full Menu',
  ctaHref: '/menu',
  products: [
    {
      id: 'margherita',
      name: 'Pizza Margherita',
      description: 'Fresh mozzarella, San Marzano tomatoes, fresh basil, extra virgin olive oil',
      price: '€16',
      imageUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=800&h=600&fit=crop',
      imageAlt: 'Classic Margherita pizza with fresh basil',
      rating: 4.9,
      isPopular: true,
      category: 'Classic',
    },
    {
      id: 'quattro-stagioni',
      name: 'Quattro Stagioni',
      description: 'Artichokes, mushrooms, ham, olives, mozzarella, tomato sauce',
      price: '€22',
      imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop',
      imageAlt: 'Quattro Stagioni pizza with four sections',
      rating: 4.8,
      isPopular: false,
      category: 'Specialty',
    },
    {
      id: 'diavola',
      name: 'Pizza Diavola',
      description: 'Spicy salami, mozzarella, tomato sauce, chili flakes, oregano',
      price: '€19',
      imageUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&h=600&fit=crop',
      imageAlt: 'Spicy Diavola pizza with salami',
      rating: 4.7,
      isPopular: true,
      category: 'Spicy',
    },
  ],
} as const;

type ProductShowcaseProps = Partial<typeof DEFAULT_PRODUCT_SHOWCASE>;

export default function Productshowcase(props: ProductShowcaseProps) {
  const config = { ...DEFAULT_PRODUCT_SHOWCASE, ...props };
  const navigate = useSmartNavigation();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const handleViewMenu = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="product-showcase" className="bg-background text-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {config.products.map((product, idx) => (
            <Card
              key={product.id}
              className="bg-card text-card-foreground overflow-hidden group hover:shadow-lg transition-all duration-300"
            >
              <div className="relative">
                <Image
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  data-editable-src={`products[${idx}].imageUrl`}
                  width={800}
                  height={600}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {product.isPopular && (
                    <Badge className="bg-destructive text-destructive-foreground">Popular</Badge>
                  )}
                  <Badge variant="secondary">
                    <span data-editable={`products[${idx}].category`}>{product.category}</span>
                  </Badge>
                </div>

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
                  aria-label={`${favorites.has(product.id) ? 'Remove from' : 'Add to'} favorites`}
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.has(product.id)
                        ? 'fill-destructive text-destructive'
                        : 'text-muted-foreground'
                    }`}
                  />
                </button>
              </div>

              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold">
                    <span data-editable={`products[${idx}].name`}>{product.name}</span>
                  </h3>
                  <div className="text-2xl font-bold text-primary">
                    <span data-editable={`products[${idx}].price`}>{product.price}</span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  <span data-editable={`products[${idx}].description`}>{product.description}</span>
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">
                      <span data-editable={`products[${idx}].rating`}>{product.rating}</span>
                    </span>
                  </div>

                  <Button
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleViewMenu}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
