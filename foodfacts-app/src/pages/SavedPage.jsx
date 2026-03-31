import { useSelector, useDispatch } from "react-redux";
import { removeItem } from "../store/savedSlice";
import { Container, Grid, Button } from "@mui/material";
import FoodCard from "../components/FoodCard";

function SavedPage() {
  const saved = useSelector(
    (state) => state.saved.items
  );

  const dispatch = useDispatch();

  return (
    <Container sx={{ mt: 4 }}>
      <Grid container spacing={2}>
        {saved.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.code}>
            <FoodCard product={item} />
            <Button
              onClick={() =>
                dispatch(removeItem(item.code))
              }
            >
              Remove
            </Button>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default SavedPage;