import Link from "next/link";

export default function Home() {
  return (
    <main style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Tlive 🚀</h1>
      <p>Стриминг в Telegram с донатами через Wallet и архивацией эфиров</p>
      <div style={{ margin: "40px auto" }}>
        <Link href="/donate">
          <button style={{ padding: "10px 20px", fontSize: "16px", marginRight: "10px" }}>
            Донаты 💸
          </button>
        </Link>
        <Link href="/archive">
          <button style={{ padding: "10px 20px", fontSize: "16px" }}>
            Архив эфиров 📼
          </button>
        </Link>
      </div>
      <p style={{ marginTop: "40px", color: "#888" }}>
        Для стрима используйте Telegram-бота!
      </p>
    </main>
  );
}