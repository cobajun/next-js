import { supabase } from '@/app/_libs/supabase';
import { Session } from '@supabase/supabase-js';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export const useSupabaseSession = () => {
  // undefined: ログイン状態ロード中, null: ログインしていない, Session: ログインしている
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [token, setToken] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const fetcher = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      //const result = await supabase.auth.getSession();
      //const session = result.data.session;
      setSession(session);
      setToken(session?.access_token || null);
    };

    fetcher();
  }, [pathname]); //最初に1回 ＋ URLのパスが変わるたび

  return { session, isLoading: session === undefined, token }; // isLoading ここで新しく作る
};
