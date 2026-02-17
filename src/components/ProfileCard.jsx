import React from "react";
import Avatar from "./Avatar";
import SocialLinks from "./SocialLinks";

const ProfileCard = ({ name, location, avatarSrc, bio, socials = [] }) => {
  return (
    <section className="profile-card">
      <Avatar src={avatarSrc} alt={`${name}'s avatar`} size={100} />
      <h2 className="profile-name">{name}</h2>
      <p className="profile-location">{location}</p>
      <p className="profile-bio">{bio}</p>
      <SocialLinks socials={socials} />
    </section>
  );
};

export default ProfileCard;
