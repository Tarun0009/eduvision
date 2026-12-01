"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { defaultContent, validateContent, withContentDefaults, type SiteContent } from "@/lib/site-content";

const ContentContext = createContext(defaultContent);
const ContentLoadingContext = createContext(false);
export const useSiteContent = () => useContext(ContentContext);
export const useContentLoading = () => useContext(ContentLoadingContext);

export default function ContentProvider({ children, preview }: { children: ReactNode; preview?: SiteContent }) {
  const [content, setContent] = useState(defaultContent);
  const [loading, setLoading] = useState(Boolean(db));
  useEffect(() => {
    if (!db || preview) return;
    return onSnapshot(doc(db, "siteContent", "published"), (snapshot) => {
      const data = snapshot.data()?.content;
      if (data && validateContent(data).length === 0) setContent(withContentDefaults(data as SiteContent));
      setLoading(false);
    }, (error) => { console.error("Unable to load published website content.", error.code); setLoading(false); });
  }, [preview]);
  return <ContentLoadingContext.Provider value={preview ? false : loading}><ContentContext.Provider value={preview ?? content}>{children}</ContentContext.Provider></ContentLoadingContext.Provider>;
}
