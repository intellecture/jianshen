import type { Exercise } from '../types';
import { BACK_EXERCISES } from './backExercises';
import { CHEST_EXERCISES } from './chestExercises';
import { SHOULDER_EXERCISES } from './shoulderExercises';
import { ARM_EXERCISES } from './armExercises';
import { LEG_EXERCISES } from './legExercises';
import { GLUTE_EXERCISES } from './gluteExercises';
import { CORE_EXERCISES } from './coreExercises';

export const ALL_EXERCISES: Exercise[] = [
  ...BACK_EXERCISES,
  ...CHEST_EXERCISES,
  ...SHOULDER_EXERCISES,
  ...ARM_EXERCISES,
  ...LEG_EXERCISES,
  ...GLUTE_EXERCISES,
  ...CORE_EXERCISES,
];
