"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

export default function Home() {
  const { data: session } = useSession();

  return (
    <main
      style={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          maxWidth: "600px",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            marginBottom: "24px",
          }}
        >
          美容院予約
        </h1>

        <p
          style={{
            fontSize: "20px",
            marginBottom: "40px",
            color: "#555",
          }}
        >
          あなたに似合うスタイルを。
        </p>

        {session?.user ? (
          <>
            <p style={{ marginBottom: "24px" }}>
              ようこそ {session.user.name} さん
            </p>

            <Link
              href="/dashboard"
              style={{
                padding: "14px 24px",
                borderRadius: "10px",
                backgroundColor: "#b08968",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              マイページ
            </Link>
          </>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
            }}
          >
            <Link
              href="/menus"
              style={{
                padding: "14px 24px",
                borderRadius: "10px",
                backgroundColor: "#b08968",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              メニューを見る
            </Link>

            <Link
              href="/login"
              style={{
                padding: "14px 24px",
                borderRadius: "10px",
                border: "1px solid #222",
                color: "#222",
                textDecoration: "none",
                backgroundColor: "#fff",
              }}
            >
              ログイン
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
