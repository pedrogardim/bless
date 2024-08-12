import { User } from "../user/type";

export type Recommendation = {
  _id: string;
  distance: number;
  affinity: number;
  profile: User["profile"];
};
