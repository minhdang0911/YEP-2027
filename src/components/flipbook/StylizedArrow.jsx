export default function StylizedArrow({ direction = "right" }) {
  return (
    <svg
      width="42"
      height="22"
      viewBox="0 0 42 22"
      fill="none"
      className={`stylized-arrow ${direction}`}
      aria-hidden="true"
    >
      <path
        d="M2 15C12 6 24 6 38 12"
        stroke="#f3d285"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M32 6L39 12.2L31 16.5"
        stroke="#f3d285"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
