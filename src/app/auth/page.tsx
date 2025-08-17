"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import "../styles/auth.scss";

export default function AuthPage() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const validatePhone = (value: string) => /^09\d{9}$/.test(value);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePhone(phone)) {
      setError("شماره موبایل  وارد شده معتبر نیست");
      return;
    }
    try {
      const res = await fetch("https://randomuser.me/api/?results=1&nat=us");
      const data = await res.json();
      localStorage.setItem("user", JSON.stringify(data.results[0]));
      document.cookie = "isLoggedIn=true; path=/";
      router.push("/dashboard");
    } catch (err) {
      setError("خطا در ورود. دوباره تلاش کنید.");
    }
  };

  return (
    <div className="container">
      <div className="login">
        <div className="login__content">
          <h3 className="login__title">فرم ورود</h3>
          <form onSubmit={handleLogin}>
            <Input
              label="شماره تماس"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09XXXXXXXXX"
              error={error}
            />
            <Button text="ورود" type="submit" />
          </form>
        </div>
      </div>
    </div>
  );
}
