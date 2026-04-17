export interface CoffeeShop {
  id: string;
  name: string;
  address: string;
  rating: number;
  priceLevel: '$' | '$$' | '$$$';
  specialties: string[];
  distance: number; // in miles
}

// Mock data - in a real implementation, this would call an external API
const mockCoffeeShops: CoffeeShop[] = [
  {
    id: '1',
    name: 'Panther Coffee',
    address: '2390 NW 2nd Ave, Miami, FL 33127',
    rating: 4.7,
    priceLevel: '$$',
    specialties: ['Cold Brew', 'Espresso', 'Pour Over'],
    distance: 0.5
  },
  {
    id: '2',
    name: 'Eternity Coffee Roasters',
    address: '88 SW 8th St, Miami, FL 33130',
    rating: 4.6,
    priceLevel: '$$',
    specialties: ['Latte Art', 'Single Origin', 'Matcha'],
    distance: 1.2
  },
  {
    id: '3',
    name: 'Vice City Bean',
    address: '50 NE 39th St, Miami, FL 33137',
    rating: 4.5,
    priceLevel: '$',
    specialties: ['Cuban Coffee', 'Pastries', 'Iced Coffee'],
    distance: 0.8
  },
  {
    id: '4',
    name: 'All Day',
    address: '1035 N Miami Ave, Miami, FL 33136',
    rating: 4.4,
    priceLevel: '$$$',
    specialties: ['Avocado Toast', 'Flat White', 'Breakfast'],
    distance: 1.5
  },
  {
    id: '5',
    name: 'Miami Coffee Roasters',
    address: '297 NW 25th St, Miami, FL 33127',
    rating: 4.8,
    priceLevel: '$$',
    specialties: ['Roastery Tours', 'Coffee Classes', 'Bulk Beans'],
    distance: 2.1
  }
];

export const coffeeService = {
  async findCoffeeShops(location: string): Promise<CoffeeShop[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // In a real implementation, this would call an external API like Yelp or Google Places
    // For now, return mock data filtered by location relevance
    const locationLower = location.toLowerCase();
    
    if (locationLower.includes('miami')) {
      return mockCoffeeShops
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3);
    }
    
    // For other locations, return a subset
    return mockCoffeeShops.slice(0, 2).map(shop => ({
      ...shop,
      name: `${shop.name} (${location})`,
      address: `Various locations in ${location}`
    }));
  },
  
  async getCoffeeShopDetails(id: string): Promise<CoffeeShop | null> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockCoffeeShops.find(shop => shop.id === id) || null;
  }
};
