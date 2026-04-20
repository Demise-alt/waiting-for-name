import { useActor } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";

export function useBackend() {
  const { actor, isFetching } = useActor(
    (canisterId, uploadFile, downloadFile, options) =>
      createActor(canisterId, uploadFile, downloadFile, options),
  );

  return { actor, isFetching };
}
