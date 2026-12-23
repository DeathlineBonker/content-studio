import {fade} from "@remotion/transitions/fade";
import {slide} from "@remotion/transitions/slide";
import {wipe} from "@remotion/transitions/wipe";

export const fadeTransition = () => fade();
export const slideTransition = () => slide({direction: "from-right"});
export const wipeTransition = () => wipe({direction: "from-left"});
