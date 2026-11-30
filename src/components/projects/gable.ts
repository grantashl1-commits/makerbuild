// The signature shape: a house gable, used as an image window across the
// projects experience. Both polygons have the same 5 points so they animate.
export const GABLE = "polygon(50% 0%, 100% 24%, 100% 100%, 0% 100%, 0% 24%)";
export const GABLE_SMALL = "polygon(50% 26%, 68% 38%, 68% 78%, 32% 78%, 32% 38%)";
export const RECT = "polygon(50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%)";

declare global {
  interface Window {
    /** Set when a gable click already played its own page transition. */
    __mbSkipCurtain?: boolean;
  }
}
