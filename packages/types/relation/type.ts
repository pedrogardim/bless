import { SaveRelationInput } from "./schema";

export type Relation = {
  swipes: {
    uid: string;
    type: SaveRelationInput["type"];
    createdAt: Date;
  }[];
};
