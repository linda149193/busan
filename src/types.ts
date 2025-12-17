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
  tags?: string[];
  isMustEat?: boolean;
  isMustBuy?: boolean;
  bookingCode?: string;
  openingHours?: string;
  coordinates?: { x: number; y: number };
  
  flight?: {
    type: 'DEPARTURE' | 'ARRIVAL';
    number: string;
    fromCode: string;
    fromCity: string;
    toCode: string;
    toCity: string;
    terminal?: string;
    dateDisplay?: string;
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