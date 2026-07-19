import mongoose from "mongoose";
import moment from "moment";
import { PipelineStage } from "mongoose";
import User from "../user/model";
import Relation from "../relation/model";
import { User as IUser } from "@bless/types/user/type";
import { Relation as IRelation } from "@bless/types/relation/type";
import { Recommendation } from "@bless/types/recommendation/type";
import * as recommendationService from "./service";

const recommendationSize = 10;

export const getRecommendations = async (userId: string) => {
  const user = await User.findOne({ _id: new mongoose.Types.ObjectId(userId) });

  if (!user) throw new Error("User not found");

  if (user && user.recommendations?.length === 0) {
    return await recommendationService.regenerateRecommendations(user);
  }

  const pipeline: PipelineStage[] = [
    {
      $geoNear: {
        near: user.location as { type: "Point"; coordinates: [number, number] },
        distanceField: "distance_in_meters",
        spherical: true,
        query: {
          _id: { $in: user.recommendations?.map((id) => new mongoose.Types.ObjectId(id)) || [] },
        },
      },
    },
    ...addFieldPipelineStep(user),
    {
      $project: {
        distance: { $divide: ["$distance_in_meters", 1000] },
        affinity: 1,
        profile: 1,
      },
    },
  ];

  const recommendations: Recommendation[] = await User.aggregate(pipeline);

  return recommendations;
};

export const regenerateRecommendations = async (user: IUser) => {
  const relatedUsers = await Relation.findOne({ _id: user._id });

  let swipes: mongoose.Types.ObjectId[] = [];
  if (relatedUsers !== null) {
    const relatedUsers2 = relatedUsers.toObject();
    swipes = relatedUsers2.swipes.map(
      (swipe: IRelation["swipes"][number]) => new mongoose.Types.ObjectId(swipe.uid),
    );
  }
  swipes = swipes.concat(new mongoose.Types.ObjectId(user._id));

  const ageRange0 = user.filter.ageRange[0] || 18;
  const ageRange1 = user.filter.ageRange[1] || 100;

  const dateRange0 = moment().subtract(ageRange0, "years").toDate();
  const dateRange1 = moment().subtract(ageRange1, "years").toDate();

  const pipeline = [
    user.location?.coordinates && {
      $geoNear: {
        near: user.location,
        distanceField: "distance_in_meters",
        maxDistance: user.filter.distance * 1000,
        spherical: true,
      },
    },
    {
      $match: {
        _id: { $nin: swipes },
        "profile.images": { $exists: true, $type: "array", $ne: [] },
        "preferences.invisibleMode": false,
        "profile.birthday": {
          $gte: dateRange1,
          $lte: dateRange0,
        },
        ...(user.filter.showGender !== "any" && {
          "profile.gender": user.filter.showGender,
        }),
        "filter.showGender": {
          $in: ["any", user.profile.gender],
        },
        ...(user.filter.children !== "any" && {
          "profile.children": user.filter.children === "children" ? true : false,
        }),
        ...(user.filter.relationship !== "any" && {
          "filter.relationship": {
            $in: [user.filter.relationship, "any"],
          },
        }),
      },
    },
    ...addFieldPipelineStep(user),
    user.filter.sortMode === "affinity" && { $sort: { affinity: -1 } },
    user.filter.sortMode === "distance" && { $sort: { distance_in_meters: 1 } },
    {
      $limit: recommendationSize,
    },
    {
      $project: {
        distance: { $divide: ["$distance_in_meters", 1000] },
        affinity: 1,
        profile: 1,
      },
    },
  ].filter((stage) => !!stage) as PipelineStage[];

  const recommendations: Recommendation[] = await User.aggregate(pipeline);

  await User.updateOne(
    { _id: user._id },
    { recommendations: recommendations.map((r: Recommendation) => r._id) },
  );

  return recommendations;
};

const addFieldPipelineStep = (user: IUser) => [
  {
    $addFields: {
      affinity: {
        $add: [
          50,
          {
            $cond: {
              if: { $eq: ["$profile.church", user.profile.church] },
              then: 10,
              else: 0,
            },
          },
          {
            $multiply: [
              {
                $size: {
                  $setIntersection: ["$profile.interests", user.profile.interests],
                },
              },
              10,
            ],
          },
          // {
          //   $divide: [
          //     {
          //       $multiply: [
          //         {
          //           $size: {
          //             $setIntersection: ["$profile.interests", user.profile.interests],
          //           },
          //         },
          //         40,
          //       ],
          //     },
          //     user.profile.interests.length,
          //   ],
          // },
        ],
      },
    },
  },
  {
    $set: {
      affinity: {
        $cond: {
          if: { $gt: ["$affinity", 100] },
          then: 100,
          else: "$affinity",
        },
      },
    },
  },
];
