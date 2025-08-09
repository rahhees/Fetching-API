
import React, { useEffect, useState } from 'react';

function Task() {
  const [datas, setData] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://dummyjson.com/quotes')
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch...");
        }
        return res.json();
      })
      .then((data) => {
        setData(data.quotes.slice(0, 10));
      })
      .catch((err) => {
        setError(err.message);
      });
  }, []);

  return (
    <div>
      {error && <h2>{error}</h2>}
      {datas.map((quote) => (
        <h1 key={quote.id}>{quote.quote}</h1>
      ))}
    </div>
  );
}

export default Task;
