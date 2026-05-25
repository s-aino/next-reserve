"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function Header() {
  const { data: session } = useSession();

  const handleLogout = async () => {
    await fetch("http://localhost/logout", {
      method: "POST",
      credentials: "include",
    });

    await signOut({ callbackUrl: "/login" });
  };

  return (
    <header
      style={{
        borderBottom: "1px solid #ddd",
        backgroundColor: "#fafafa",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "24px",
            fontWeight: "bold",
          }}
        >
          <Link
            href="/"
            style={{
              textDecoration: "none",
              color: "#222",
            }}
          >
            美容院予約
          </Link>
        </h1>

        {session?.user ? (
          <nav
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
              fontSize: "14px",
            }}
          >
            <Link
              href="/menus"
              style={{
                textDecoration: "none",
                color: "#444",
              }}
            >
              メニュー
            </Link>

            <Link
              href="/reservations"
              style={{
                textDecoration: "none",
                color: "#444",
              }}
            >
              予約一覧
            </Link>

            <span
              style={{
                color: "#666",
              }}
            >
              ようこそ {session.user.name} さん
            </span>

            <button
              onClick={handleLogout}
              style={{
                padding: "8px 14px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#b08968",
                color: "#fff",
                cursor: "pointer",
                fontSize: "13px",
              }}
            >
              ログアウト
            </button>
          </nav>
        ) : (
          <Link
            href="/login"
            style={{
              textDecoration: "none",
              color: "#444",
            }}
          >
            ログイン
          </Link>
        )}
      </div>
    </header>
  );
}
