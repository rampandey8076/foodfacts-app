import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (query.trim() === "") {
      setError("Search cannot be empty");
      return;
    }

    if (query.length < 2) {
      setError("Minimum 2 characters required");
      return;
    }

    setError("");
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search food..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <button type="submit">Search</button>

      {error && <p className="validation-error">{error}</p>}
    </form>
  );
}

export default SearchBar;