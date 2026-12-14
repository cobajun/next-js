"use client"
import styles from './Header.module.css';
import Link from "next/link";
import { useSupabaseSession } from '@/app/_hooks/useSupabaseSession'
import { supabase } from '@/app/_libs/supabase'
import { useRouter } from 'next/navigation'

export const Header = () => {
  const router = useRouter();
  const handleLogout = async () => {
    await supabase.auth.signOut()
    await router.replace('/sign_in') 
  }
  const { session, isLoading } = useSupabaseSession()
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.siteId}>
          <Link href="/">Blog</Link>
        </div>
        {!isLoading && (
        <div className={styles.contact}>
          {session ? (
            <>
              <Link href="/admin">管理画面</Link>
              <button onClick={handleLogout}>ログアウト</button>
            </>
          ) : (
            <>
              <Link href="/contact">お問い合わせ</Link>
              <Link href="/sign_in">ログイン</Link>
            </>
          )}
        </div>
        )}
      </div>
    </header>
  );
}