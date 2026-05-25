"use client";

import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
import { useSearchParams, useRouter } from "next/navigation";

type Menu = {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: number;
};

export default function ReservationCreatePage() {
  const router = useRouter();

  const searchParams = useSearchParams();
  const selectedMenuId = searchParams.get("menuId");
  const [menus, setMenus] = useState<Menu[]>([]);
  //   const [menuId, setMenuId] = useState("");
  const [menuId, setMenuId] = useState(selectedMenuId ?? "");
  const [reservationDate, setReservationDate] = useState("");
  const [reservationTime, setReservationTime] = useState("");
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const fetchMenus = async () => {
      const res = await fetch("http://localhost/api/menus");
      const data = await res.json();
      setMenus(data);
    };

    fetchMenus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await fetch("http://localhost/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        menu_id: menuId,
        reservation_date: reservationDate,
        reservation_time: reservationTime,
      }),
    });

    router.push("/reservations");
  };

  return (
    <main
      style={{
        padding: "40px",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "24px",
        }}
      >
        新規予約
      </h1>
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "480px",
          margin: "0 auto",
          backgroundColor: "#fff",
          padding: "32px",
          borderRadius: "16px",
          border: "1px solid #ddd",
        }}
      >
        {" "}
        <div style={{ marginBottom: "16px" }}>
          <label
            style={{
              fontWeight: "bold",
              marginBottom: "8px",
              display: "block",
            }}
          >
            メニュー
          </label>{" "}
          <br />
          <select
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
            value={menuId}
            onChange={(e) => setMenuId(e.target.value)}
            required
          >
            <option value="">メニューを選択してください</option>
            {menus.map((menu) => (
              <option key={menu.id} value={menu.id}>
                {menu.name}（{menu.price}円 / {menu.duration}分）
              </option>
            ))}
          </select>
        </div>
        <div style={{ marginBottom: "16px" }}>
          <label
            style={{
              fontWeight: "bold",
              marginBottom: "8px",
              display: "block",
            }}
          >
            日付
          </label>
          <br />
          <input
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
            type="date"
            value={reservationDate}
            min={today}
            onChange={(e) => setReservationDate(e.target.value)}
            required
          />{" "}
        </div>
        <div style={{ marginBottom: "16px" }}>
          <label
            style={{
              fontWeight: "bold",
              marginBottom: "8px",
              display: "block",
            }}
          >
            時間
          </label>
          <br />
          <select
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "14px",
            }}
            value={reservationTime}
            onChange={(e) => setReservationTime(e.target.value)}
            required
          >
            <option value="">時間を選択してください</option>

            <option value="10:00">10:00</option>
            <option value="10:30">10:30</option>

            <option value="11:00">11:00</option>
            <option value="11:30">11:30</option>

            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>

            <option value="13:00">13:00</option>
            <option value="13:30">13:30</option>

            <option value="14:00">14:00</option>
            <option value="14:30">14:30</option>

            <option value="15:00">15:00</option>
            <option value="15:30">15:30</option>

            <option value="16:00">16:00</option>
            <option value="16:30">16:30</option>

            <option value="17:00">17:00</option>
            <option value="17:30">17:30</option>

            <option value="18:00">18:00</option>
            <option value="18:30">18:30</option>

            <option value="19:00">19:00</option>
          </select>{" "}
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            backgroundColor: "#b08968",
            color: "#fff",
            fontSize: "16px",
            cursor: "pointer",
            marginTop: "16px",
          }}
        >
          予約する
        </button>{" "}
      </form>
    </main>
  );
}
