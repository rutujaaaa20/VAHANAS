import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { firestore } from "@/firebase/firebaseConfig";

// Add Bus
export const addBus = async (
  busNumber: string,
  routeName: string,
  capacity: number
) => {
  await addDoc(collection(firestore, "buses"), {
    busNumber,
    routeName,
    capacity,
    status: "Active",
  });
};

// Get All Buses
export const getBuses = async () => {
  const snapshot = await getDocs(collection(firestore, "buses"));

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// Update Bus
export const updateBus = async (
  id: string,
  data: any
) => {
  await updateDoc(doc(firestore, "buses", id), data);
};

// Delete Bus
export const deleteBus = async (id: string) => {
  await deleteDoc(doc(firestore, "buses", id));
};