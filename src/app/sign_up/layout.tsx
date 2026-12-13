import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "アカウント登録 | Blog",
  description: "アカウント登録ページです。",
};

export default function ContactLayout({ children }: LayoutProps<"/sign_up">) {
  return (
    <>
    {children}
    </>
  );
}
