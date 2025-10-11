import {addDoc, collection, db, serverTimestamp} from './firebase'

type WaitlistEntry = {
  name: string;
  phone: string;
};

export const addWaitlistEntry = async (entry: WaitlistEntry) => {
  const docRef = await addDoc(collection(db, 'waitlist'), {
    ...entry,
    timestamp: serverTimestamp()
  });

  return docRef.id;
}