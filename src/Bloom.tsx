import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "./motionPreference";

// The two cubic curves of each petal share a base and meet at the rim.
type Point = [number, number];
type PetalShape = [
  ...Point,
  ...Point,
  ...Point,
  ...Point,
  ...Point,
  ...Point,
  ...Point,
];
type PetalProps = {
  shape: PetalShape;
  tone: "ice" | "aqua" | "jade";
  opacity?: number;
};

function Petal({ shape, tone, opacity = 1 }: PetalProps) {
  const [x, y, a, b, c, d, tx, ty, e, f, g, h, u, v] = shape;
  const rim = `M${x} ${y} C${a} ${b} ${c} ${d} ${tx} ${ty}`;
  const contour = `${rim} C${e} ${f} ${g} ${h} ${u} ${v} Z`;
  return (
    <g opacity={opacity}>
      <path
        d={contour}
        fill={`url(#${tone})`}
        stroke="#fff"
        strokeWidth="1.5"
        strokeOpacity=".78"
      />
      <path d={contour} fill="url(#lustre)" />
      {Array.from({ length: 16 }, (_, i) => {
        const t = (i + 1) / 18;
        const mix = (l: number, r: number) => l + (r - l) * t;
        return (
          <path
            key={i}
            d={`M${mix(x, u)} ${mix(y, v)} C${mix(a, g)} ${mix(b, h)} ${mix(c, e)} ${mix(d, f)} ${tx} ${ty}`}
            fill="none"
            stroke="#fff"
            strokeWidth=".8"
            opacity={0.05 + 0.14 * Math.pow(1 - t, 5)}
          />
        );
      })}
      <path d={rim} stroke="url(#glint)" strokeWidth="2.6" fill="none" />
    </g>
  );
}

export function Bloom() {
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  const y = useTransform(scrollY, [0, 850], [0, 70]);
  return (
    <motion.div
      className="bloom"
      aria-hidden="true"
      style={{ y: reduced ? 0 : y }}
      initial={reduced ? false : { opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg
        viewBox="0 0 1600 600"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
      >
        <defs>
          <linearGradient id="ice" x1="0" x2=".28" y1="0" y2="1">
            <stop stopColor="#ffffff" />
            <stop offset=".22" stopColor="#d2edff" />
            <stop offset=".58" stopColor="#94c2e0" />
            <stop offset=".9" stopColor="#e9fcff" />
            <stop offset="1" stopColor="#8ebacc" />
          </linearGradient>
          <linearGradient id="aqua" x1=".7" x2=".45" y1=".08" y2="1">
            <stop stopColor="#f4ffff" />
            <stop offset=".3" stopColor="#a9ddf2" />
            <stop offset=".64" stopColor="#6fa9c6" />
            <stop offset=".87" stopColor="#caeffc" />
            <stop offset="1" stopColor="#f6fffe" />
          </linearGradient>
          <linearGradient id="jade" x1=".28" x2=".58" y2="1">
            <stop stopColor="#fffef5" />
            <stop offset=".28" stopColor="#d2edeb" />
            <stop offset=".55" stopColor="#8fc2c1" />
            <stop offset=".85" stopColor="#d8f6f7" />
            <stop offset="1" stopColor="#b2d8e6" />
          </linearGradient>
          <radialGradient id="lustre" cx=".62" cy=".35" r=".72">
            <stop stopColor="#fff" stopOpacity=".76" />
            <stop offset=".55" stopColor="#fff" stopOpacity=".04" />
            <stop offset=".93" stopColor="#679fbc" stopOpacity=".24" />
            <stop offset="1" stopColor="#fff" stopOpacity=".65" />
          </radialGradient>
          <linearGradient id="glint">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset=".53" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity=".18" />
          </linearGradient>
        </defs>
        <Petal
          shape={[
            980, 730, 640, 490, 370, 504, 128, 80, 74, -15, -110, 150, -150,
            680,
          ]}
          tone="ice"
          opacity={0.62}
        />
        <Petal
          shape={[
            540, 720, 850, 401, 1310, 479, 1450, 69, 1509, -90, 1710, 80, 1780,
            700,
          ]}
          tone="aqua"
          opacity={0.52}
        />
        <Petal
          shape={[
            430, 730, 855, 286, 940, 504, 1167, 223, 1368, -24, 1336, 480, 1083,
            730,
          ]}
          tone="jade"
          opacity={0.6}
        />
        <Petal
          shape={[
            1220, 740, 930, 434, 592, 519, 396, 270, 205, 27, 296, 485, 551,
            763,
          ]}
          tone="ice"
          opacity={0.87}
        />
        <Petal
          shape={[
            1160, 761, 862, 302, 262, 531, -44, 124, -315, 181, -45, 669, 365,
            760,
          ]}
          tone="aqua"
          opacity={0.85}
        />
        <Petal
          shape={[
            246, 780, 681, 384, 1279, 545, 1635, 118, 1828, -83, 1773, 503,
            1411, 736,
          ]}
          tone="ice"
          opacity={0.86}
        />
        <Petal
          shape={[
            -241, 790, 358, 446, 815, 615, 1219, 374, 1434, 246, 1127, 649, 806,
            760,
          ]}
          tone="aqua"
          opacity={0.78}
        />
        <Petal
          shape={[
            1340, 754, 957, 436, 512, 600, 92, 370, -164, 237, -37, 638, 475,
            770,
          ]}
          tone="jade"
          opacity={0.84}
        />
        <Petal
          shape={[
            1760, 770, 1317, 405, 1057, 657, 688, 462, 511, 369, 650, 702, 1042,
            760,
          ]}
          tone="ice"
          opacity={0.83}
        />
        <Petal
          shape={[
            622, 716, 926, 495, 1480, 574, 1691, 318, 1787, 201, 1817, 579,
            1364, 760,
          ]}
          tone="aqua"
          opacity={0.84}
        />
      </svg>
    </motion.div>
  );
}
