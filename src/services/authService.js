// Authentication service for PG Finder
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile 
} from 'firebase/auth';
import { auth } from '../firebase';
import { databaseService, USER_TYPES } from './database';

class AuthService {
  
  // Register a new user
  async register(userData) {
    try {
      const { email, password, name, phone, userType, ...additionalData } = userData;
      
      // Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Update display name
      await updateProfile(user, { displayName: name });
      
      // Create user document in Firestore
      const userDoc = await databaseService.createUser({
        uid: user.uid,
        name,
        email,
        phone,
        userType: userType || USER_TYPES.CUSTOMER,
        isActive: true,
        profile: additionalData.profile || {},
        ...additionalData
      });
      
      return { user, userDoc };
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  // Login user
  async login(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      
      // Get user data from Firestore
      const userDoc = await databaseService.getUserByEmail(email);
      
      if (!userDoc) {
        throw new Error('User data not found');
      }
      
      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify(userDoc));
      
      return { user, userDoc };
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  // Logout user
  async logout() {
    try {
      await signOut(auth);
      localStorage.removeItem('user');
      localStorage.removeItem('vendor');
      return true;
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  // Get current user
  getCurrentUser() {
    const user = auth.currentUser;
    if (user) {
      const userData = localStorage.getItem('user');
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  }

  // Check if user is authenticated
  isAuthenticated() {
    return !!auth.currentUser;
  }

  // Check if user is vendor
  isVendor() {
    const user = this.getCurrentUser();
    return user && user.userType === USER_TYPES.VENDOR;
  }

  // Check if user is customer
  isCustomer() {
    const user = this.getCurrentUser();
    return user && user.userType === USER_TYPES.CUSTOMER;
  }

  // Listen to auth state changes
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await databaseService.getUserByEmail(user.email);
          if (userDoc) {
            localStorage.setItem('user', JSON.stringify(userDoc));
            callback(userDoc);
          } else {
            callback(null);
          }
        } catch (error) {
          console.error('Error getting user data:', error);
          callback(null);
        }
      } else {
        localStorage.removeItem('user');
        callback(null);
      }
    });
  }

  // Update user profile
  async updateProfile(userId, updateData) {
    try {
      await databaseService.updateUser(userId, updateData);
      
      // Update localStorage
      const currentUser = this.getCurrentUser();
      if (currentUser && currentUser.id === userId) {
        const updatedUser = { ...currentUser, ...updateData };
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
      
      return true;
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const authService = new AuthService();
export default authService;
