import * as React from 'react';
import { View } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import Text from '../Text/Text';
import { theme } from '../../../tailwind.config';

export interface LogoProps {
    color?: 'primary' | 'secondary';
    gradient?: boolean;
    label?: boolean;
    style?: object[];
    width?: number;
    height?: number;
    className?: string;
}

const Logo: React.FC<LogoProps> = ({
    color = 'primary',
    gradient = false,
    label = false,
    width = 113,
    height = 156,
    style
}) => {
    const isSecondary = color === 'secondary';
    const useGradient = gradient && !isSecondary;
    const solid = isSecondary ? '#fff' : theme.extend.colors.primary.DEFAULT;
    const fill0 = useGradient ? 'url(#logo_paint0)' : solid;
    const fill1 = useGradient ? 'url(#logo_paint1)' : solid;

    return (
        <View style={style}>
            <Svg width={width} height={height} viewBox="0 0 223 308" fill="none">
                <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M95.6413 307.298C131.326 297.7 216.621 238.028 221.98 200.05C234.144 113.844 120.592 103.121 99.1102 179.735C116.398 165.168 126.585 154.243 151.918 154.809C220.585 156.347 166.246 250.126 100.334 262.164C86.5368 251.128 50.5141 216.677 43.2162 196.501C33.3948 169.345 43.3663 133.007 100.254 141.535C69.5543 92.2026 -15.5297 121.976 2.4756 194.877C12.9713 237.37 73.0311 284.917 95.6413 307.298Z"
                    fill={fill0}
                />
                <Path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M104.204 122.136C93.7443 95.6901 95.0278 97.3791 103.412 69.3638C109.201 69.5966 112.657 71.3443 118.996 78.822L124.959 42.7449C155.307 63.7723 158.944 81.7693 143.83 119.729C209.56 94.8775 141.787 6.53367 100.334 0C99.9016 13.9646 96.7955 22.8457 91.8171 34.0622C79.3371 62.1763 48.4486 104.451 104.204 122.136Z"
                    fill={fill1}
                />
                {useGradient && (
                    <Defs>
                        <LinearGradient
                            id="logo_paint0"
                            x1={111.445}
                            y1={117.235}
                            x2={111.445}
                            y2={307.298}
                            gradientUnits="userSpaceOnUse"
                        >
                            <Stop stopColor="#DB3C7E" />
                            <Stop offset={1} stopColor="#FBA27A" />
                        </LinearGradient>
                        <LinearGradient
                            id="logo_paint1"
                            x1={121.619}
                            y1={122.136}
                            x2={121.619}
                            y2={0}
                            gradientUnits="userSpaceOnUse"
                        >
                            <Stop stopColor="#DB3C7E" />
                            <Stop offset={0.180392} stopColor="#ED8C6B" />
                            <Stop offset={1} stopColor="#FFDD57" />
                        </LinearGradient>
                    </Defs>
                )}
            </Svg>
            {label && (
                <Text bold className="mt-2 text-xl text-primary text-center">
                    Bless
                </Text>
            )}
        </View>
    );
};
export default Logo;
