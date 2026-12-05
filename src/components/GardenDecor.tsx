
import { useEffect, useRef } from "react";
import {
    Animated,
    Easing,
    StyleSheet,
    View,
} from "react-native";

function FloatingItem({
  emoji,
  delay = 0,
  size = 28,
}: {
  emoji: string;
  delay?: number;
  size?: number;
}) {
  const float = useRef(new Animated.Value(0)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const floating = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(float, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    const rotating = Animated.loop(
      Animated.sequence([
        Animated.timing(rotate, {
          toValue: 1,
          duration: 2200,
          useNativeDriver: true,
        }),
        Animated.timing(rotate, {
          toValue: -1,
          duration: 2200,
          useNativeDriver: true,
        }),
        Animated.timing(rotate, {
          toValue: 0,
          duration: 2200,
          useNativeDriver: true,
        }),
      ])
    );

    floating.start();
    rotating.start();

    return () => {
      floating.stop();
      rotating.stop();
    };
  }, [delay, float, rotate]);

  const translateY = float.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  const rotation = rotate.interpolate({
    inputRange: [-1, 1],
    outputRange: ["-12deg", "12deg"],
  });

  return (
    <Animated.Text
      style={{
        fontSize: size,
        transform: [
          { translateY },
          { rotate: rotation },
        ],
      }}
    >
      {emoji}
    </Animated.Text>
  );
}

export default function GardenDecor() {
  return (
    <View pointerEvents="none" style={styles.container}>
      <View style={styles.topLeft}>
        <FloatingItem emoji="🌸" delay={0} size={30} />
        <FloatingItem emoji="🍓" delay={400} size={25} />
      </View>

      <View style={styles.topRight}>
        <FloatingItem emoji="🌷" delay={700} size={29} />
      </View>

      <View style={styles.bottomLeft}>
        <FloatingItem emoji="🌼" delay={300} size={27} />
      </View>

      <View style={styles.bottomRight}>
        <FloatingItem emoji="🍓" delay={600} size={29} />
        <FloatingItem emoji="🌸" delay={900} size={25} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    zIndex: 0,
  },
  topLeft: {
    position: "absolute",
    top: 18,
    left: 18,
    flexDirection: "row",
    gap: 8,
  },
  topRight: {
    position: "absolute",
    top: 20,
    right: 20,
  },
  bottomLeft: {
    position: "absolute",
    bottom: 25,
    left: 20,
  },
  bottomRight: {
    position: "absolute",
    bottom: 25,
    right: 20,
    flexDirection: "row",
    gap: 8,
  },
});
