// Seed data for PG Finder database
import { databaseService } from './database';

// Initial cities data
export const initialCities = [
  { name: 'Ahmedabad', state: 'Gujarat', isActive: true },
  { name: 'Vadodara', state: 'Gujarat', isActive: true },
  { name: 'Surat', state: 'Gujarat', isActive: true },
  { name: 'Rajkot', state: 'Gujarat', isActive: true },
  { name: 'Mumbai', state: 'Maharashtra', isActive: true },
  { name: 'Pune', state: 'Maharashtra', isActive: true },
  { name: 'Delhi', state: 'Delhi', isActive: true },
  { name: 'Bangalore', state: 'Karnataka', isActive: true }
];

// Areas data mapped to cities
export const initialAreas = {
  'Ahmedabad': [
    'Navrangpura', 'SG Highway', 'Bopal', 'Satellite', 'Vastrapur', 
    'Bodakdev', 'Thaltej', 'Gota', 'Naroda', 'Maninagar'
  ],
  'Vadodara': [
    'Alkapuri', 'Gotri', 'Fatehgunj', 'Akota', 'Tandalja', 
    'Subhanpura', 'Makarpura', 'Waghodia Road', 'Harni', 'Manjalpur'
  ],
  'Surat': [
    'Adajan', 'Vesu', 'Varachha', 'Katargam', 'Udhna', 
    'Sachin', 'Piplod', 'Athwa', 'Parle Point', 'City Light'
  ],
  'Rajkot': [
    'Kalavad Road', 'University Road', 'Yagnik Road', '150 Feet Ring Road',
    'Gondal Road', 'Kalawad Road', 'Mavdi', 'Shastri Nagar', 'Race Course'
  ],
  'Mumbai': [
    'Andheri', 'Bandra', 'Powai', 'Malad', 'Borivali', 
    'Goregaon', 'Kandivali', 'Dahisar', 'Mira Road', 'Thane'
  ],
  'Pune': [
    'Koregaon Park', 'Baner', 'Hinjewadi', 'Wakad', 'Aundh',
    'Viman Nagar', 'Kharadi', 'Hadapsar', 'Kondhwa', 'Katraj'
  ],
  'Delhi': [
    'Karol Bagh', 'Lajpat Nagar', 'Saket', 'Dwarka', 'Rohini',
    'Pitampura', 'Janakpuri', 'Vasant Kunj', 'Greater Kailash', 'CP'
  ],
  'Bangalore': [
    'Koramangala', 'Indiranagar', 'Whitefield', 'Electronic City', 'Marathahalli',
    'HSR Layout', 'BTM Layout', 'JP Nagar', 'Banashankari', 'Malleshwaram'
  ]
};

