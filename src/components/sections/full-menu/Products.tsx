'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Users } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRODUCTS = {
  title: "Luigi's Complete Menu",
  subtitle: 'Authentic Italian Cuisine Made with Love in Paris',
  backToHomeText: '← Back to Home',
  backToHomeHref: '/',
  categories: [
    {
      name: 'Classic Pizzas',
      description: 'Traditional Italian recipes passed down through generations',
      items: [
        {
          name: 'Margherita Classica',
          description:
            'San Marzano tomatoes, fresh mozzarella di bufala, basil, extra virgin olive oil',
          price: '€16',
          imageUrl:
            'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&h=300&fit=crop',
          imageAlt: 'Classic Margherita pizza',
          prepTime: '12 min',
          serves: '2-3',
          isPopular: true,
        },
        {
          name: 'Quattro Stagioni',
          description: 'Artichokes, mushrooms, ham, olives, mozzarella, tomato sauce',
          price: '€22',
          imageUrl:
            'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
          imageAlt: 'Quattro Stagioni pizza',
          prepTime: '15 min',
          serves: '2-3',
          isPopular: false,
        },
      ],
    },
    {
      name: 'Gourmet Specialties',
      description: "Chef Luigi's signature creations with premium ingredients",
      items: [
        {
          name: 'Tartufo Nero',
          description: 'Black truffle, wild mushrooms, fontina cheese, arugula, white sauce',
          price: '€28',
          imageUrl:
            'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
          imageAlt: 'Black truffle pizza',
          prepTime: '18 min',
          serves: '2-3',
          isPopular: true,
        },
        {
          name: 'Prosciutto di Parma',
          description: '24-month aged Parma ham, burrata, cherry tomatoes, rocket, balsamic glaze',
          price: '€24',
          imageUrl:
            'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=300&fit=crop',
          imageAlt: 'Prosciutto di Parma pizza',
          prepTime: '14 min',
          serves: '2-3',
          isPopular: false,
        },
      ],
    },
  ],
} as const;

type ProductsProps = Partial<typeof DEFAULT_PRODUCTS>;

export default function Products(props: ProductsProps) {
  const config = { ...DEFAULT_PRODUCTS, ...props };
  const navigate = useSmartNavigation();
  const [selectedCategory, setSelectedCategory] = useState(0);

  const handleBackToHome = () => {
    navigate(config.backToHomeHref);
  };

  return (
    <section id="products" className="bg-background text-foreground min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <Button
            variant="ghost"
            onClick={handleBackToHome}
            className="mb-6 text-muted-foreground hover:text-foreground"
            data-editable-href="backToHomeHref"
            data-href={config.backToHomeHref}
          >
            <span data-editable="backToHomeText">{config.backToHomeText}</span>
          </Button>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 text-primary">
            <span data-editable="title">{config.title}</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {config.categories.map((category, idx) => (
            <Button
              key={idx}
              variant={selectedCategory === idx ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(idx)}
              className="text-lg px-6 py-3"
            >
              <span data-editable={`categories[${idx}].name`}>{category.name}</span>
            </Button>
          ))}
        </div>

        {/* Selected Category */}
        <div className="mb-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-3 text-primary">
              <span data-editable={`categories[${selectedCategory}].name`}>
                {config.categories[selectedCategory].name}
              </span>
            </h2>
            <p className="text-lg text-muted-foreground">
              <span data-editable={`categories[${selectedCategory}].description`}>
                {config.categories[selectedCategory].description}
              </span>
            </p>
          </div>

          {/* Menu Items Grid */}
          <div className="grid gap-8 md:gap-12">
            {config.categories[selectedCategory].items.map((item, itemIdx) => (
              <Card
                key={itemIdx}
                className="overflow-hidden bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  {/* Image */}
                  <div className="relative h-64 md:h-full">
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      fill
                      className="object-cover"
                      data-editable-src={`categories[${selectedCategory}].items[${itemIdx}].imageUrl`}
                    />
                    {item.isPopular && (
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                        <Star className="w-3 h-3 mr-1" />
                        Popular
                      </Badge>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <CardHeader className="p-0 mb-4">
                        <div className="flex justify-between items-start mb-2">
                          <CardTitle className="text-2xl font-bold text-primary">
                            <span
                              data-editable={`categories[${selectedCategory}].items[${itemIdx}].name`}
                            >
                              {item.name}
                            </span>
                          </CardTitle>
                          <span className="text-2xl font-bold text-primary">
                            <span
                              data-editable={`categories[${selectedCategory}].items[${itemIdx}].price`}
                            >
                              {item.price}
                            </span>
                          </span>
                        </div>
                      </CardHeader>

                      <CardContent className="p-0">
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          <span
                            data-editable={`categories[${selectedCategory}].items[${itemIdx}].description`}
                          >
                            {item.description}
                          </span>
                        </p>

                        <div className="flex gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span
                              data-editable={`categories[${selectedCategory}].items[${itemIdx}].prepTime`}
                            >
                              {item.prepTime}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            <span>Serves </span>
                            <span
                              data-editable={`categories[${selectedCategory}].items[${itemIdx}].serves`}
                            >
                              {item.serves}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </div>

                    <Button className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90 w-full">
                      Order Now
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
