export enum Category {
  SIGHTSEEING = 'SIGHTSEEING',
  FOOD = 'FOOD',
  TRANSPORT = 'TRANSPORT',
  SHOPPING = 'SHOPPING',
  HOTEL = 'HOTEL',
  OTHER = 'OTHER'
}

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  location: string;
  category: Category;
  description?: string;
  notes?: string;
  // "AI" Extracted tags
  tags?: string[];
  isMustEat?: boolean;
  isMustBuy?: boolean;
  bookingCode?: string;
  // New fields
  openingHours?: string;
  coordinates?: { x: number; y: number }; // Percentage 0-100 on the stylized map
  
  // Flight Specific
  flight?: {
    type: 'DEPARTURE' | 'ARRIVAL';
    number: string;
    fromCode: string;
    fromCity: string;
    toCode: string;
    toCity: string;
    terminal?: string;
    dateDisplay?: string; // e.g., "12/19 (四)"
    arrivalTime?: string;
  };
}

export interface DaySchedule {
  day: number;
  date: string;
  weekday: string;
  weather: {
    temp: string;
    condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Windy';
    rainProb: string;
  };
  items: ItineraryItem[];
}

export interface Expense {
  id: string;
  item: string;
  amountKRW: number;
  note?: string;
}