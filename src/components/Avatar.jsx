import React from "react";
import "../styles/profile.css";

const Avatar = ({ src, alt = "", size = 80 }) => {
  return (
    <img
      src={src}
      alt={alt}
      className="avatar"
      style={{ "--avatar-size": typeof size === "number" ? size + "px" : size }}
      loading="lazy"
      decoding="async"
    />
  );
};

export default Avatar;
