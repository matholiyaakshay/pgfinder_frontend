// Database initialization script
import { seedDatabase } from '../services/seedData';
import { databaseService } from '../services/database';

// Function to initialize the database with sample data
export const initializeDatabase = async () => {
  try {
    console.log('Initializing PG Finder database...');
    
    // Check if database already has data
    const existingPGs = await databaseService.getPGs();
    
    if (existingPGs.length === 0) {
      console.log('Database is empty. Seeding with initial data...');
      await seedDatabase();
      console.log('Database initialization completed successfully!');
    } else {
      console.log('Database already contains data. Skipping initialization.');
    }
    
    return true;
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

// Function to check database connection
export const checkDatabaseConnection = async () => {
  try {
    await databaseService.getPGs();
    console.log('Database connection successful');
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
};

// Auto-initialize database when this module is imported
// You can call this in your main App component
export const autoInitializeDatabase = async () => {
  try {
    const isConnected = await checkDatabaseConnection();
    if (isConnected) {
      await initializeDatabase();
    }
  } catch (error) {
    console.error('Auto-initialization failed:', error);
  }
};
