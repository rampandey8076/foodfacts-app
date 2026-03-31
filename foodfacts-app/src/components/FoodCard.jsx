import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActionArea,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

function FoodCard({ product }) {
  const navigate = useNavigate();

  return (
    <Card>
      <CardActionArea
        onClick={() =>
          navigate(`/product/${product.code}`)
        }
      >
        <CardMedia
          component="img"
          height="150"
          image={
            product.image_small_url ||
            "https://via.placeholder.com/150"
          }
        />

        <CardContent>
          <Typography variant="h6">
            {product.product_name}
          </Typography>

          <Typography variant="body2">
            {product.brands}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default FoodCard;