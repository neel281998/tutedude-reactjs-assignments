import { useState } from 'react';
import ProfileHeader from './ProfileHeader.jsx';
import SkillBadge from './SkillBadge.jsx';
import ActionBar from './ActionBar.jsx';
import { AVATARS } from './avatars.js';

const PROFILE_DATA = {
  name: 'Kumar Neelabh',
  title: 'Frontend Developer',
  location: 'Bengaluru, India',
  bio: 'I build clean, responsive web interfaces using React and modern JavaScript. Currently focusing on component architecture, state management, and readable CSS.',
  skills: [
    'React.js',
    'JavaScript (ES6+)',
    'HTML5',
    'CSS3',
    'Git & GitHub',
    'REST APIs',
    'Responsive Design',
    'Node.js',
  ],
};

export default function PortfolioCard({ theme, onToggleTheme }) {
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [likes, setLikes] = useState(12);
  const [likedByMe, setLikedByMe] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleCyclePhoto = () => {
    setAvatarIndex((prev) => (prev + 1) % AVATARS.length);
  };

  const handleLike = () => {
    if (likedByMe) {
      setLikes((prev) => prev - 1);
      setLikedByMe(false);
    } else {
      setLikes((prev) => prev + 1);
      setLikedByMe(true);
    }
  };

  const handleShowAlert = () => {
    setAlertMessage(
      `Thanks for checking out ${PROFILE_DATA.name}'s profile. Current photo: ${AVATARS[avatarIndex].label} (${theme} theme).`
    );
  };

  const handleNativeAlert = () => {
    window.alert(`Hi, I'm ${PROFILE_DATA.name} — ${PROFILE_DATA.title} from ${PROFILE_DATA.location}.`);
  };

  return (
    <section className="portfolio-wrap" aria-label="Portfolio Card">
      {alertMessage && (
        <div className="notice" role="alert">
          <span>{alertMessage}</span>
          <button
            type="button"
            className="notice-close"
            onClick={() => setAlertMessage('')}
            aria-label="Dismiss alert"
          >
            &times;
          </button>
        </div>
      )}

      <article className="card profile-card">
        <ProfileHeader
          name={PROFILE_DATA.name}
          title={PROFILE_DATA.title}
          location={PROFILE_DATA.location}
          avatar={AVATARS[avatarIndex]}
          avatarIndex={avatarIndex}
          totalAvatars={AVATARS.length}
        />

        <p className="profile-bio">{PROFILE_DATA.bio}</p>

        <div className="section-block">
          <h2 className="section-heading">Skills</h2>
          <div className="skills-row">
            {PROFILE_DATA.skills.map((skill) => (
              <SkillBadge key={skill} name={skill} />
            ))}
          </div>
        </div>

        <ActionBar
          theme={theme}
          onToggleTheme={onToggleTheme}
          onCyclePhoto={handleCyclePhoto}
          onShowAlert={handleShowAlert}
          onNativeAlert={handleNativeAlert}
          likes={likes}
          likedByMe={likedByMe}
          onLike={handleLike}
        />
      </article>
    </section>
  );
}
