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

  const rangeThumbDistance = 2;

  const valueWithThumbDistance =
    typeof value === 'number'
      ? value
      : [(value as number[])[0], +(value as number[])[1] + rangeThumbDistance];

  const handleChange = (v: number | number[]): void => {
    let newValue: number | number[] = v;
    if ((newValue as number[]).length === 1 && valuesMap) {
      newValue = valuesMap[(newValue as number[])[0] as number];
    } else {
      const previosValue = value as number[];
      const secondValueMin = previosValue[0] + 1;

      let secondValue = (v as number[])[1] - rangeThumbDistance;
      if (secondValue < secondValueMin) {
        secondValue = secondValueMin;
      }
      let firstValue = (v as number[])[0];
      if (firstValue > secondValue - 1) {
        firstValue = secondValue - 1;
      }
      newValue = [firstValue, secondValue];
    }
    setValue(newValue);
  };

  const handleSlideComplete = () => {
    setIsScrollBlocked(false);
    onChange(value);
  };

  const renderSlider = () => (
    <RNSlider
      animateTransitions
      maximumTrackTintColor={colors.outline}
      minimumValue={min}
      maximumValue={max + (typeof value === 'number' ? 0 : rangeThumbDistance)}
      step={step}
      thumbTintColor={colors.primary}
      minimumTrackTintColor={colors.primary}
      onSlidingStart={() => setIsScrollBlocked(true)}
      onSlidingComplete={handleSlideComplete}
      onValueChange={handleChange}
      value={
        valuesMap ? valuesMap.indexOf(value as number) : valueWithThumbDistance
      }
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
