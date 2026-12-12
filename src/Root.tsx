import { Composition, Still } from "remotion";
import { Cover, VisualSample } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VisualSample"
        component={VisualSample}
        durationInFrames={1200}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="Cover" component={Cover} width={1920} height={1080} />
    </>
  );
};
