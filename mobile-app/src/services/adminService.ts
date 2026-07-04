import {
  collection,
  query,
  where,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { firestore } from "@/firebase/firebaseConfig";

// Get all pending drivers
export const getPendingDrivers = async () => {
  const q = query(
    collection(firestore, "users"),
    where("role", "==", "driver"),
    where("approved", "==", false)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// Approve a driver
export const approveDriver = async (uid: string) => {
  const driverRef = doc(firestore, "users", uid);

  await updateDoc(driverRef, {
    approved: true,
  });
};

// Reject a driver
export const rejectDriver = async (uid: string) => {
  await deleteDoc(doc(firestore, "users", uid));
};