import { db } from "../lib/firebase";
import { useEffect, useState } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import type { ExchangeRateData } from "../types/exchangeRate";

const COLLECTION = import.meta.env.VITE_FIREBASE_COLLECTION;
const DOC_ID = import.meta.env.VITE_FIREBASE_DOC_ID;

export function useExchangeRate() {
  const [data, setData] = useState<ExchangeRateData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const docRef = doc(db, COLLECTION, DOC_ID);

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setData(snapshot.data() as ExchangeRateData);
        }
        setLoading(false);
      },
      (err) => {
        console.error("Error al obtener el tipo de cambio:", err);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  return { data, loading };
}
