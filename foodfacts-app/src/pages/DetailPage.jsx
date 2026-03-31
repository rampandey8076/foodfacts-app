import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { Button, Typography, Paper } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "../store/savedSlice";

function DetailPage() {
  const { barcode } = useParams();
  const [product, setProduct] = useState(null);

  const dispatch = useDispatch();
  const saved = useSelector(
    (state) => state.saved.items
  );

  useEffect(() => {
    axios
      .get(
        `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
      )
      .then((res) =>
        setProduct(res.data.product)
      );
  }, [barcode]);

  if (!product) return <p>Loading...</p>;

  const isSaved = saved.find(
    (p) => p.code === barcode
  );

  return (
    <Paper sx={{ p: 4, m: 4 }}>
      <Typography variant="h4">
        {product.product_name}
      </Typography>

      <Typography>
        Brand: {product.brands}
      </Typography>

      <Typography>
        Calories:{" "}
        {product.nutriments?.energy_kcal_100g}
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 2 }}
        onClick={() =>
          isSaved
            ? dispatch(removeItem(barcode))
            : dispatch(addItem(product))
        }
      >
        {isSaved ? "Remove" : "Save"}
      </Button>
    </Paper>
  );
}

export default DetailPage;