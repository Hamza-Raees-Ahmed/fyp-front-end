import { router } from "expo-router";
import React, { useState } from "react";
import axios, { AxiosError } from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { API } from "../services/api";

export default function HomeScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");

  // ✅ EMAIL VALIDATION
  const validateEmail = (text: string) => {
    setEmail(text);
    const regex = /\S+@\S+\.\S+/;

    if (text.length > 0 && !regex.test(text)) {
      setEmailError("Invalid email syntax");
    } else {
      setEmailError("");
    }
  };

  // 🚀 LOGIN FUNCTION
  // const handleLogin = async () => {
  //   if (!email || !password) {
  //     Alert.alert("Error", "Please enter email and password");
  //     return;
  //   }

  //   if (emailError) {
  //     Alert.alert("Error", "Please enter valid email");
  //     return;
  //   }

  //   try {
  //     const response = await axios.post(`${API}/auth/login`, {
  //       email,
  //       password,
  //     });

  //     console.log("Login Success:---------", response.data.username);
  //     // console.log("LOGIN RESPONSE:", response.data.id);


  //     const username = response.data.username; // "Welcome hussain"
  //     // const username = message?.split(" ")[0] || response.data.email;
  //  if (!username) {
  //     Alert.alert("Error", "User not found");
  //     return;
  //   }
  //     // router.replace("/welcome");
  //     // router.replace(`/welcome?userId=${userId}`);
  //     // if (!userId) {
  //     //   Alert.alert("Error", "User ID not found in response");
  //     //   return;
  //     // }

  //     // ✅ clear fields
  //     setEmail("");
  //     setPassword("");

  // router.replace({
  //     pathname: "/welcome",
  //     params: { username: String(username) },
  //   });



  //   } catch (error) {
  //     const err = error as AxiosError;

  //     console.log("Login Error:", err.response?.data || err.message);

  //     Alert.alert(
  //       "Login Failed",
  //       (err.response?.data as any)?.detail || "Invalid credentials"
  //     );
  //   }
  // };
  // const handleLogin = async () => {
  //   if (!email || !password) {
  //     Alert.alert("Error", "Please enter email and password");
  //     return;
  //   }

  //   if (emailError) {
  //     Alert.alert("Error", "Please enter valid email");
  //     return;
  //   }

  //   try {
  //     const response = await axios.post(`${API}/auth/login`, {
  //       email,
  //       password,
  //     });

  //     console.log("LOGIN RESPONSE:", response.data);

  //     // ✅ Correct extraction (IMPORTANT)
  //     const user = response.data.user;

  //     if (!user || !user.id) {
  //       Alert.alert("Error", "User not found in response");
  //       return;
  //     }

  //     // ✅ Save in AsyncStorage
  //     // await AsyncStorage.setItem("userId", String(user.id));
  //     // await AsyncStorage.setItem("username", user.username);

  //     // ✅ clear fields
  //     setEmail("");
  //     setPassword("");


  //     // router.replace("/welcome");

  //     // ✅ Navigate with params (optional but good)
  //     // router.replace({
  //     //   pathname: "/welcome",
  //     //   params: {
  //     //     username: user.username,
  //     //     userId: String(user.id),
  //     //   },
  //     // });
  //     router.replace({
  //       pathname: "/welcome",
  //         params: {
  //         username: user.username,
  //         userId: String(user.id),
  //       }
  //       // params: { username: String(username) },
  //     });

  //   } catch (error) {
  //     const err = error as AxiosError;

  //     console.log("Login Error:", err.response?.data || err.message);

  //     Alert.alert(
  //       "Login Failed",
  //       (err.response?.data as any)?.detail || "Invalid credentials"
  //     );
  //   }
  // };
  const handleLogin = async () => {
    try {
      console.log("STEP 1: Start");

      const response = await axios.post(`${API}/auth/login`, {
        email,
        password,
      });

      console.log("STEP 2: API DONE", response.data);

      const username = response.data.username;
      const userId = response.data.id;
      console.log(username, "userrrrrrrrrrrrr")
      console.log(userId, "userrrrrrrrrrrrr iddddddddd")

      // if (!user?.id) {
      //   // console.log("STEP 3: User missing");
      //   Alert.alert("Error", "User not found");
      //   return;
      // }

      console.log("STEP 4: Saving storage");
      if (Platform.OS !== "web") {
        await AsyncStorage.setItem("userId", String(userId));
        await AsyncStorage.setItem("username", username);
      }

      await AsyncStorage.setItem("userId", String(userId));
      await AsyncStorage.setItem("username", username);

      console.log("STEP 5: Navigating");

      router.replace({
        pathname: "/welcome",
        params: {
          username: String(username),
          userId: String(userId),
        },
      });

      console.log("STEP 6: DONE");

    } catch (err) {
      console.log("ERROR:", err);
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>
          AI Powered{"\n"}Solar Energy{"\n"}Optimizer
        </Text>

        <Image
          source={require("../assets/images/login.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* CARD */}
      <View style={styles.card}>
        <Text style={styles.loginText}>Login to Continue!</Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="Enter Email"
          style={[styles.input, emailError ? styles.inputError : null]}
          value={email}
          onChangeText={validateEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {emailError ? (
          <Text style={styles.errorText}>{emailError}</Text>
        ) : null}

        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
        <Text style={styles.signup}>
          Don’t have an account?{" "}
          <Text
            style={styles.signupLink}
            onPress={() => router.replace("/signup")}
          >
            Sign up
          </Text>
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7ED321",
  },
  header: {
    height: "35%",
    paddingTop: 70,
    paddingHorizontal: 24,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    lineHeight: 34,
    width: "65%",
  },
  image: {
    position: "absolute",
    right: -28,
    bottom: -90,
    width: 260,
    height: 260,
    transform: [{ scale: 1.2 }],
    zIndex: 10,
  },
  card: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    paddingHorizontal: 24,
    paddingTop: 140,
  },
  loginText: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
    color: "#000",
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: "#7ED321",
    borderRadius: 30,
    paddingHorizontal: 18,
    marginBottom: 18,
    backgroundColor: "#FFF",
  },
  inputError: {
    borderColor: "#FF3B30",
  },
  errorText: {
    color: "#FF3B30",
    fontSize: 12,
    marginTop: -15,
    marginBottom: 10,
    marginLeft: 15,
  },
  signup: {
    textAlign: "center",
    fontSize: 12,
    color: "#777",
    marginTop: 5,
  },
  signupLink: {
    color: "#7ED321",
    fontWeight: "600",
  },
  button: {
    marginTop: 30,
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 12,
    paddingHorizontal: 45,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: {
    fontWeight: "700",
    fontSize: 14,
    color: "#000",
  },
});


// claude code
// import { router } from "expo-router";
// import React, { useState } from "react";
// import axios, { AxiosError } from "axios";
// import {
//   Alert,
//   Image,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { API } from "../services/api";

// export default function HomeScreen() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [emailError, setEmailError] = useState("");

//   // ✅ EMAIL VALIDATION
//   const validateEmail = (text: string) => {
//     setEmail(text);
//     const regex = /\S+@\S+\.\S+/;
//     if (text.length > 0 && !regex.test(text)) {
//       setEmailError("Invalid email syntax");
//     } else {
//       setEmailError("");
//     }
//   };

//   // 🚀 LOGIN FUNCTION
//   const handleLogin = async () => {
//     if (!email || !password) {
//       Alert.alert("Error", "Please enter email and password");
//       return;
//     }

//     if (emailError) {
//       Alert.alert("Error", "Please enter valid email");
//       return;
//     }

//     try {
//       const response = await axios.post(`${API}/auth/login`, {
//         email,
//         password,
//       });

//       console.log("Login Success:", response.data);

//       // ✅ DIRECTLY username lo backend se
//       const username = response.data.username;

//       if (!username) {
//         Alert.alert("Error", "Username not found");
//         return;
//       }

//       // ✅ Fields clear karo
//       setEmail("");
//       setPassword("");

//       // ✅ Welcome screen pe username bhejo
//       router.replace({
//         pathname: "/welcome",
//         params: { username: String(username) },
//       });

//     } catch (error) {
//       const err = error as AxiosError;
//       console.log("Login Error:", err.response?.data || err.message);
//       Alert.alert(
//         "Login Failed",
//         (err.response?.data as any)?.detail || "Invalid credentials"
//       );
//     }
//   };

//   return (
//     <View style={styles.container}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         <Text style={styles.title}>
//           AI Powered{"\n"}Solar Energy{"\n"}Optimizer
//         </Text>

//         <Image
//           source={require("../assets/images/login.png")}
//           style={styles.image}
//           resizeMode="contain"
//         />
//       </View>

//       {/* CARD */}
//       <View style={styles.card}>
//         <Text style={styles.loginText}>Login to Continue!</Text>

//         <Text style={styles.label}>Email</Text>
//         <TextInput
//           placeholder="Enter Email"
//           style={[styles.input, emailError ? styles.inputError : null]}
//           value={email}
//           onChangeText={validateEmail}
//           keyboardType="email-address"
//           autoCapitalize="none"
//         />

//         {emailError ? (
//           <Text style={styles.errorText}>{emailError}</Text>
//         ) : null}

//         <Text style={styles.label}>Password</Text>
//         <TextInput
//           placeholder="Enter password"
//           secureTextEntry
//           style={styles.input}
//           value={password}
//           onChangeText={setPassword}
//         />

//         <Text style={styles.signup}>
//           Don't have an account?{" "}
//           <Text
//             style={styles.signupLink}
//             onPress={() => router.replace("/signup")}
//           >
//             Sign up
//           </Text>
//         </Text>

//         <TouchableOpacity style={styles.button} onPress={handleLogin}>
//           <Text style={styles.buttonText}>Login</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#7ED321",
//   },
//   header: {
//     height: "35%",
//     paddingTop: 70,
//     paddingHorizontal: 24,
//   },
//   title: {
//     color: "#FFFFFF",
//     fontSize: 28,
//     fontWeight: "800",
//     lineHeight: 34,
//     width: "65%",
//   },
//   image: {
//     position: "absolute",
//     right: -28,
//     bottom: -90,
//     width: 260,
//     height: 260,
//     transform: [{ scale: 1.2 }],
//     zIndex: 10,
//   },
//   card: {
//     flex: 1,
//     backgroundColor: "#F7F7F7",
//     borderTopLeftRadius: 35,
//     borderTopRightRadius: 35,
//     paddingHorizontal: 24,
//     paddingTop: 140,
//   },
//   loginText: {
//     textAlign: "center",
//     fontSize: 20,
//     fontWeight: "700",
//     marginBottom: 25,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: "700",
//     marginBottom: 6,
//     color: "#000",
//   },
//   input: {
//     height: 45,
//     borderWidth: 1,
//     borderColor: "#7ED321",
//     borderRadius: 30,
//     paddingHorizontal: 18,
//     marginBottom: 18,
//     backgroundColor: "#FFF",
//   },
//   inputError: {
//     borderColor: "#FF3B30",
//   },
//   errorText: {
//     color: "#FF3B30",
//     fontSize: 12,
//     marginTop: -15,
//     marginBottom: 10,
//     marginLeft: 15,
//   },
//   signup: {
//     textAlign: "center",
//     fontSize: 12,
//     color: "#777",
//     marginTop: 5,
//   },
//   signupLink: {
//     color: "#7ED321",
//     fontWeight: "600",
//   },
//   button: {
//     marginTop: 30,
//     alignSelf: "center",
//     backgroundColor: "#FFFFFF",
//     paddingVertical: 12,
//     paddingHorizontal: 45,
//     borderRadius: 30,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.2,
//     shadowRadius: 6,
//     elevation: 6,
//   },
//   buttonText: {
//     fontWeight: "700",
//     fontSize: 14,
//     color: "#000",
//   },
// });