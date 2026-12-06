// Register one <Composition> per short. Copy templates/bridge/ to src/videos/bridge/ first (SKILL.md step 4).
// For a new short, copy src/videos/bridge/ to src/videos/<name>/ and add a second <Composition> next to BridgeShort.
import React from "react";
import { Composition } from "remotion";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="BridgeShort" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
