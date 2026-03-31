import { TextField, Button, Box } from "@mui/material";
import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (!query.trim()) {
      setError("Enter food name");
      return;
    }

    setError("");
    onSearch(query);
  };

  return (
    <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
      <TextField
        fullWidth
        label="Search Food"
        value={query}
        error={!!error}
        helperText={error}
        onChange={(e) =>
          setQuery(e.target.value)
        }
      />

      <Button
        variant="contained"
        onClick={handleSearch}
      >
        Search
      </Button>
    </Box>
  );
}

export default SearchBar;