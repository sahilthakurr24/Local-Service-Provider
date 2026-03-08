import { useEffect, useState } from "react";
import { AuthContext } from "@/hooks/auth.store";
import { supabase } from "@/helper/supabase";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);

  useEffect(() => {
    async function init() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setSession(session);
    }

    init();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      },
    );

    return () => listener.subscription.unsubscribe();
  }, []);
  return (
    <AuthContext.Provider value={{ session , setSession}}>{children}</AuthContext.Provider>
  );
}
