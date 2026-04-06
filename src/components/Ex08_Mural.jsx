import React, { useState } from 'react';

export default function Mural() {
  const [tweets, setTweets] = useState(["Estudando muito!"]);
  const [novoTweet, setNovoTweet] = useState("React é show");

  const enviarTweet = () => {
    setTweets(prev => [...prev, novoTweet]);
  };

  return (
    <div>
      <input value={novoTweet} onChange={e => setNovoTweet(e.target.value)} />
      <button onClick={enviarTweet}>Postar</button>
      <ul>
        {tweets.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}