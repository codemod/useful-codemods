import type { Timezone } from "../types";

export function Timezone(props: { zones: Timezone[] }) {
  return <p>{props.zones.join()}</p>;
}
