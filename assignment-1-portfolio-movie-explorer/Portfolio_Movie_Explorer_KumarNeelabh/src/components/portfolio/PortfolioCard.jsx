import { useState } from 'react';
import ProfileHeader from './ProfileHeader.jsx';
import SkillBadge from './SkillBadge.jsx';
import ActionBar from './ActionBar.jsx';
import { AVATARS } from './avatars.js';

const PROFILE_DATA = {
  name: 'Kumar Neelabh',
  title: 'Frontend & Full-Stack React Developer',
  location: 'Bengaluru, India',
  bio: 'Passionate about building crisp, accessible, and fast web interfaces with plain React, modern JavaScript, and thoughtful component architecture. Currently mastering state management, hooks, and performance.',
  stats: [
    { label: 'Projects', value: '24+' },
    { label: 'Commits', value: '680+' },
    { label: 'Experience', value: '2 Yrs' },
  ],
  skills: [
    { id: 1, name: 'React.js', level: 'Advanced', category: 'Frontend' },
    { id: 2, name: 'JavaScript (ES6+)', level: 'Advanced', category: 'Core' },
    { id: 3, name: 'HTML5 & CSS3', level: 'Expert', category: 'Frontend' },
    { id: 4, name: 'Git & GitHub', level: 'Proficient', category: 'Tools' },
    { id: 5, name: 'REST APIs', level: 'Proficient', category: 'Backend' },
    { id: 6, name: 'Responsive Design', level: 'Advanced', category: 'Frontend' },
    { id: 7, name: 'Node.js', level: 'Intermediate', category: 'Backend' },
    { id: 8, name: 'Problem Solving', level: 'Advanced', category: 'Core' },
  ],
};

export default function PortfolioCard({ theme, onToggleTheme }) {
  const [avatarIndex, setAvatarIndex] = useState(0);
  const [likes, setLikes] = useState(42);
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
      `Hello! Thanks for visiting ${PROFILE_DATA.name}'s portfolio card. You are currently viewing avatar "${AVATARS[avatarIndex].label}" in ${theme} mode.`
    );
  };

  const handleNativeAlert = () => {
    window.alert(`Hi there! I'm ${PROFILE_DATA.name}, a ${PROFILE_DATA.title}.`);
  };

  return (
    <section className="portfolio-section" aria-label="Portfolio Card Application">
      <div className="section-intro">
        <span className="pill-tag">Part A • Components, Props &amp; State</span>
        <h1>Developer Portfolio Card</h1>
        <p>Reusable React components powered by dynamic props, event handlers, and state.</p>
      </div>

      {alertMessage && (
        <div className="alert-banner" role="alert">
          <div>
            <strong>Portfolio Alert:</strong> {alertMessage}
          </div>
          <button
            type="button"
            className="alert-close"
            onClick={() => setAlertMessage('')}
            aria-label="Dismiss alert"
          >
            &times;
          </button>
        </div>
      )}

      <article className="portfolio-card">
        <div className="card-cover" />

        <div className="card-body">
          <ProfileHeader
            name={PROFILE_DATA.name}
            title={PROFILE_DATA.title}
            location={PROFILE_DATA.location}
            avatar={AVATARS[avatarIndex]}
            avatarIndex={avatarIndex}
            totalAvatars={AVATARS.length}
            isOnline={true}
          />

          <p className="profile-bio">{PROFILE_DATA.bio}</p>

          <div className="stats-grid">
            {PROFILE_DATA.stats.map((stat) => (
              <div key={stat.label} className="stat-box">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="skills-block">
            <h3>Skills &amp; Technologies (Dynamic Props)</h3>
            <div className="skills-list">
              {PROFILE_DATA.skills.map((skill) => (
                <SkillBadge
                  key={skill.id}
                  name={skill.name}
                  level={skill.level}
                  category={skill.category}
                />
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
        </div>
      </article>
    </section>
  );
}
