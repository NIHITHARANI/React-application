import React, { useContext } from "react";
import { AuthContext } from "../AuthContext";

function Login() {
  const { state, dispatch } = useContext(AuthContext);

  const handleLogin = () => {
    dispatch({
      type: "LOGIN",
      payload: "Nihitha"
    });
  };

  if (state.isLoggedIn) return null;

  return (
    <div>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;