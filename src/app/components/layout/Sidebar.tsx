"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const menuItems = [
  { href: "/dashboard", label: "داشبورد" },
  { href: "/dashboard/setting", label: "تنظیمات" },
  { href: "/dashboard/users", label: "کاربران" },
];

export default function Sidebar({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [user, setUser] = useState({
    name: "کاربر",
    email: "",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) return;

    try {
      const parsedUser = JSON.parse(storedUser);
      const { name, email, picture } = parsedUser;
      setUser({
        name: `${name?.title ?? ""} ${name?.first ?? ""} ${
          name?.last ?? ""
        }`.trim(),
        email: email ?? "",
        avatar: picture?.thumbnail ?? "https://via.placeholder.com/150",
      });
    } catch (error) {
      console.error("Failed to parse user from localStorage:", error);
    }
  }, []);

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="user-info">
        <img src={user.avatar} alt="avatar" />
        <h3>{user.name}</h3>
        <p>{user.email}</p>
      </div>

      <nav className="menu">
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href} onClick={onClose}>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
