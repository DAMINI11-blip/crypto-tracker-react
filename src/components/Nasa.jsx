import { useEffect, useState } from "react";

function Nasa() {

  const [space, setSpace] = useState(null);

  useEffect(() => {

    fetch(
      "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
    )
      .then(res => res.json())
      .then(data => setSpace(data));

  }, []);

  return (
    <div>

      <h2>NASA Dashboard</h2>

      {space && (
        <div>
          <h3>{space.title}</h3>

          <img
            src={space.url}
            width="400"
          />

          <p>{space.explanation}</p>
        </div>
      )}

    </div>
  );
}

export default Nasa;