"use client"
import styles from '@/app/_styles/form.module.css'
import pageStyles from '@/app/_styles/auth.module.css'

import { supabase } from '@/app/_libs/supabase'
import { useState } from 'react'

export default function Page() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    setIsSubmitting(true)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `http://localhost:3000/sign_up`,
      },
    })
    if (error) {
      alert('登録に失敗しました')
    } else {
      setEmail('')
      setPassword('')
      alert('確認メールを送信しました。')
    }
    setIsSubmitting(false)
  }

  return (
    <>
    <h1 className="pagetitle">アカウント登録</h1>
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
              disabled={isSubmitting}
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
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className={styles.btn}>
          <button type="submit" disabled={isSubmitting}>
            登録
          </button>
        </div>
      </form>
    </div>
  </>
  )
}

