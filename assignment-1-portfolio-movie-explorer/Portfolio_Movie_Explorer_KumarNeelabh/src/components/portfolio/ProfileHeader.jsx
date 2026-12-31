export default function ProfileHeader({
  name,
  title,
  location,
  avatar,
  avatarIndex,
  totalAvatars,
}) {
  return (
    <div className="profile-header">
      <div className="avatar-col">
        <img
          src={avatar.src}
          alt={`${name} — ${avatar.label}`}
          className="avatar-img"
        />
        <span className="avatar-caption">
          Photo {avatarIndex + 1} of {totalAvatars}
        </span>
      </div>

      <div className="profile-info">
        <h1 className="profile-name">{name}</h1>
        <p className="profile-role">{title}</p>
        <p className="profile-location">{location}</p>
      </div>
    </div>
  );
}
