"use client"
import styles from '@/app/_styles/form.module.css'
import pageStyles from '@/app/_styles/auth.module.css'

import { supabase } from '@/app/_libs/supabase'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Page() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    setIsLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      alert('ログインに失敗しました')
    } else {
      router.replace('/admin/posts') //「戻る」を押してもログインページに戻らない
    }
    setIsLoading(false)
  }

  return (
    <>
    <h1 className="pagetitle">ログイン</h1>
    <div className={pageStyles.login}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={`${styles.item} ${pageStyles.item}`}>
          <label htmlFor="email" className={styles.label}>
            メールアドレス
          </label>
          <div>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="name@company.com"
              required
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              disabled={isLoading}
            />
          </div>
        </div>
        <div className={`${styles.item} ${pageStyles.item}`}>
          <label htmlFor="password" className={styles.label}>
            パスワード
          </label>
          <div>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="••••••••"
              required
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              disabled={isLoading}
            />
          </div>
        </div>

        <div className={styles.btn}>
          <button type="submit" disabled={isLoading}>
            ログイン
          </button>
        </div>
      </form>
    </div>
  </>
  )
}
