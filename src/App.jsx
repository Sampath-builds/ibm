import React, { useState } from "react";
import SignIn from "./signin";
import SignUp from "./signup";
import FrontPage from "./front";

export default function App() {
  const [page, setPage] = useState("signin");

  if (page === "signin") {
    return <SignIn onSwitch={() => setPage("signup")} onLogin={() => setPage("frontpage")} />;
  } else if (page === "signup") {
    return <SignUp onSwitch={() => setPage("signin")} />;
  } else {
    return <FrontPage onLogout={() => setPage("signin")} />;
  }
}
