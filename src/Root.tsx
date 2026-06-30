import { Composition } from "remotion";
import { Blank } from "./Blank";

// The Root registers all compositions that can be rendered or previewed
// in the Remotion Studio. Add new <Composition /> entries here as the
// project grows. No animation is defined yet — `Blank` is an empty
// placeholder scene.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Blank"
        component={Blank}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