// Sample PG data
export const samplePGs = [
  {
    name: 'Comfort Stay PG',
    description: 'A comfortable and affordable PG accommodation with all modern amenities.',
    city: 'Ahmedabad',
    area: 'Navrangpura',
    address: '123, Navrangpura, Ahmedabad - 380009',
    occupancy: 'Double',
    price: 8000,
    contact: '9876543210',
    email: 'comfortpg@gmail.com',
    amenities: ['WiFi', 'AC', 'Laundry', 'Meals', 'Parking'],
    images: [],
    vendorId: null, // Will be set when vendor registers
    isActive: true
  },
  {
    name: 'Elite Homes PG',
    description: 'Premium PG accommodation with luxury amenities and excellent location.',
    city: 'Ahmedabad',
    area: 'SG Highway',
    address: '456, SG Highway, Ahmedabad - 380015',
    occupancy: 'Single',
    price: 12000,
    contact: '9123456780',
    email: 'elitehomes@gmail.com',
    amenities: ['WiFi', 'AC', 'Laundry', 'Meals', 'Parking', 'Gym', 'Security'],
    images: [],
    vendorId: null,
    isActive: true
  },
  {
    name: 'Sunrise PG',
    description: 'Budget-friendly PG with basic amenities and good connectivity.',
    city: 'Vadodara',
    area: 'Alkapuri',
    address: '789, Alkapuri, Vadodara - 390007',
    occupancy: 'Triple',
    price: 6000,
    contact: '9988776655',
    email: 'sunrisepg@gmail.com',
    amenities: ['WiFi', 'Laundry', 'Meals'],
    images: [],
    vendorId: null,
    isActive: true
  },
  {
    name: 'Green Valley PG',
    description: 'Eco-friendly PG with garden and fresh air environment.',
    city: 'Surat',
    area: 'Vesu',
    address: '321, Vesu, Surat - 395007',
    occupancy: 'Double',
    price: 9000,
    contact: '9871234567',
    email: 'greenvalley@gmail.com',
    amenities: ['WiFi', 'AC', 'Laundry', 'Meals', 'Garden', 'Parking'],
    images: [],
    vendorId: null,
    isActive: true
  },
  {
    name: 'Royal PG',
    description: 'Royal treatment with premium facilities and 24/7 support.',
    city: 'Rajkot',
    area: 'University Road',
    address: '654, University Road, Rajkot - 360005',
    occupancy: 'Single',
    price: 10000,
    contact: '9123456789',
    email: 'royalpg@gmail.com',
    amenities: ['WiFi', 'AC', 'Laundry', 'Meals', 'Parking', 'Security', 'Housekeeping'],
    images: [],
    vendorId: null,
    isActive: true
  }
];

// Sample vendor data
export const sampleVendors = [
  {
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '9876543210',
    userType: 'vendor',
    isActive: true,
    profile: {
      companyName: 'Comfort Stay Services',
      address: '123, Navrangpura, Ahmedabad',
      description: 'Providing quality PG accommodations since 2015'
    }
  },
  {
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '9123456780',
    userType: 'vendor',
    isActive: true,
    profile: {
      companyName: 'Elite Homes',
      address: '456, SG Highway, Ahmedabad',
      description: 'Premium PG accommodations with luxury amenities'
    }
  }
];

// Sample customer data
export const sampleCustomers = [
  {
    name: 'Amit Patel',
    email: 'amit.patel@example.com',
    phone: '9988776655',
    userType: 'customer',
    isActive: true,
    profile: {
      age: 25,
      occupation: 'Software Engineer',
      preferences: {
        budget: 10000,
        preferredAreas: ['Navrangpura', 'SG Highway'],
        occupancy: 'Double'
      }
    }
  },
  {
    name: 'Sneha Gupta',
    email: 'sneha.gupta@example.com',
    phone: '9871234567',
    userType: 'customer',
    isActive: true,
    profile: {
      age: 23,
      occupation: 'Student',
      preferences: {
        budget: 8000,
        preferredAreas: ['Alkapuri', 'Gotri'],
        occupancy: 'Triple'
      }
    }
  }
];

// Function to seed the database
export const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');

    // Seed cities
    console.log('Seeding cities...');
    for (const city of initialCities) {
      await databaseService.createUser({ ...city, userType: 'city' }); // Using users collection for cities temporarily
    }

    // Seed areas (you might want to create a separate areas collection)
    console.log('Cities and areas seeded successfully');

    // Seed sample PGs
    console.log('Seeding sample PGs...');
    for (const pg of samplePGs) {
      await databaseService.createPG(pg);
    }

    // Seed sample vendors
    console.log('Seeding sample vendors...');
    for (const vendor of sampleVendors) {
      await databaseService.createUser(vendor);
    }

    // Seed sample customers
    console.log('Seeding sample customers...');
    for (const customer of sampleCustomers) {
      await databaseService.createUser(customer);
    }

    console.log('Database seeding completed successfully!');
    return true;
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
};

// Function to get cities and areas for dropdowns
export const getCitiesAndAreas = () => {
  return {
    cities: initialCities.map(city => city.name),
    areas: initialAreas
  };
};
