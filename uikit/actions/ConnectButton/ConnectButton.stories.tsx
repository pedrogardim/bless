import React from "react";
import { View } from "react-native";
import { Story, Meta } from "@storybook/react";

import ConnectButton, { ConnectButtonProps } from "./ConnectButton";

export default {
  title: "Actions",
  component: ConnectButton,
  argTypes: {},
} as Meta;

const Template: Story<ConnectButtonProps> = () => (
  <View>
    {["dislike", "like", "instant"].map((type) => (
      <View className="flex flex-row items-center" key={type}>
        {["large", "medium", "small"].map((size) => (
          <ConnectButton
            type={type}
            size={size}
            key={type + size}
            className="m-2"
          />
        ))}
      </View>
    ))}
  </View>
);

export const ConnectButtonBarStory = Template.bind({});
ConnectButtonBarStory.storyName = "Connect Button";
