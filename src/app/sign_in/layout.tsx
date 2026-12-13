import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ログイン | Blog",
  description: "ログインページです。",
};

export default function ContactLayout({ children }: LayoutProps<"/sign_in">) {
  return (
    <>
    {children}
    </>
  );
}
