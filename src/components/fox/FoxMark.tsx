type Props = { className?: string; title?: string };

/** The logo's fox mark (two ears + diamond face), taken from assets/logo.svg. */
export function FoxMark({ className, title }: Props) {
  return (
    <svg
      className={className}
      viewBox="420 108 178 154"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M509.081 259.811L439.469 189.699L468.356 152.999H549.569L578.219 189.699L509.081 259.811Z" fill="#FE9D02" />
      <path d="M594.793 110L580.113 186.686L552.174 151.63L594.793 110Z" fill="#FF6701" />
      <path d="M423.369 110.274L438.049 186.96L465.988 151.903L423.369 110.274Z" fill="#FF6701" />
    </svg>
  );
}
