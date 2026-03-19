import "./App.css";
import Homepage from "./components/HomePage";
import LoginButton from "./components/LoginButton";
import LogoutButton from "./components/LogoutButton";
import { useState } from "react";
import ReactPlayer from "react-player";


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = () => setIsLoggedIn(true);
  const logout = () => setIsLoggedIn(false);

  return (
    <div>
      {isLoggedIn ? (
        <>
          <Homepage />
          <LogoutButton logout={logout} />
        </>
      ) : (
        <LoginButton login={login} />
      )}

      <MyVideo />
    </div>
  );
}

const MyVideo = () => {
  return <ReactPlayer src="https://www.youtube.com/watch?v=T8TZQ6k4SLE" />;
};

export default App;
