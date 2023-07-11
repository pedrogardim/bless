import * as React from 'react';
import Svg, { Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { theme } from '../../../../stailwind.config';

export interface UserBadgeProps {
  variant?: 'gold';
  width?: number;
  height?: number;
  style?: object[];
  className?: string;
}

const UserBadge: React.FC<UserBadgeProps> = ({
  variant = 'gold',
  width = 22,
  height = 28,
  style,
}) => {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 22 28"
      fill="none"
      style={style}
    >
      <Path
        fill="url(#a)"
        d="M19 2a2.667 2.667 0 0 1 2.667 2.667c0 1.08-.667 2-1.56 2.426l-2.44 8.44V22H4.333v-6.467l-2.44-8.44C1 6.667.333 5.747.333 4.667a2.667 2.667 0 1 1 5.334 0c0 .666-.24 1.266-.667 1.733l3.733 4.067.707-4.974a2.667 2.667 0 1 1 3.12 0l.707 4.974 3.693-4.08a2.667 2.667 0 0 1 .154-3.606c.5-.5 1.179-.78 1.886-.78ZM1.667 24.667h18.666v2.666H1.667v-2.666Z"
      />
      <Defs>
        <LinearGradient
          id="a"
          x1={11}
          x2={11}
          y1={0.667}
          y2={27.333}
          gradientUnits="userSpaceOnUse"
        >
          <Stop stopColor="#FFE870" />
          <Stop offset={1} stopColor="#A88D00" />
        </LinearGradient>
      </Defs>
    </Svg>
  );
};
export default UserBadge;
