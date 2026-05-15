import { useEffect, useState } from "react";

function Crypto() {

  const [coins, setCoins] = useState([]);

  useEffect(() => {

    fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd"
    )
      .then(res => res.json())
      .then(data => setCoins(data));

  }, []);

  return (
    <div>

      <h2>Crypto Tracker</h2>

      {coins.map(coin => (
        <div key={coin.id}>
          <h3>{coin.name}</h3>
          <p>${coin.current_price}</p>
        </div>
      ))}

    </div>
  );
}

export default Crypto;