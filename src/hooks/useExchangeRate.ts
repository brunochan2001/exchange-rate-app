import { db } from "../lib/firebase";
import { useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import type { ExchangeRateData } from "../types/exchangeRate";
import { useAppDispatch } from "../redux/hooks";
import {
  setExchangeRateData,
  setExchangeRateLoading,
} from "../redux/slices/exchangeRateSlice";

const COLLECTION = import.meta.env.VITE_FIREBASE_COLLECTION;
const DOC_ID = import.meta.env.VITE_FIREBASE_DOC_ID;

export function useExchangeRate() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const docRef = doc(db, COLLECTION, DOC_ID);

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (snapshot.exists()) {
          dispatch(setExchangeRateData(snapshot.data() as ExchangeRateData));
        } else {
          dispatch(setExchangeRateLoading(false));
        }
      },
      (err) => {
        console.error("Error al obtener el tipo de cambio:", err);
        dispatch(setExchangeRateLoading(false));
      },
    );

    return () => unsubscribe();
  }, [dispatch]);
}
