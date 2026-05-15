
import { useEffect, useState } from "react";

function App() {

  const [coins, setCoins] = useState([]);

  useEffect(() => {

    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
    )
      .then((res) => res.json())
      .then((data) => {
        setCoins(data);
      });

  }, []);

  return (
    <div
      style={{
        backgroundColor: "#111827",
        minHeight: "100vh",
        padding: "20px",
        color: "white"
      }}
    >

      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px"
        }}
      >
        Crypto Tracker
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px"
        }}
      >

        {coins.map((coin) => (
          <div
            key={coin.id}
            style={{
              backgroundColor: "#1f2937",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 0 10px rgba(0,0,0,0.5)"
            }}
          >

            <img src={coin.image} width="60" />

            <h2>{coin.name}</h2>

            <p
              style={{
                color: "#22c55e",
                fontWeight: "bold"
              }}
            >
              ${coin.current_price}
            </p>

            <p>
              Rank: {coin.market_cap_rank}
            </p>

          </div>
        ))}

      </div>

    </div>
  );

}

export default App;