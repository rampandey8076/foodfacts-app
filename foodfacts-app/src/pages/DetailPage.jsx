import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      const res = await axios.get(
        `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
      );

      setProduct(res.data.product);
      setLoading(false);
    }

    fetchProduct();
  }, [barcode]);

  if (loading) return <p>Loading...</p>;

  const isSaved = saved.some((p) => p.code === barcode);

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>

      <h2>{product.product_name}</h2>
      <p>{product.brands}</p>

      <p>Calories: {product.nutriments?.energy_kcal_100g}</p>
      <p>Protein: {product.nutriments?.proteins_100g}</p>
      <p>Carbs: {product.nutriments?.carbohydrates_100g}</p>
      <p>Fat: {product.nutriments?.fat_100g}</p>

      <button
        onClick={() =>
          isSaved
            ? dispatch({ type: "REMOVE", code: barcode })
            : dispatch({ type: "ADD", product })
        }
      >
        {isSaved ? "Remove" : "Save"}
      </button>
    </div>
  );
}

export default DetailPage;