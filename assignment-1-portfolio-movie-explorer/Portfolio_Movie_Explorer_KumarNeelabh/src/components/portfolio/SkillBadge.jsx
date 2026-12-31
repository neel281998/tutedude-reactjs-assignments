export default function SkillBadge({ name, level, category }) {
  return (
    <span className={`skill-badge skill-${category.toLowerCase()}`}>
      <span className="skill-name">{name}</span>
      <span className="skill-level">{level}</span>
    </span>
  );
}
