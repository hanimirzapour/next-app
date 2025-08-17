"use client";
import React from "react";
import styles from "./../../styles/button.module.scss";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
}

const Button: React.FC<ButtonProps> = ({ text, ...props }) => {
  return (
    <button className={styles.btn} {...props}>
      {text}
    </button>
  );
};

export default Button;
