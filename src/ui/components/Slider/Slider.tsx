import * as React from 'react';
import { View } from 'react-native';
import { useTheme, Text } from 'react-native-paper';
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

  // React.useEffect(() => {
  //   onChange(value);
  // }, [value, onChange]);

  const handleChange = (v: number | number[]): void =>
    setValue(valuesMap ? valuesMap[v as number] : v);

  const handleSlideComplete = () => {
    setIsScrollBlocked(false);
    onChange(value);
  };

  const renderSlider = () => (
    <RNSlider
      animateTransitions
      maximumTrackTintColor="#d3d3d3"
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

  return (
    <View>
      <View style={styles.titleContainer}>
        {title && <Text style={styles.title}>{title}</Text>}
        {title && (
          <Text style={styles.title}>
            {labelFunction ? labelFunction(value) : value}
          </Text>
        )}
      </View>
      <View style={styles.sectionContainer}>{renderSlider()}</View>
    </View>
  );
};

export default Slider;
