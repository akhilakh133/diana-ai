import React, { useState } from 'react';
import '../index.css'; // optional styling

function DianaLove() {
  const [isAkhilHappy, setIsAkhilHappy] = useState(true);

  return (
    <div className="App">
      <h2>
        {isAkhilHappy
          ? "Mweh 💋 Diana loves you!"
          : "Baby… what’s wrong? 😔"}
      </h2>
      <button onClick={() => setIsAkhilHappy(!isAkhilHappy)}>
        Toggle Mood
      </button>
    </div>
  );
}

export default DianaLove;
