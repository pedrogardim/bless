import React from "react";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import useProfilingForm from "hooks/useProfilingForm";
import { Button, Container, Text } from "uikit";
import { DatePicker } from "components";

const Birthday = () => {
  const { t } = useTranslation();

  const screen = "birthday";
  const { user, isModified, errors, onChange, onSubmit } = useProfilingForm(screen);

  return (
    <Container className="flex justify-between">
      <View>
        <Text size="h2" bold className="mt-8 mb-8">
          {t(`profiling.${screen}.title`)}
        </Text>

        <DatePicker
          inline
          onChange={(date) => onChange("birthday", date.toJSON())}
          date={new Date(user.profile?.[screen] || new Date().toJSON())}
        />

        {isModified[screen] && !!errors[screen] && (
          <Text size="h7" className="text-danger mt-2">
            {errors[screen]}
          </Text>
        )}
      </View>

      <Button
        onPress={() => onSubmit("/profiling/gender")}
        block
        label={t("profiling.next")}
        icon="chevron-right"
      />
    </Container>
  );
};

export default Birthday;
