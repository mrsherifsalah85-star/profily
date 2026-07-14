import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile,
  User
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  addDoc,
  serverTimestamp,
  orderBy
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ==================== AUTH ====================

export async function registerUser(email: string, password: string, displayName: string, username: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await updateProfile(user, { displayName });

    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email,
      displayName,
      username,
      createdAt: serverTimestamp(),
      profile: {
        bio: '',
        subject: '',
        phone: '',
        whatsapp: '',
        location: '',
        avatar: '',
        cover: '',
        socialLinks: {},
        features: [],
      },
      stats: { visitCount: 0, rating: 0, reviewCount: 0 },
      isPublic: true,
    });

    await setDoc(doc(db, 'usernames', username), { uid: user.uid, email });

    return { success: true, user };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function loginUser(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function logoutUser() {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function checkUsername(username: string) {
  try {
    const docRef = doc(db, 'usernames', username);
    const docSnap = await getDoc(docRef);
    return { available: !docSnap.exists() };
  } catch (error: any) {
    return { available: false, error: error.message };
  }
}

// ==================== PROFILE ====================

export async function getUserProfile(uid: string) {
  try {
    const docRef = doc(db, 'users', uid);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) return { success: true, data: docSnap.data() };
    return { success: false, error: 'User not found' };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getProfileByUsername(username: string) {
  try {
    const usernameDoc = await getDoc(doc(db, 'usernames', username));
    if (!usernameDoc.exists()) return { success: false, error: 'Username not found' };

    const uid = usernameDoc.data().uid;
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) return { success: true, data: userDoc.data() };
    return { success: false, error: 'Profile not found' };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateUserProfile(uid: string, data: any) {
  try {
    await updateDoc(doc(db, 'users', uid), { ...data, updatedAt: serverTimestamp() });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

// ==================== ORDERS ====================

export async function createOrder(orderData: {
  teacherUid: string;
  teacherUsername: string;
  studentName: string;
  studentPhone: string;
  bookingType: string;
  bookingDate: string;
  notes: string;
  status?: string;
}) {
  try {
    const ordersRef = collection(db, 'orders');
    const newOrder = {
      ...orderData,
      status: orderData.status || 'pending',
      createdAt: serverTimestamp(),
    };
    const docRef = await addDoc(ordersRef, newOrder);
    return { success: true, orderId: docRef.id };
  } catch (error) {
    console.error('Error creating order:', error);
    return { success: false, error: 'فشل في إنشاء الحجز' };
  }
}

export async function getOrdersByTeacher(teacherUid: string) {
  try {
    const ordersRef = collection(db, 'orders');
    const q = query(
      ordersRef,
      where('teacherUid', '==', teacherUid),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    const orders = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    return { success: true, orders };
  } catch (error) {
    console.error('Error getting orders:', error);
    return { success: false, error: 'فشل في جلب الحجوزات' };
  }
}

export async function updateOrderStatus(orderId: string, status: string) {
  try {
    const orderRef = doc(db, 'orders', orderId);
    await updateDoc(orderRef, { status });
    return { success: true };
  } catch (error) {
    console.error('Error updating order:', error);
    return { success: false, error: 'فشل في تحديث الحجز' };
  }
}

export { auth, db, app };
export type { User };