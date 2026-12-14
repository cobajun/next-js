"use client";
import { CategoryForm } from '@/app/admin/categories/_components/CategoryForm';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { AdminCategoryShowResponse, AdminUpdateCategoryRequest } from '@/app/api/admin/categories/[id]/route';
import { useSupabaseSession } from '@/app/_hooks/useSupabaseSession';

type Errors = {
  [key: string]: string;
};

export default function ModifyCategory() {
  const { id } = useParams();
  const router = useRouter();
  const [name, setName] = useState<string>('');
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const { token } = useSupabaseSession();

  useEffect(() => {
    if (!token) return;
    const getCategory = async () => {
      try {
        const res = await fetch(`/api/admin/categories/${id}`, {
          headers: {
            Authorization: token,
          },
        });
        if (!res.ok) {
          throw new Error('カテゴリの取得に失敗しました。');
        }
        const { category }: AdminCategoryShowResponse = await res.json();
        setName(category.name);
      } catch {
        alert('カテゴリの取得に失敗しました。時間をおいて再度お試しください。');
      }
    };
    getCategory();
  }, [id, token]);

  const validate = () => {
    const validateErrs: Errors = {};

    if (!name) {
      validateErrs.name = "カテゴリ名を入力してください。";
    }
    setErrors(validateErrs);
    return Object.keys(validateErrs).length === 0;
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!token) return;
    const isValid = validate();

    if (!isValid) return;

    setIsSubmit(true);
    try {
      const body: AdminUpdateCategoryRequest = { name };
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        throw new Error('更新に失敗しました。時間をおいて再度お試しください。');
      }
      alert('カテゴリを更新しました！');
      setErrors({});
    } catch {
      alert('更新に失敗しました。時間をおいて再度お試しください。');
    } finally {
      setIsSubmit(false);
    }
  };

  const handleDelete = async () => {
    if (!token) return;
    if (!confirm('本当に削除しますか？')) return;

    setIsSubmit(true);
    try {
      const res = await fetch(`/api/admin/categories/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: token,
        },
      });
      if (!res.ok) {
        throw new Error('削除に失敗しました。時間をおいて再度お試しください。');
      }
      alert('カテゴリを削除しました！');
      router.push('/admin/categories');
    } catch {
      alert('削除に失敗しました。時間をおいて再度お試しください。');
    } finally {
      setIsSubmit(false);
    }
  };

  return (
    <>
      <h1 className="pagetitle">カテゴリ編集/削除</h1>
      <CategoryForm
        name={name}
        setName={setName}
        isSubmit={isSubmit}
        errors={errors}
        handleSubmit={handleSubmit}
        handleDelete={handleDelete}
        submitLabel="更 新"
      />
    </>
  );
}
