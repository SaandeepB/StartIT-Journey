"use client";

import { Block } from "@/components/ui/SectionHeading";
import { RankingReasons } from "../Podium";
import { Connecting } from "./Connecting";
import { Role } from "./Role";

export function Next() {
  return (
    <Block
      id="next"
      number="05"
      eyebrow="What's Next"
      title="Where I can create the most value next."
      intro="What the three rotations add up to, how I rank the three teams, and the role I'm aiming for."
    >
      <RankingReasons />
      <Connecting part />
      <Role part />
    </Block>
  );
}
