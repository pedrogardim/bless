import React from "react";
import { View } from "react-native";
import { Story, Meta } from "@storybook/react";

import Tag, { TagProps } from "./Tag";

export default {
  title: "Forms",
  component: Tag,
  argTypes: {
    onPress: { action: "onPress" },
  },
} as Meta;

const Template: Story<TagProps> = (args) => (
  <View className="flex">
    <Tag {...args} label={"Photography"} selected />
    <Tag {...args} label={"Videogames"} />
    <Tag {...args} label={"Tag Without Press"} onPress={undefined} />
  </View>
);

export const TagStory = Template.bind({});
TagStory.args = {
  style: [{ margin: 4 }],
};
TagStory.storyName = "Tag"
