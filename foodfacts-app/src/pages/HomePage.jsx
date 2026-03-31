import SearchBar from "../components/SearchBar";
import FoodList from "../components/FoodList";
import ErrorMessage from "../components/ErrorMessage";
import useFoodSearch from "../hooks/useFoodSearch";

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch();

  return (
    <div>
      <h1>Food Facts</h1>

      <SearchBar onSearch={searchFood} />

      {loading && <p>Loading...</p>}

      {error && <ErrorMessage message={error} />}

      {!loading && results.length === 0 && <p>Search for food</p>}

      <FoodList products={results} />
    </div>
  );
}

export default HomePage;