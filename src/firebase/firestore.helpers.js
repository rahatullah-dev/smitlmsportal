import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  addDoc, 
  setDoc,
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  orderBy,
  limit,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase.config';

/**
 * Reusable Firestore Database Helper Abstractions
 */
export const firestoreHelpers = {
  /**
   * Retrieve single document by collection name and document ID
   * @param {string} collectionName 
   * @param {string} docId 
   */
  async getDocument(collectionName, docId) {
    try {
      const docRef = doc(db, collectionName, docId);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        return { data: { id: snapshot.id, ...snapshot.data() }, error: null };
      }
      return { data: null, error: 'Document not found' };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  /**
   * Retrieve all documents in a collection
   * @param {string} collectionName 
   */
  async getDocuments(collectionName) {
    try {
      const colRef = collection(db, collectionName);
      const snapshot = await getDocs(colRef);
      const documents = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      return { data: documents, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },

  /**
   * Add a new document to a collection
   * @param {string} collectionName 
   * @param {Object} data 
   */
  async addDocument(collectionName, data) {
    try {
      const colRef = collection(db, collectionName);
      const docRef = await addDoc(colRef, {
        ...data,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      return { id: docRef.id, error: null };
    } catch (error) {
      return { id: null, error: error.message };
    }
  },

  /**
   * Set/Upsert document with custom doc ID
   * @param {string} collectionName 
   * @param {string} docId 
   * @param {Object} data 
   */
  async setDocument(collectionName, docId, data) {
    try {
      const docRef = doc(db, collectionName, docId);
      await setDoc(docRef, {
        ...data,
        updatedAt: new Date().toISOString(),
      }, { merge: true });
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  /**
   * Update existing document
   * @param {string} collectionName 
   * @param {string} docId 
   * @param {Object} updates 
   */
  async updateDocument(collectionName, docId, updates) {
    try {
      const docRef = doc(db, collectionName, docId);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: new Date().toISOString(),
      });
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  /**
   * Delete document by ID
   * @param {string} collectionName 
   * @param {string} docId 
   */
  async deleteDocument(collectionName, docId) {
    try {
      const docRef = doc(db, collectionName, docId);
      await deleteDoc(docRef);
      return { success: true, error: null };
    } catch (error) {
      return { success: false, error: error.message };
    }
  },

  /**
   * Query collection with dynamic constraints
   * @param {string} collectionName 
   * @param {Array} conditions Array of where clause objects [{ field, op, value }]
   * @param {Object} options { orderByField, orderDirection, limitCount }
   */
  async queryDocuments(collectionName, conditions = [], options = {}) {
    try {
      const colRef = collection(db, collectionName);
      let queryConstraints = conditions.map((c) => where(c.field, c.op, c.value));

      if (options.orderByField) {
        queryConstraints.push(orderBy(options.orderByField, options.orderDirection || 'asc'));
      }
      if (options.limitCount) {
        queryConstraints.push(limit(options.limitCount));
      }

      const q = query(colRef, ...queryConstraints);
      const snapshot = await getDocs(q);
      const documents = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      return { data: documents, error: null };
    } catch (error) {
      return { data: [], error: error.message };
    }
  },
};
