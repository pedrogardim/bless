import React, { useState }  from "react";
import { View } from "react-native";
import { Story, Meta } from "@storybook/react";

import Spinner, { SpinnerProps } from "./Spinner";

export default {
  title: "Feedback",
  component: Spinner,
} as Meta;

const Template: Story<SpinnerProps> = (args) =>  <Spinner label="Loading..."/>;

export const SpinnerStory = Template.bind({});
SpinnerStory.storyName = "Spinner"

