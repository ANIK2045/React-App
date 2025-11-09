import { useState } from "react";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";

function App() {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (username) => {
    try {
      setError("");
      setUserData(null);
      setLoading(true);
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-400">GitHub Profile Finder</h1>
      <SearchBar onSearch={handleSearch} />
      
      {loading && <p className="text-gray-400 mt-4">Loading...</p>}
      {error && <p className="text-red-400 mt-4">{error}</p>}
      {userData && <UserCard user={userData} />}
    </div>
  );
}

export default App;
