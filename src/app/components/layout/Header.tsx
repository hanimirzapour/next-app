"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "../../context/ThemeProvider";
import LogoutIcon from "../icons/Logout";

export default function Header({
  onToggleSidebar,
}: {
  onToggleSidebar?: () => void;
}) {
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = "isLoggedIn=; Max-Age=0; path=/";
    router.push("/auth");
  };

  const { theme, toggleTheme } = useTheme();

  const [shamsiDate, setShamsiDate] = useState("");

  useEffect(() => {
    const now = new Date();

    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      calendar: "persian",
    };

    const formatted = now.toLocaleDateString("fa-IR", options);
    setShamsiDate(formatted);
  }, []);

  return (
    <header className="header">
      <div className="actions">
        <div className="menu-toggle" onClick={onToggleSidebar}>
          ☰
        </div>
        {shamsiDate}
      </div>
      <div className="actions">
        <div className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </div>
        <LogoutIcon onClick={handleLogout} />
      </div>
    </header>
  );
}
