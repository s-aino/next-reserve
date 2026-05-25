import Link from "next/link";

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "24px",
  textDecoration: "none",
  color: "black",
};

export default function DashboardPage() {
  return (
    <main
      style={{
        padding: "40px",
        maxWidth: "900px",
        margin: "0 auto",
        minHeight: "100vh",
      }}
    >
      <h1>マイページ</h1>
      <div
        style={{
          display: "grid",
          gap: "16px",
          marginTop: "24px",
        }}
      >
        <Link href="/menus" style={cardStyle}>
          <h2>メニュー一覧</h2>
          <p>美容メニューを確認できます。</p>
        </Link>

        <Link href="/reservations" style={cardStyle}>
          <h2>予約一覧</h2>
          <p>自分の予約状況を確認できます。</p>
        </Link>

        <Link href="/reservations/create" style={cardStyle}>
          <h2>新規予約</h2>
          <p>新しく予約を作成します。</p>
        </Link>
      </div>
    </main>
  );
}
