import { useState } from "react";

function Github() {

  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  function searchUser() {

    fetch(`https://api.github.com/users/${username}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }

  return (
    <div>

      <h2>GitHub Finder</h2>

      <input
        type="text"
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={searchUser}>
        Search
      </button>

      {user && (
        <div>
          <h3>{user.name}</h3>
          <img src={user.avatar_url} width="100" />
        </div>
      )}

    </div>
  );
}

export default Github;