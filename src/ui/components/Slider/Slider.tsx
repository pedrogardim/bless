import * as React from 'react';
import { View } from 'react-native';
import { useTheme, Text } from 'react-native-paper';
import FormSection from '../FormSection/FormSection';
import { Slider as RNSlider } from '@miblanchard/react-native-slider';
import styles from './styles';

interface SliderProps {
  title: string;
  min: number;
  max: number;
  step?: number;
  sliderValue: number | number[];
  valuesMap?: number[];
  labelFunction: (x: number | number[]) => string;
  setIsScrollBlocked: React.Dispatch<React.SetStateAction<boolean>>;
  onChange: (x: number | number[]) => void;
}

const Slider = ({
  title,
  min,
  max,
  step,
  sliderValue,
  valuesMap,
  labelFunction,
  setIsScrollBlocked,
  onChange,
}: SliderProps) => {
  const { colors } = useTheme();

  const [value, setValue] = React.useState(sliderValue || 0);

  const handleChange = (v: number | number[]): void =>
    setValue(valuesMap ? valuesMap[v as number] : v);

  const handleSlideComplete = () => {
    setIsScrollBlocked(false);
    onChange(value);
  };

  const renderSlider = () => (
    <RNSlider
      animateTransitions
      maximumTrackTintColor={colors.outline}
      minimumValue={min}
      maximumValue={max}
      step={step}
      thumbTintColor={colors.primary}
      minimumTrackTintColor={colors.primary}
      onSlidingStart={() => setIsScrollBlocked(true)}
      onSlidingComplete={handleSlideComplete}
      onValueChange={handleChange}
      value={valuesMap ? valuesMap.indexOf(value as number) : value}
    />
  );

  const label = title && (
    <>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.title}>
        {labelFunction ? labelFunction(value) : value}
      </Text>
    </>
  );

  return (
    <FormSection title={label}>
      <View style={styles.sliderContainer}>{renderSlider()}</View>
    </FormSection>
  );
};

export default Slider;
