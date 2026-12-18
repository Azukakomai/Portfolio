type AnimatedRoleTextProps = {
  text: string;
  className?: string;
  staggerMs?: number;
};

/**
 * Pure CSS take on the original Anime.js split-text loop: each character
 * rises into view, holds, then slides out before the loop repeats.
 */
export default function AnimatedRoleText({
  text,
  className = "",
  staggerMs = 80,
}: AnimatedRoleTextProps) {
  const characters = Array.from(text);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className={`inline-block whitespace-pre ${className}`}
      >
        {characters.map((character, index) => (
          <span
            key={`${character}-${index}`}
            className="role-roll inline-block will-change-transform"
            style={{ animationDelay: `${index * staggerMs}ms` }}
          >
            {character === " " ? "\u00A0" : character}
          </span>
        ))}
      </span>
    </>
  );
}
