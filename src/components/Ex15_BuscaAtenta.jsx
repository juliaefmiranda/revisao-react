import React, { useState, useEffect } from 'react';

export default function BuscaAtenta() {
  const [termo, setTermo] = useState('Martelo');

  useEffect(() => {
    fetch(`https://loja.com/produtos?q=${encodeURIComponent(termo)}`)
      .then(res => res.json())
      .then(() => {})
      .catch(() => {});
  }, [termo]);

  return <input value={termo} onChange={e => setTermo(e.target.value)} />;
}