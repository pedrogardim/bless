/* @flow */

import * as React from 'react';
import { Animated, Easing, StyleSheet, Dimensions } from 'react-native';

import { distance2D, type Point2D, type Point3D } from './math/utils';
import HexGrid from './math/HexGrid';
import Distorter from './math/Distorter';
import PanView from './components/PanView';
import Bubble from './components/Bubble';
import { AffinityBubble } from '../AffinityBubble';
import { type SortMode } from '../AffinityBubble/AffinityBubble';

const BUBBLE_SIZE = Dimensions.get('window').width * 0.28;
const BUBBLE_DISTANCE = BUBBLE_SIZE * 1.1;
const SPHERE_RADIUS = BUBBLE_SIZE * 5;

type BubbleInfo<T> = {
  element?: Bubble;
  position: Point3D;
  data: T;
  index: number;
};

type DefaultProps = {
  initialFocus: boolean;
  focusZoomScale: number;
};

export type Props<T> = DefaultProps & {
  data: Array<T>;
  onItemFocus?: (item: T, index: number) => void;
  onItemPress?: (item: T, index: number) => void;
  onItemBlur?: () => void;
  className?: string;
  style?: any[];
  statusMode: SortMode;
};

class BubbleView<T> extends React.Component<Props<T>, void> {
  props: Props<T>;

  bubbles: Array<BubbleInfo<T>> = [];

  width: number = 0;

  height: number = 0;

  distort: (arg: Point3D) => Point3D = _ => _;

  pan: Point2D = { x: 0, y: 0 };

  // focusedBubble?: BubbleInfo<T> = null;
  focusedBubble: any;

  zoomProgressAnim: Animated.Value = new Animated.Value(0);

  // from 0 to 1
  zoomProgress: number = 0;

  grid: Object;

  panElement?: PanView;

  animationFrame?: AnimationFrameID;

  animatedValues: Array<Animated.Value> = [];

  static defaultProps = {
    bubbleDistance: 120,
    bubbleSize: 100,
    initialFocus: false,
    sphereRadius: 500,
    focusZoomScale: 1.6,
    onItemFocus: null,
    onItemBlur: null
  };

  constructor(props: Props<T>) {
    super(props);
    this.grid = HexGrid(BUBBLE_DISTANCE / Math.sqrt(3));
  }

  componentDidMount() {
    this.zoomProgressAnim.addListener(({ value }) => {
      this.zoomProgress = value;
      this.requestUpdateNative();
    });
  }

  componentWillUnmount() {
    this.zoomProgressAnim.removeAllListeners();
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    this.animatedValues.forEach(animatedValue => {
      animatedValue.removeAllListeners();
    });
  }

  shouldComponentUpdate(nextProps: Props<T>) {
    // TODO handle rerender properly for BubbleView
    return false;
  }

  get center(): Point2D {
    return {
      x: this.width / 2,
      y: this.height / 2
    };
  }

  findNearestBubble(x: number, y: number) {
    const offset = { x, y };

    let nearest = null;
    this.bubbles.forEach(({ position }) => {
      if (
        nearest === null ||
        distance2D(offset, position) < distance2D(offset, nearest)
      ) {
        nearest = position;
      }
    });
    return nearest || { x: 0, y: 0 };
  }

  requestUpdateNative() {
    // drop frame if there's already an animation frame
    if (this.animationFrame) {
      return;
    }
    this.animationFrame = requestAnimationFrame(() => {
      this.animationFrame = null;
      this.updateNative();
    });
  }

  updateNative() {
    const zoom = 1 + this.zoomProgress * (this.props.focusZoomScale - 1);
    this.distort = Distorter(
      SPHERE_RADIUS * zoom,
      this.width,
      this.height,
      zoom
    );
    this.bubbles.forEach(_ => this.updateBubbleNative(_));
  }

  updateBubbleNative(bubbleInfo: BubbleInfo<T>) {
    const { x, y, z } = this.distort({
      x: bubbleInfo.position.x + this.pan.x,
      y: bubbleInfo.position.y + this.pan.y,
      z: bubbleInfo.position.z
    });
    const blurredStrength = Math.min(
      1,
      distance2D({ x, y }, { x: 0, y: 0 }) / BUBBLE_DISTANCE
    );
    const blurredOpacity = 1 - this.zoomProgress * blurredStrength * 0.8;
    if (bubbleInfo.element) {
      bubbleInfo.element.setPosition(
        {
          x: x + this.center.x,
          y: y + this.center.y,
          z
        },
        blurredOpacity
      );
    }
  }

