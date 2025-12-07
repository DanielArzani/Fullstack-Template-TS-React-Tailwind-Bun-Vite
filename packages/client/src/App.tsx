import { useEffect, useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setMessage(data.message);
      });
  }, []);

  return (
    <div className="p-4">
      <p>
        The following message was originally for the server but through a proxy
        was sent here:{' '}
      </p>
      <p className="mb-1 text-3xl font-bold underline">{message}</p>
      <Button>Click Me!</Button>
    </div>
  );
}

export default App;
