import AnimatedRope from "./AnimatedRope";
const ink = "#112c46",
  cream = "#fff2ce";
function Arm({ front }: { front: boolean }) {
  const id = front ? "near" : "far";
  return (
    <g>
      <path
        data-part={id}
        d={front ? "M57 120Q90 154 117 126" : "M80 112Q110 110 117 76"}
        stroke={ink}
        strokeWidth="17"
        fill="none"
      />
      <path
        data-part={id + "Fur"}
        d={front ? "M57 120Q90 154 117 126" : "M80 112Q110 110 117 76"}
        stroke="#f3a033"
        strokeWidth="11"
        fill="none"
      />
    </g>
  );
}
export default function MascotCharacter() {
  return (
    <g
      stroke={ink}
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="#ffad39"
    >
      <defs>
        <linearGradient id="ginger" x2=".2" y2="1">
          <stop stopColor="#ffda73" />
          <stop offset="1" stopColor="#fa902e" />
        </linearGradient>
        <linearGradient id="denim" x2=".4" y2="1">
          <stop stopColor="#397cb2" />
          <stop offset="1" stopColor="#163b63" />
        </linearGradient>
      </defs>
      <Arm front={false} />
      <g data-part="body">
        <g data-part="tail" fill="none">
          <path d="M55 138C20 163 5 130 19 120" strokeWidth="17" />
          <path
            d="M55 138C20 163 5 130 19 120"
            strokeWidth="11"
            stroke="#f69937"
          />
          <path d="M15 126Q16 122 19 120" strokeWidth="11" stroke={cream} />
        </g>
        {[0, 1].map((i) => (
          <g
            key={i}
            data-part={"leg" + i}
            transform={
              i
                ? "translate(75 143) rotate(-28)"
                : "translate(54 143) rotate(22)"
            }
          >
            <rect x="-7" width="14" height="23" rx="7" />
            <path
              d="M-9 17Q-4 14 5 17Q19 17 15 28H-7Q-12 26 -9 17"
              fill={cream}
            />
            <path d="M-7 24H14" strokeWidth="1.5" />
          </g>
        ))}
        <path
          d="M45 99Q29 122 42 148Q58 158 86 149Q98 127 82 99Z"
          fill="url(#denim)"
        />
        <path
          d="M52 109V123H77V109M53 131H75V140Q64 149 53 140Z"
          fill="none"
          stroke="#91c0df"
          strokeWidth="2"
        />
        <path d="M40 94L27 110L42 108Q60 122 87 107L86 95Z" fill="#35cab0" />
        <g data-part="head">
          <path
            d="M20 55Q10 16 24 24L46 37Q59 33 74 37L91 22Q101 16 97 55Q109 66 101 87C94 111 24 113 15 86Q8 70 20 55Z"
            fill="url(#ginger)"
          />
          <path
            d="M24 47L22 32L36 41M82 41L92 30L91 48"
            fill="#e77b55"
            stroke="none"
          />
          <path
            d="M48 38L50 45M59 37V47M70 38L68 45"
            stroke="#c86a24"
            strokeWidth="4"
          />
          <path
            d="M17 78Q30 88 48 78Q58 71 69 78Q86 88 100 78Q95 105 58 104Q22 103 17 78"
            fill={cream}
            stroke="none"
          />
          {[40, 78].map((x, i) => (
            <g key={x}>
              <g data-part={"eye" + i} transform={`translate(${x} 68)`}>
                <ellipse rx="10" ry="12" fill="white" strokeWidth="2.5" />
                <g data-part={"look" + i}>
                  <ellipse rx="6" ry="8" fill={ink} stroke="none" />
                  <circle cx="2" cy="-3" r="2" fill="#fff" stroke="none" />
                </g>
              </g>
              <path
                data-part={"brow" + i}
                d={`M${x - 7} 51q7 -4 14 0`}
                fill="none"
              />
              <ellipse
                cx={i ? 91 : 27}
                cy="83"
                rx="6"
                ry="3"
                fill="#fb8866"
                stroke="none"
              />
            </g>
          ))}
          <path d="M55 79H63L59 83Z" fill={ink} />
          <path data-part="mouth" d="M51 87 Q59 96 67 87" fill="none" />
          <path
            data-part="sweat"
            opacity="0"
            d="M16 35Q-1 51 12 54Q23 54 16 35Z"
            fill="#6ee1ff"
            strokeWidth="2"
          />
        </g>
      </g>
      <Arm front />
      <AnimatedRope />
      {[76, 126].map((y, i) => (
        <g key={y} data-part={"paw" + i} transform={`translate(117 ${y})`}>
          <rect x="-11" y="-10" width="21" height="20" rx="8" fill={cream} />
          <path d="M5 -4H9M5 2H9" strokeWidth="2" />
        </g>
      ))}
      <g data-part="stars" opacity="0" fill="#ffcc49" strokeWidth="2">
        <path d="M34 4L38 13L48 16L38 19L34 29L30 19L21 16L30 13Z" />
        <path d="M88 1L91 8L99 11L91 14L88 22L85 14L77 11L85 8Z" />
      </g>
    </g>
  );
}
