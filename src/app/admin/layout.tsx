"use client"
import styles from './layout.module.css';
import Link from 'next/link';
import { useRouteGuard } from '@/app/admin/_hooks/useRouteGuard'

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  useRouteGuard()
  return (
    <>
      <nav className={styles.adminsnav}>
        <ul>
          <li><Link href="/admin/posts">記事一覧</Link></li>
          <li><Link href="/admin/categories">カテゴリ一覧</Link></li>
        </ul>
      </nav>
      {children}
    </>
  );
}
