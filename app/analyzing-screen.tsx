// import { LinearGradient } from "expo-linear-gradient";
// import React, { useEffect, useRef } from "react";
// import { router, useLocalSearchParams } from "expo-router";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import {
//   Animated,
//   Easing,
//   SafeAreaView,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";

// import { useRouter } from "expo-router"; // ✅ ADDED

// // Number of animated bars
// const BAR_COUNT = 5;

// export default function AnalyzingScreen() {
//     const { payload } = useLocalSearchParams();

//   const router = useRouter(); // ✅ ADDED

//   // Create animated values for each bar
//   const animations = useRef(
//     Array.from({ length: BAR_COUNT }, () => new Animated.Value(0)),
//   ).current;

//   useEffect(() => {
//     // Create looping staggered animation
//     const loopAnimation = () => {
//       const sequences = animations.map((anim, index) =>
//         Animated.sequence([
//           Animated.delay(index * 120), // stagger effect
//           Animated.timing(anim, {
//             toValue: 1,
//             duration: 400,
//             easing: Easing.ease,
//             useNativeDriver: true,
//           }),
//           Animated.timing(anim, {
//             toValue: 0,
//             duration: 400,
//             easing: Easing.ease,
//             useNativeDriver: true,
//           }),
//         ]),
//       );

//       Animated.loop(Animated.parallel(sequences)).start();
//     };

//     loopAnimation();
//   }, []);

//   // ✅ ADDED: Auto navigate after 3 seconds
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       router.replace("/solarestimate"); // removes this screen from stack
//     }, 3000);

//     return () => clearTimeout(timer); // cleanup
//   }, []);

//   return (
//     <LinearGradient colors={["#A7F3D0", "#059669"]} style={styles.container}>
//       <SafeAreaView style={styles.safeArea}>
//         <View style={styles.centerContent}>
//           {/* TEXT */}
//           <Text style={styles.title}>Analyzing your data</Text>

//           {/* CUSTOM LOADER */}
//           <View style={styles.loaderContainer}>
//             {animations.map((anim, index) => {
//               const animatedStyle = {
//                 transform: [
//                   {
//                     scaleY: anim.interpolate({
//                       inputRange: [0, 1],
//                       outputRange: [0.4, 1.4],
//                     }),
//                   },
//                 ],
//                 opacity: anim.interpolate({
//                   inputRange: [0, 1],
//                   outputRange: [0.5, 1],
//                 }),
//               };

//               return (
//                 <Animated.View
//                   key={index}
//                   style={[styles.bar, animatedStyle]}
//                 />
//               );
//             })}
//           </View>
//         </View>
//       </SafeAreaView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },

//   safeArea: {
//     flex: 1,
//   },

//   centerContent: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   title: {
//     color: "#FFFFFF",
//     fontSize: 18,
//     fontWeight: "600",
//     marginBottom: 20,
//   },

//   loaderContainer: {
//     flexDirection: "row",
//     alignItems: "flex-end",
//     gap: 6,
//   },

//   bar: {
//     width: 6,
//     height: 30,
//     backgroundColor: "#FFFFFF",
//     borderRadius: 3,
//   },
// });


// kam ka code 
// import { LinearGradient } from "expo-linear-gradient";
// import React, { useEffect, useRef } from "react";
// import { router, useLocalSearchParams } from "expo-router";
// import {
//   Animated,
//   Easing,
//   SafeAreaView,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";

// const BAR_COUNT = 5;

// export default function AnalyzingScreen() {
//   // const {  result } = useLocalSearchParams();
//   const { data } = useLocalSearchParams();

//   console.log(data, "result______________")
//   const result = data ? JSON.parse(data) : null;

//   console.log("ESTIMATE RESULT:", result);
//   console.log("ALL PARAMS:", useLocalSearchParams());

//   const animations = useRef(
//     Array.from({ length: BAR_COUNT }, () => new Animated.Value(0)),
//   ).current;

//   useEffect(() => {
//     const sequences = animations.map((anim, index) =>
//       Animated.sequence([
//         Animated.delay(index * 120),
//         Animated.timing(anim, {
//           toValue: 1,
//           duration: 400,
//           easing: Easing.ease,
//           useNativeDriver: true,
//         }),
//         Animated.timing(anim, {
//           toValue: 0,
//           duration: 400,
//           easing: Easing.ease,
//           useNativeDriver: true,
//         }),
//       ]),
//     );

//     Animated.loop(Animated.parallel(sequences)).start();
//   }, []);

//   // ✅ FIXED: pass result forward
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       router.replace({
//         pathname: "/solarestimate",
//         params: {
//           data: data,
//         },
//       });
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <LinearGradient colors={["#A7F3D0", "#059669"]} style={styles.container}>
//       <SafeAreaView style={styles.safeArea}>
//         <View style={styles.centerContent}>
//           <Text style={styles.title}>Analyzing your data...</Text>

//           <View style={styles.loaderContainer}>
//             {animations.map((anim, index) => (
//               <Animated.View
//                 key={index}
//                 style={[
//                   styles.bar,
//                   {
//                     transform: [
//                       {
//                         scaleY: anim.interpolate({
//                           inputRange: [0, 1],
//                           outputRange: [0.4, 1.4],
//                         }),
//                       },
//                     ],
//                     opacity: anim.interpolate({
//                       inputRange: [0, 1],
//                       outputRange: [0.5, 1],
//                     }),
//                   },
//                 ]}
//               />
//             ))}
//           </View>
//         </View>
//       </SafeAreaView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },
//   safeArea: { flex: 1 },
//   centerContent: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   title: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "600",
//     marginBottom: 20,
//   },
//   loaderContainer: {
//     flexDirection: "row",
//     alignItems: "flex-end",
//     gap: 6,
//   },
//   bar: {
//     width: 6,
//     height: 30,
//     backgroundColor: "#fff",
//     borderRadius: 3,
//   },
// });


import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useRef } from "react";
import { router, useLocalSearchParams } from "expo-router";
import {
  Animated,
  Easing,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const BAR_COUNT = 5;

export default function AnalyzingScreen() {
  const { result } = useLocalSearchParams();

  const animations = useRef(
    Array.from({ length: BAR_COUNT }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    const sequences = animations.map((anim, index) =>
      Animated.sequence([
        Animated.delay(index * 120),
        Animated.timing(anim, {
          toValue: 1,
          duration: 400,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration: 400,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.loop(Animated.parallel(sequences)).start();
  }, []);

  // ⏳ delay + forward data
  useEffect(() => {
  const timer = setTimeout(() => {
    router.replace("/solarestimate");
  }, 5000);

  return () => clearTimeout(timer);
}, []);

  return (
    <LinearGradient colors={["#A7F3D0", "#059669"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centerContent}>
          <Text style={styles.title}>Analyzing your data...</Text>

          <View style={styles.loaderContainer}>
            {animations.map((anim, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.bar,
                  {
                    transform: [
                      {
                        scaleY: anim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.4, 1.4],
                        }),
                      },
                    ],
                  },
                ]}
              />
            ))}
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 20,
  },
  loaderContainer: {
    flexDirection: "row",
    gap: 6,
  },
  bar: {
    width: 6,
    height: 30,
    backgroundColor: "#fff",
    borderRadius: 3,
  },
});
