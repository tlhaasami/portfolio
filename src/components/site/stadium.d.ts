export interface Stadium {
  ready(): Promise<unknown>;
  shoot(index: number): Promise<void>;
  /** Move the camera in on one target. */
  focus(index: number): void;
  reset(): void;
  highlight(index: number | null): void;
  targetAt(clientX: number, clientY: number): number | null;
  setPointer(x: number, y: number): void;
  setRunning(running: boolean): void;
  dispose(): void;
}

export function createStadium(options: {
  canvas: HTMLCanvasElement;
  targets: { name: string; image: string; cover: string }[];
  fontFamily: string;
}): Stadium;
