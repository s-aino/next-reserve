"use client";

import { useEffect, useState } from "react";

type Reservation = {
  id: number;
  reservation_date: string;
  reservation_time: string;
  status: string;
  menu: {
    id: number;
    name: string;
    price: number;
    duration: number;
  };
};

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);

  useEffect(() => {
    const fetchReservations = async () => {
      const res = await fetch("http://localhost/api/reservations", {
        credentials: "include",
      });
      const data = await res.json();
      setReservations(data);
    };

    fetchReservations();
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const isPastReservation = (reservationDate: string) => {
    return reservationDate < today;
  };

  const getStatusLabel = (status: string) => {
    if (status === "reserved") return "予約完了";
    if (status === "canceled") return "キャンセル済み";
    return status;
  };

  const cancelReservation = async (id: number) => {
    const result = window.confirm("本当にキャンセルしますか？");

    if (!result) {
      return;
    }

    await fetch(`http://localhost/api/reservations/${id}`, {
      method: "PATCH",
    });

    window.location.reload();
  };

  return (
    <main
      style={{
        padding: "40px",
        maxWidth: "900px",
        margin: "0 auto",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ marginBottom: "24px" }}>予約一覧</h1>
      <div style={{ display: "grid", gap: "16px" }}>
        {reservations.map((reservation) => {
          const isPast = isPastReservation(reservation.reservation_date);
          const isCanceled = reservation.status === "canceled";
          const isInactive = isPast || isCanceled;

          return (
            <div
              key={reservation.id}
              style={{
                padding: "24px",
                borderRadius: "16px",
                backgroundColor: isInactive ? "#eeeeee" : "#fff",
                border: "1px solid #ddd",
                color: isInactive ? "#777" : "#222",
              }}
            >
              <h2>{reservation.menu.name}</h2>
              <p>日付：{reservation.reservation_date}</p>
              <p>時間：{reservation.reservation_time}</p>
              <p>料金：{reservation.menu.price.toLocaleString()}円</p>
              <p>施術時間：{reservation.menu.duration}分</p>
              <p>状態：{getStatusLabel(reservation.status)}</p>

              {!isPast && reservation.status === "reserved" && (
                <button
                  onClick={() => cancelReservation(reservation.id)}
                  style={{
                    fontSize: "12px",
                    padding: "10px 16px",
                    borderRadius: "6px",
                    border: "none",
                    backgroundColor: "#8b7170",
                    color: "#fff",
                    cursor: "pointer",
                    fontWeight: "normal",
                  }}
                >
                  キャンセルする
                </button>
              )}
            </div>
          );
        })}
      </div>
    </main>
  );
}
