"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("password");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("ログインボタンが押されました");

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    console.log(result);
    if (result?.ok) {
      router.push("/dashboard");
    }
  };
  return (
    <main
      style={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          width: "360px",
          padding: "32px",
          border: "1px solid #ddd",
          borderRadius: "16px",
          backgroundColor: "#fff",
        }}
      >
        <h1 style={{ marginBottom: "24px", textAlign: "center" }}>ログイン</h1>

        <div style={{ marginBottom: "16px" }}>
          <label>メールアドレス</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label>パスワード</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#b08968",
            color: "#fff",
            fontWeight: "bold",
          }}
        >
          ログイン
        </button>
      </form>
    </main>
  );
}
