import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
    title: "おかずHUB - 夫婦のための夕食運用アプリ",
    description: "夫婦の夕食をもっと楽しく、もっとスムーズに。",
    viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body>
                <main>{children}</main>
                <Navbar />
            </body>
        </html>
    );
}
