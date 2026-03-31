import { Container, Grid, CircularProgress } from "@mui/material";
import SearchBar from "../components/SearchBar";
import FoodCard from "../components/FoodCard";
import useFoodSearch from "../hooks/useFoodSearch";

function HomePage() {
  const { results, loading, searchFood } = useFoodSearch();

  return (
    <Container sx={{ mt: 4 }}>
      <SearchBar onSearch={searchFood} />

      {loading && <CircularProgress />}

      <Grid container spacing={2}>
        {results.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.code}>
            <FoodCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default HomePage;