"use client";
import { useEffect, useState } from "react";
import {
  getIdTokenResult,
  onIdTokenChanged,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  type User,
} from "firebase/auth";
import { auth, firebaseConfigured } from "@/lib/firebase";
export function useAdminAuth() {
  const [user, setUser] = useState<User | null>(null),
    [allowed, setAllowed] = useState(false),
    [loading, setLoading] = useState(firebaseConfigured),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  useEffect(() => {
    if (!auth) return;
    let generation = 0;
    const stop = onIdTokenChanged(auth, async (current) => {
      const id = ++generation;
      setUser(current);
      setAllowed(false);
      setLoading(true);
      setError("");
      try {
        if (current) {
          const token = await getIdTokenResult(current);
          if (id === generation) {
            setAllowed(token.claims.admin === true);
            if (token.claims.admin !== true)
              setError("This account does not have administrator access.");
          }
        }
      } catch {
        if (id === generation)
          setError("Unable to verify access. Please sign in again.");
      } finally {
        if (id === generation) setLoading(false);
      }
    });
    return () => {
      generation++;
      stop();
    };
  }, []);
  async function login(email: string, password: string) {
    if (!auth) return;
    setBusy(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch {
      setError("Unable to sign in. Check your details and try again.");
    } finally {
      setBusy(false);
    }
  }
  async function logout() {
    if (auth) await signOut(auth);
  }
  async function reset(email: string) {
    if (!auth || !email.trim()) {
      setError("Enter your email address first.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setNotice(
        "If this address has an account, a reset email will arrive shortly.",
      );
    } catch {
      setError("Unable to request a reset. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return { user, allowed, loading, busy, error, notice, login, logout, reset };
}
