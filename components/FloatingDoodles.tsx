'use client';

const doodles = ['☕', '✨', '🌿', '📝', '💫', '🎨'];

export default function FloatingDoodles() {
  return (
    <>
      {doodles.map((doodle, index) => (
        <div
          key={index}
          className="doodle"
          style={{
            animationDelay: `${index * 0.5}s`,
          }}
        >
          {doodle}
        </div>
      ))}
    </>
  );
}
