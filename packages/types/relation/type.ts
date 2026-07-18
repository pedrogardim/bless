import { SaveRelationInput } from "./schema";

export type Relation = {
  swipes: {
    uid: string;
    type: SaveRelationInput["type"];
    createdAt: Date;
  }[];
};

export type RelationItemWithUserDetails = {
  type: SaveRelationInput["type"];
  matches: string[];
  createdAt: Date;
  userData: {
    _id: string;
    name: string;
    profileImage: string;
  };
};

export type ReceivedLikesItem = {
  _id: string;
  createdAt: Date;
  relation: {
    uid: string;
    type: SaveRelationInput["type"];
    createdAt: Date;
  };
  userData: {
    _id: string;
    name: string;
    profileImage: string;
  };
};
