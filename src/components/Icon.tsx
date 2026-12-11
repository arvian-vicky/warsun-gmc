interface IconProps {
  name: string;
  size?: number;
  filled?: boolean;
}

// Pakai feather-sprite.svg yang sudah ada di public/img
export default function Icon({ name, size = 24, filled = false }: IconProps) {
  return (
    <svg width={size} height={size} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <use href={`/img/feather-sprite.svg#${name}`} />
    </svg>
  );
}
