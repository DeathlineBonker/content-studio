import {Easing, interpolate} from 'remotion';

export const fadeIn = (frame: number, startFrame: number, duration = 14) =>
  interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

export const riseIn = (frame: number, startFrame: number, distance = 44, duration = 14) =>
  (1 - fadeIn(frame, startFrame, duration)) * distance;

export const fadeOut = (frame: number, startFrame: number, duration = 12) =>
  interpolate(frame, [startFrame, startFrame + duration], [1, 0], {
    easing: Easing.bezier(0.16, 1, 0.3, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
