import { getAvatarDataUri } from './avatars.js';

export default function ProfileHeader({
  name,
  title,
  location,
  avatar,
  avatarIndex,
  totalAvatars,
  isOnline,
}) {
  return (
    <div className="profile-header">
      <div className="avatar-wrapper">
        <img
          src={getAvatarDataUri(avatar)}
          alt={`${name} - ${avatar.label}`}
          className="profile-avatar"
        />
        <span className="avatar-counter">
          {avatarIndex + 1} / {totalAvatars}
        </span>
        {isOnline && <span className="status-dot" title="Available for projects" />}
      </div>
      <div className="profile-meta">
        <div className="profile-eyebrow">{avatar.label}</div>
        <h2 className="profile-name">{name}</h2>
        <p className="profile-title">{title}</p>
        <p className="profile-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {location}
        </p>
      </div>
    </div>
  );
}
