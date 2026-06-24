import { Outlet } from "react-router";
import { useState } from "react";
import LoginModal from "../../pages/LoginModal/LoginModal";

const AuthLayout = () => {
  const [userName, setUserName] = useState<string | null>(() => {
    return localStorage.getItem("userName");
  });

  const handleSaveName = (name: string) => {
    localStorage.setItem("userName", name);
    window.dispatchEvent(new Event("user-name-updated"));
    setUserName(name);
  };

  return (
    <>
      {!userName && <LoginModal onSave={handleSaveName} />}
      <Outlet />
    </>
  );
};

export default AuthLayout;
