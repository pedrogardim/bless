import React from "react";
import { Story, Meta } from "@storybook/react";

import TagCloud, { TagCloudProps } from "./TagCloud";

export default {
  title: "Forms",
  component: TagCloud,
} as Meta;

const Template: Story<TagCloudProps> = (args) => <TagCloud {...args} />;

export const TagCloudSelector = Template.bind({});
TagCloudSelector.args = {
  options: [
    { label: "Photography", value: "photo" },
    { label: "Games", value: "games" },
    { label: "Church", value: "church" },
    { label: "Painting", value: "painting" },
    { label: "Cooking", value: "cooking" },
    { label: "Gardening", value: "gardening" },
    { label: "Reading", value: "reading" },
    { label: "Writing", value: "writing" },
    { label: "Playing an instrument", value: "music" },
    { label: "Hiking", value: "hiking" },
    { label: "Dancing", value: "dancing" },
    { label: "Yoga", value: "yoga" },
    { label: "Gaming", value: "gaming" },
    { label: "Singing", value: "singing" },
    { label: "Sports", value: "sports" },
    { label: "Traveling", value: "traveling" },
    { label: "Collecting stamps", value: "stamps" },
  ],
  selection: ["games", "gaming", "music", "yoga"],
};

TagCloudSelector.argTypes = { onSelect: { action: "onSelect" } };
TagCloudSelector.storyName = "TagCloud";

// export const TagCloudReadOnly = Template.bind({});
// TagCloudReadOnly.args = {
//   options: [
//     { label: "Cycling", value: "cycling" },
//     { label: "Photography", value: "photo" },
//     { label: "Drawing", value: "drawing" },
//     { label: "Knitting", value: "knitting" },
//     { label: "Gaming", value: "gaming" },
//     { label: "Cooking", value: "cooking" },
//     { label: "Playing guitar", value: "guitar" },
//     { label: "Writing poetry", value: "poetry" },
//     { label: "Fishing", value: "fishing" },
//     { label: "Dancing", value: "dancing" },
//     { label: "Singing", value: "singing" },
//     { label: "Woodworking", value: "woodworking" },
//     { label: "Yoga", value: "yoga" },
//     { label: "Chess", value: "chess" },
//     { label: "Soccer", value: "soccer" },
//   ],
//   selection: ["photo", "gaming", "woodworking", "soccer"],
// };
// TagCloudReadOnly.storyName = "TagCloud - Ready Only";
