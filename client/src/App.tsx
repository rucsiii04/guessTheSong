import { useEffect, useState } from "react";
import "./App.css";
type User = {
  id: string;
  displayName: string;
};
function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean | null>(true);

  useEffect(() => {
    fetch("/api/me")
      .then((response) => {
        if (response.status === 401) {
          return null;
        }
        return response.json();
      })
      .then((data: User | null) => {
        setUser(data);
        setLoading(false);
      });
  }, []);
  if (loading) {
    return <p>Loading...</p>;
  }
  if (!user) {
    return <a href="/api/login">Login with Spotify</a>;
  }

  return (
    <div>
      <p>Hi, {user.displayName}</p>
      <a href="/api/logout">Log out</a>
    </div>
  );
}

export default App;
