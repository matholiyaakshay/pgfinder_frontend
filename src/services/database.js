// Database service for PG Finder application
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase';

// Collection names
export const COLLECTIONS = {
  USERS: 'users',
  PGS: 'pgs',
  CITIES: 'cities',
  AREAS: 'areas',
  BOOKINGS: 'bookings',
  REVIEWS: 'reviews',
  INQUIRIES: 'inquiries'
};

// User Types
export const USER_TYPES = {
  CUSTOMER: 'customer',
  VENDOR: 'vendor',
  ADMIN: 'admin'
};

// Database service class
class DatabaseService {
  
  // ========== USER OPERATIONS ==========
  
  // Create a new user
  async createUser(userData) {
    try {
      const userRef = await addDoc(collection(db, COLLECTIONS.USERS), {
        ...userData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: userRef.id, ...userData };
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  // Get user by ID
  async getUserById(userId) {
    try {
      const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, userId));
      if (userDoc.exists()) {
        return { id: userDoc.id, ...userDoc.data() };
      }
      return null;
    } catch (error) {
      console.error('Error getting user:', error);
      throw error;
    }
  }

  // Get user by email
  async getUserByEmail(email) {
    try {
      const q = query(collection(db, COLLECTIONS.USERS), where('email', '==', email));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        return { id: doc.id, ...doc.data() };
      }
      return null;
    } catch (error) {
      console.error('Error getting user by email:', error);
      throw error;
    }
  }

  // Update user
  async updateUser(userId, updateData) {
    try {
      const userRef = doc(db, COLLECTIONS.USERS, userId);
      await updateDoc(userRef, {
        ...updateData,
        updatedAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }

  // ========== PG OPERATIONS ==========

  // Create a new PG listing
  async createPG(pgData) {
    try {
      const pgRef = await addDoc(collection(db, COLLECTIONS.PGS), {
        ...pgData,
        isActive: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: pgRef.id, ...pgData };
    } catch (error) {
      console.error('Error creating PG:', error);
      throw error;
    }
  }

  // Get all PGs with filters
  async getPGs(filters = {}) {
    try {
      let q = query(collection(db, COLLECTIONS.PGS), where('isActive', '==', true));
      
      if (filters.city) {
        q = query(q, where('city', '==', filters.city));
      }
      if (filters.area) {
        q = query(q, where('area', '==', filters.area));
      }
      if (filters.occupancy) {
        q = query(q, where('occupancy', '==', filters.occupancy));
      }
      if (filters.minPrice) {
        q = query(q, where('price', '>=', filters.minPrice));
      }
      if (filters.maxPrice) {
        q = query(q, where('price', '<=', filters.maxPrice));
      }
      if (filters.vendorId) {
        q = query(q, where('vendorId', '==', filters.vendorId));
      }

      q = query(q, orderBy('createdAt', 'desc'));
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting PGs:', error);
      throw error;
    }
  }

  // Get PG by ID
  async getPGById(pgId) {
    try {
      const pgDoc = await getDoc(doc(db, COLLECTIONS.PGS, pgId));
      if (pgDoc.exists()) {
        return { id: pgDoc.id, ...pgDoc.data() };
      }
      return null;
    } catch (error) {
      console.error('Error getting PG:', error);
      throw error;
    }
  }

  // Update PG
  async updatePG(pgId, updateData) {
    try {
      const pgRef = doc(db, COLLECTIONS.PGS, pgId);
      await updateDoc(pgRef, {
        ...updateData,
        updatedAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      console.error('Error updating PG:', error);
      throw error;
    }
  }

  // Delete PG (soft delete)
  async deletePG(pgId) {
    try {
      const pgRef = doc(db, COLLECTIONS.PGS, pgId);
      await updateDoc(pgRef, {
        isActive: false,
        updatedAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      console.error('Error deleting PG:', error);
      throw error;
    }
  }

  // ========== LOCATION OPERATIONS ==========

  // Get all cities
  async getCities() {
    try {
      const q = query(collection(db, COLLECTIONS.CITIES), orderBy('name'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting cities:', error);
      throw error;
    }
  }

  // Get areas by city
  async getAreasByCity(cityId) {
    try {
      const q = query(
        collection(db, COLLECTIONS.AREAS), 
        where('cityId', '==', cityId),
        orderBy('name')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting areas:', error);
      throw error;
    }
  }

  // ========== BOOKING OPERATIONS ==========

  // Create a booking/inquiry
  async createBooking(bookingData) {
    try {
      const bookingRef = await addDoc(collection(db, COLLECTIONS.BOOKINGS), {
        ...bookingData,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: bookingRef.id, ...bookingData };
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  }

  // Get bookings by customer
  async getBookingsByCustomer(customerId) {
    try {
      const q = query(
        collection(db, COLLECTIONS.BOOKINGS),
        where('customerId', '==', customerId),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting customer bookings:', error);
      throw error;
    }
  }

  // Get bookings by vendor
  async getBookingsByVendor(vendorId) {
    try {
      const q = query(
        collection(db, COLLECTIONS.BOOKINGS),
        where('vendorId', '==', vendorId),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting vendor bookings:', error);
      throw error;
    }
  }

  // Update booking status
  async updateBookingStatus(bookingId, status) {
    try {
      const bookingRef = doc(db, COLLECTIONS.BOOKINGS, bookingId);
      await updateDoc(bookingRef, {
        status,
        updatedAt: serverTimestamp()
      });
      return true;
    } catch (error) {
      console.error('Error updating booking status:', error);
      throw error;
    }
  }

  // ========== REVIEW OPERATIONS ==========

  // Create a review
  async createReview(reviewData) {
    try {
      const reviewRef = await addDoc(collection(db, COLLECTIONS.REVIEWS), {
        ...reviewData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: reviewRef.id, ...reviewData };
    } catch (error) {
      console.error('Error creating review:', error);
      throw error;
    }
  }

  // Get reviews by PG
  async getReviewsByPG(pgId) {
    try {
      const q = query(
        collection(db, COLLECTIONS.REVIEWS),
        where('pgId', '==', pgId),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error('Error getting reviews:', error);
      throw error;
    }
  }

  // ========== SEARCH OPERATIONS ==========

  // Search PGs with advanced filters
  async searchPGs(searchParams) {
    try {
      const filters = {};
      
      if (searchParams.city) filters.city = searchParams.city;
      if (searchParams.area) filters.area = searchParams.area;
      if (searchParams.occupancy) filters.occupancy = searchParams.occupancy;
      if (searchParams.minPrice) filters.minPrice = searchParams.minPrice;
      if (searchParams.maxPrice) filters.maxPrice = searchParams.maxPrice;
      
      return await this.getPGs(filters);
    } catch (error) {
      console.error('Error searching PGs:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const databaseService = new DatabaseService();
export default databaseService;
