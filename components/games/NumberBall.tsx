/**
 * Displays a single lottery number as a colored circle.
 * Animates in using the `ball-pop` keyframe defined in globals.css.
 */

interface NumberBallProps {
  number: number;
  color: string;
  /** Animation stagger delay in ms */
  delay?: number;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-13 h-13 text-base',
};

export function NumberBall({ number, color, delay = 0, size = 'md' }: NumberBallProps) {
  return (
    <div
      className={`${SIZE_CLASSES[size]} rounded-full flex items-center justify-center font-bold text-white select-none ball-pop`}
      style={{
        backgroundColor: color,
        animationDelay: `${delay}ms`,
      }}
      aria-label={`Número ${number}`}
    >
      {String(number).padStart(2, '0')}
    </div>
  );
}
