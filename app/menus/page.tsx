import Link from "next/link";

type Menu = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  duration: number;
};

export default async function MenusPage() {
  const res = await fetch("http://localhost/api/menus", {
    cache: "no-store",
  });

  const menus: Menu[] = await res.json();

  return (
    <main
      style={{
        padding: "40px",
        maxWidth: "900px",
        margin: "0 auto",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: "24px" }}>メニュー一覧</h1>
      <div style={{ display: "grid", gap: "16px" }}>
        {menus.map((menu) => (
          <div
            key={menu.id}
            style={{
              padding: "24px",
              borderRadius: "16px",
              backgroundColor: "#fff",
              border: "1px solid #ddd",
            }}
          >
            <h2>{menu.name}</h2>
            <p>{menu.description}</p>
            <p>{menu.price.toLocaleString()}円</p>
            <p>{menu.duration}分</p>

            <Link href={`/reservations/create?menuId=${menu.id}`}>
              このメニューで予約する
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
