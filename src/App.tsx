import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [snacks, setSnacks] = useState(() => {
    const saved = localStorage.getItem('snacks');
    return saved
      ? JSON.parse(saved)
      : [{ id: 1, name: '飴', count: 22, history: [] }];
  });

  const [name, setName] = useState('');
  const [count, setCount] = useState(0);

  useEffect(() => {
    localStorage.setItem('snacks', JSON.stringify(snacks));
  }, [snacks]);

  const addSnack = () => {
    if (!name.trim()) return;
    setSnacks([
      ...snacks,
      {
        id: snacks.length + 1,
        name,
        count,
        history: [],
      },
    ]);
    setName('');
    setCount(0);
  };

  const increment = (id) => {
    setSnacks(
      snacks.map((s) => (s.id === id ? { ...s, count: s.count + 1 } : s))
    );
  };

  const decrement = (id) => {
    setSnacks(
      snacks.map((s) => {
        if (s.id !== id) return s;
        if (s.count <= 0) return s;

        const newHistory = [
          ...s.history,
          { date: new Date().toLocaleString('ja-JP') },
        ];
        return { ...s, count: s.count - 1, history: newHistory };
      })
    );
  };

  return (
    <div>
      <h1>🍬 お菓子カウンター</h1>
      <div className="form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="お菓子の名前"
        />
        <input
          type="number"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          placeholder="個数"
        />
        <button onClick={addSnack} disabled={!name.trim()}>
          追加
        </button>
      </div>
      <div className="snack-list">
        {snacks.map((snack) => (
          <div key={snack.id} className="snack-card">
            <div className="snack-header">
              <span className="snack-name">{snack.name}</span>
              <span className="snack-count">{snack.count}個</span>
            </div>
            <div className="snack-buttons">
              <button onClick={() => increment(snack.id)}>+</button>
              <button onClick={() => decrement(snack.id)}>−</button>
            </div>
            {snack.history.length > 0 && (
              <div className="history">
                <h3>履歴</h3>
                {snack.history.map((h, i) => (
                  <p key={i}>🍽 {h.date} に1個食べられた</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
