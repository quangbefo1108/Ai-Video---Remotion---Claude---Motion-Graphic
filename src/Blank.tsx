import { AbsoluteFill } from "remotion";

// An intentionally empty placeholder composition. It renders a solid
// background and nothing else — no animation yet. Replace or add scenes
// when building out the actual motion graphics.
export const Blank: React.FC = () => {
  return <AbsoluteFill style={{ backgroundColor: "#000000" }} />;
};
