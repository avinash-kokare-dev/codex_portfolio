export default function AnimatedRope() {
  return (
    <g data-part="rope" strokeLinecap="round" fill="none">
      <path d="M117 -15900V192" stroke="#523728" strokeWidth="8" />
      <path d="M117 -15900V192" stroke="#cb8741" strokeWidth="5" />
      <path
        data-part="fiber"
        d="M117 -15900V192"
        stroke="#ffe4a4"
        strokeWidth="4"
        strokeDasharray="2 7"
      />
      <g data-part="end">
        <path
          d="M117 189l-6 13m6-13v14m0-14 6 13"
          stroke="#ae692f"
          strokeWidth="4"
        />
        <path d="M112 186l10 3m-10 2 10 3" stroke="#63382a" strokeWidth="5" />
        <path d="M112 185l10 3m-10 2 10 3" stroke="#ffbf61" strokeWidth="3" />
      </g>
    </g>
  );
}
