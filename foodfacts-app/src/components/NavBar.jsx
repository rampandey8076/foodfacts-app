import { AppBar, Toolbar, Button, Badge } from "@mui/material";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function NavBar() {
  const savedItems = useSelector(
    (state) => state.saved.items
  );

  return (
    <AppBar position="static">
      <Toolbar
        sx={{ display: "flex", justifyContent: "space-between" }}
      >
        <Button color="inherit" component={NavLink} to="/">
          Home
        </Button>

        <Button
          color="inherit"
          component={NavLink}
          to="/saved"
        >
          <Badge
            badgeContent={savedItems.length}
            color="secondary"
          >
            Saved
          </Badge>
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default NavBar;