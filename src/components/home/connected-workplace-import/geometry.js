import sceneUrl from "./assets/workplace-scene.webp";
import entrance from "./assets/workplace-entrance.webp";
import desks from "./assets/workplace-desks.webp";
import meeting from "./assets/workplace-meeting.webp";
import closet from "./assets/workplace-closet.webp";
import power from "./assets/workplace-power.webp";

export const SCENE_IMAGE = sceneUrl;

// Percent coordinates follow the uncropped, 2:1 source image.
export const GEOMETRY = {
  entrance: { x: 13, y: 39, points: "6,30 18,28 24,59 26,74 7,67", side: "right", closeUp: entrance },
  desks: { x: 34, y: 44, points: "21,36 46,25 46,59 30,73 23,61", side: "right", closeUp: desks },
  meeting: { x: 59, y: 43, points: "46,25 70,28 70,64 53,59 46,59", side: "left", closeUp: meeting },
  closet: { x: 77, y: 46, points: "70,30 84,31 84,72 70,64", side: "left", closeUp: closet },
  power: { x: 89, y: 48, points: "84,31 95,33 95,67 84,75", side: "left", closeUp: power },
};
