import React from "react";

const SocialLinks = ({ socials = [] }) => {
  return (
    <nav aria-label="Social Links">
      <ul className="social-links">
        {socials.map((social, index) => (
          <li key={index}>
            <a
              className="social-link"
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.platform}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
export default SocialLinks;
