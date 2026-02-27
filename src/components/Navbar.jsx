import React, { useContext } from "react";
import { AuthContext } from "../AuthContext";

function Navbar() {
  const { state } = useContext(AuthContext);

  return (
    <nav style={{ padding: "10px", backgroundColor: "#ed2525" }}>
      {state.isLoggedIn
        ? `Welcome, ${state.user.name}`
        : "Please Login"}
    </nav>
  );
}

export default Navbar;