  initializeAnimation() {
    this.startEnterAnimations();
    if (this.props.initialFocus && this.bubbles.length > 0) {
      this.enterFocus(this.bubbles[0]);
    }
  }

  startEnterAnimations() {
    Animated.stagger(
      100,
      this.bubbles.map((bubbleInfo: BubbleInfo<T>) => {
        const position = bubbleInfo.position;
        const progress = new Animated.Value(0);
        progress.addListener(({ value }) => {
          position.z = value * BUBBLE_SIZE;
          this.updateBubbleNative(bubbleInfo);
        });
        this.animatedValues.push(progress);
        return Animated.timing(progress, {
          toValue: 1,
          duration: 600,
          easing: Easing.out(Easing.quad),
          useNativeDriver: false
        });
      })
    ).start(() => {
      // clear listeners
      this.animatedValues.forEach(animatedValue => {
        animatedValue.removeAllListeners();
      });
    });
  }

  enterFocus(bubble: BubbleInfo<T>) {
    if (!this.focusedBubble) {
      this.zoomProgressAnim.stopAnimation(() => {
        Animated.spring(this.zoomProgressAnim, {
          toValue: 1,
          useNativeDriver: false
        }).start(({ finished }) => {
          if (
            finished &&
            this.props.onItemFocus &&
            this.focusedBubble === bubble
          ) {
            this.props.onItemFocus(bubble.data, bubble.index);
          }
        });
      });
      this.focusedBubble = bubble;
    } else if (this.focusedBubble !== bubble) {
      if (this.props.onItemFocus) {
        this.props.onItemFocus(bubble.data, bubble.index);
      }
      this.focusedBubble = bubble;
    }
  }

  exitFocus() {
    if (this.focusedBubble) {
      this.zoomProgressAnim.stopAnimation(() => {
        Animated.spring(this.zoomProgressAnim, {
          toValue: 0,
          useNativeDriver: false
        }).start();
      });
      if (this.props.onItemBlur) {
        this.props.onItemBlur();
      }
    }
    this.focusedBubble = null;
  }

  onLayout = (event: any) => {
    this.width = event.nativeEvent.layout.width;
    this.height = event.nativeEvent.layout.height;
    this.distort = Distorter(SPHERE_RADIUS, this.width, this.height, 1);
    this.requestUpdateNative();
    this.initializeAnimation();
  };

  onPan = (x: number, y: number, dragging: boolean) => {
    this.pan = { x, y };
    if (dragging) {
      this.exitFocus();
    }
    this.requestUpdateNative();
  };

  onPanViewPress = () => {
    this.exitFocus();
  };

  findSnapPoint = (x: number, y: number) => this.findNearestBubble(x, y);

  onBubblePress = (index: number) => {
    const bubble = this.bubbles[index];
    const invertedPan = {
      x: -this.pan.x,
      y: -this.pan.y
    };

    if (this.props.onItemPress && this.focusedBubble?.index === index) {
      this.props.onItemPress(this.focusedBubble.data, index);
    }
    // pan to bubble position
    if (distance2D(invertedPan, bubble.position) > 10 && this.panElement) {
      this.panElement.setPan(bubble.position.x, bubble.position.y);
    }
    // focus on bubble
    this.enterFocus(bubble);
  };

  renderBubble(coord: Point2D, item: T, index: number) {
    const position = {
      x: coord.x,
      y: coord.y,
      z: 0
    };
    return (
      <Bubble
        ref={element => {
          this.bubbles[index] = {
            element,
            position,
            data: item,
            index
          };
        }}
        key={index}
        initialPosition={{ x: 0, y: 0, z: 0 }}
        onPress={() => {
          this.onBubblePress(index);
        }}
      >
        <AffinityBubble
          item={item}
          index={index}
          statusMode={this.props.statusMode}
        />
      </Bubble>
    );
  }

  render() {
    const bubbles = this.grid
      .coords(this.props.data.length)
      .map((coord, index) =>
        this.renderBubble(coord, this.props.data[index], index)
      );

    return (
      <PanView
        ref={element => {
          this.panElement = element;
        }}
        style={[styles.container, ...this.props.style]}
        onLayout={this.onLayout}
        onPan={this.onPan}
        onPress={this.onPanViewPress}
        findSnapPoint={this.findSnapPoint}
      >
        {bubbles}
      </PanView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignSelf: 'stretch'
  }
});

export default BubbleView;
