// //og
// import { useState } from "react";
// import {
//   Modal,
//   Pressable,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// import { useRouter } from "expo-router";

// export default function InstallSolar() {
//   const router = useRouter();

//   const [consumption, setConsumption] = useState("");
//   const [location, setLocation] = useState("");
//   const [solarHours, setSolarHours] = useState("");
//   const [billOffset, setBillOffset] = useState("");
//   const [envFactor, setEnvFactor] = useState("");

//   const [unit, setUnit] = useState("Units/month");
//   const [open, setOpen] = useState(false);

//   const options = [];

//   const selectUnit = (value: string) => {
//     setUnit(value);
//     setOpen(false);
//   };

//   return (
//     <View style={styles.screen}>
//       {/* MAIN CARD */}
//       <View style={styles.card}>
//         {/* TITLE CONTAINER (Figma style section) */}
//         <View style={styles.headerBox}>
//           <Text style={styles.title}>
//             Please fill out the following information
//           </Text>
//         </View>

//         {/* INPUT SECTION */}
//         <Text style={styles.label}>Electricity consumption</Text>
//         <View style={styles.row}>
//           <TextInput
//             style={[styles.input, { flex: 1 }]}
//             placeholder="8990"
//             placeholderTextColor="#9CA3AF"
//             keyboardType="numeric"
//             value={consumption}
//             onChangeText={setConsumption}
//           />

//           <TouchableOpacity
//             style={styles.unitButton}
//             onPress={() => setOpen(true)}
//           >
//             <Text style={styles.unitText}>{unit}</Text>
//             <Text style={styles.arrow}></Text>
//           </TouchableOpacity>
//         </View>

//         <Text style={styles.label}>Your location</Text>
//         <TextInput
//           style={styles.input}
//           placeholder="Karachi"
//           placeholderTextColor="#9CA3AF"
//           value={location}
//           onChangeText={setLocation}
//         />

//         <Text style={styles.label}>Solar hours per day</Text>
//         <View style={styles.row}>
//           <TextInput
//             style={[styles.input, { flex: 1 }]}
//             placeholder="5"
//             placeholderTextColor="#9CA3AF"
//             keyboardType="numeric"
//             value={solarHours}
//             onChangeText={setSolarHours}
//           />
//           <Text style={styles.suffix}>hrs/day</Text>
//         </View>

//         <Text style={styles.label}>Bill offset percentage</Text>
//         <View style={styles.row}>
//           <TextInput
//             style={[styles.input, { flex: 1 }]}
//             placeholder="80"
//             placeholderTextColor="#9CA3AF"
//             keyboardType="numeric"
//             value={billOffset}
//             onChangeText={setBillOffset}
//           />
//           <Text style={styles.suffix}>%</Text>
//         </View>

//         <Text style={styles.label}>Environmental factor</Text>
//         <View style={styles.row}>
//           <TextInput
//             style={[styles.input, { flex: 1 }]}
//             placeholder="80"
//             placeholderTextColor="#9CA3AF"
//             keyboardType="numeric"
//             value={envFactor}
//             onChangeText={setEnvFactor}
//           />
//           <Text style={styles.suffix}>%</Text>
//         </View>

//         {/* PROGRESS BAR */}
//         <View style={styles.progressBar}>
//           <View style={styles.progressFill} />
//         </View>

//         {/* BUTTON */}
//         <TouchableOpacity
//           style={styles.button}
//           onPress={() => router.push("/roofinfo")}
//         >
//           <Text style={styles.buttonText}>Next</Text>
//         </TouchableOpacity>
//       </View>

//       {/* DROPDOWN MODAL (unchanged logic) */}
//       {/* <Modal visible={open} transparent animationType="fade">
//         <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
//           <View style={styles.dropdown}>
//             {options.map((item) => (
//               <TouchableOpacity
//                 key={item}
//                 style={styles.option}
//                 onPress={() => selectUnit(item)}
//               >
//                 <Text style={styles.radio}>{unit === item ? "●" : "○"}</Text>
//                 <Text>{item}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </Pressable>
//       </Modal> */}
//     </View>
//   );
// }

// /* ================= STYLES ================= */

// const styles = StyleSheet.create({
//   // SCREEN BACKGROUND (Figma light gray)
//   screen: {
//     flex: 1,
//     backgroundColor: "#F7F8FA",
//     padding: 16,
//   },

//   // MAIN CARD (this is the missing Figma structure)
//   card: {
//     backgroundColor: "#fff",
//     borderRadius: 16,
//     padding: 16,
//   },

//   // HEADER BOX (your "title container")
//   headerBox: {
//     backgroundColor: "#F3F4F6",
//     padding: 14,
//     borderRadius: 12,
//     marginBottom: 15,
//   },

//   title: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#111827",
//   },

//   label: {
//     fontSize: 13,
//     marginTop: 15,
//     marginBottom: 5,
//     color: "#374151",
//   },

//   input: {
//     backgroundColor: "#F1F1F1",
//     padding: 12,
//     borderRadius: 10,
//   },

//   row: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 10,
//   },

//   suffix: {
//     fontSize: 13,
//     color: "#555",
//   },

//   progressBar: {
//     marginTop: 25,
//     height: 6,
//     backgroundColor: "#E5E7EB",
//     borderRadius: 10,
//     overflow: "hidden",
//   },

//   progressFill: {
//     width: "40%",
//     height: "100%",
//     backgroundColor: "#22C55E",
//   },

//   button: {
//     marginTop: 20,
//     backgroundColor: "#111827",
//     padding: 14,
//     borderRadius: 12,
//     alignItems: "center",
//   },

//   buttonText: {
//     color: "#fff",
//     fontWeight: "600",
//   },

//   unitButton: {
//     backgroundColor: "#111827",
//     flexDirection: "row",
//     padding: 10,
//     borderRadius: 10,
//   },

//   unitText: { color: "#fff" },
//   arrow: { color: "#fff" },

//   overlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.4)",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   dropdown: {
//     width: "70%",
//     backgroundColor: "#fff",
//     borderRadius: 15,
//     padding: 15,
//   },

//   option: {
//     flexDirection: "row",
//     paddingVertical: 10,
//   },

//   radio: {
//     marginRight: 10,
//   },
// });
import { router } from "expo-router";
import React, { useState } from "react";
import axios from "axios";
import { API } from "../services/api";
import { useLocalSearchParams } from "expo-router";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function InputScreen() {
  const { userId } = useLocalSearchParams();

  const [location] = useState("Karachi");
  const [consumption, setConsumption] = useState("");
  const [solarHours, setSolarHours] = useState("");
  const [billOffset, setBillOffset] = useState("");
  const [envFactor, setEnvFactor] = useState("");
  const [unit] = useState("Units/month");

  // States from RoofInfo integration
  // Defaulting to the first options and tracking user interaction
  const [panelType, setPanelType] = useState("Residential");
  const [isPanelTypeSelected, setIsPanelTypeSelected] = useState(false);

  const [powerOutput, setPowerOutput] = useState("550");
  const [powerUnit] = useState("W");

  const [orientation, setOrientation] = useState("South");
  const [isOrientationSelected, setIsOrientationSelected] = useState(false);

  const [panelOrientation] = useState("Tilt");

  const orientationOptions = [
    { label: "South", value: "South" },
    { label: "North", value: "North" },
    { label: "East", value: "East" },
    { label: "West", value: "West" },
  ];

  const panelTypeOptions = [
    { label: "Residential", value: "Residential" },

  ];

  // const handleSubmit = async () => {
  //   try {
  //     if (!consumption || !solarHours || !orientation) {
  //       alert("Please fill required fields");
  //       return;
  //     }
  //     const payload = {
  //       user_id: Number(userId),
  //       monthly_units: Number(consumption),
  //       orientation: orientation.toLowerCase(),
  //       roof_area: null, // optional
  //     };

  //     console.log("ESTIMATE REQUEST:", payload);

  //     const res = await axios.post(`${API}/solar/estimate`, payload);

  //     console.log("ESTIMATE RESPONSE:", res.data);

  //     // next screen pe result bhejo
  //     router.push({
  //       pathname: "/solarestimate",
  //       params: { data: JSON.stringify(res.data) },
  //     });

  //   } catch (error: any) {
  //     console.log("ESTIMATE ERROR:", error.response?.data || error.message);
  //     alert("Estimate failed");
  //   }
  // };



  // sahi ha code 
  // const handleSubmit = async () => {
  //   try {
    
  //     if (!consumption || !solarHours || !orientation) {
  //       alert("Please fill required fields");
  //       return;
  //     }
  //     router.push("/analyzing-screen");


  //     // console.log("🚀 SENDING PAYLOAD:", payload);
  //     const userId = await AsyncStorage.getItem("userId");
  //     console.log(userId,"userid get")

  //     const payload = {
  //       user_id: Number(userId),   // 🔥 FIX
  //       monthly_units: Number(consumption),
  //       orientation: orientation.toLowerCase(),
  //       roof_area: null,
  //     };

  //     console.log("ESTIMATE PAYLOAD:", payload);

  //     const res = await axios.post(`${API}/solar/estimate`, payload);


  //     console.log("STORED USER ID:", userId);

  //     // ✅ FULL RESPONSE LOG
  //     console.log("✅ API STATUS:", res.status);
  //     console.log("✅ API HEADERS:", res.headers);
  //     console.log("✅ API DATA RESPONSE:", res.data);

  //     // optional: JSON clean view
  //     console.log("📦 RESULT JSON:", JSON.stringify(res.data, null, 2));

  //     // navigate
  //     router.push({
  //       pathname: "/solarestimate",
  //       params: { data: JSON.stringify(res.data) },
  //     });

  //   } catch (error: any) {
  //     console.log("❌ API FAILED:");
  //     console.log("Message:", error.message);
  //     console.log("Response:", error.response?.data);
  //     console.log("Status:", error.response?.status);
  //     alert("Estimate failed");
  //   }
  // };
  const handleSubmit = async () => {
  try {
    if (!consumption || !solarHours || !orientation) {
      alert("Please fill required fields");
      return;
    }

    // 1️⃣ go to loading screen FIRST
    router.push("/analyzing-screen");

    // 2️⃣ wait 3 seconds (loading effect)
    await new Promise((resolve) => setTimeout(resolve, 5000));

    const userId = await AsyncStorage.getItem("userId");

    console.log(userId, "userid get");

    const payload = {
      user_id: Number(userId),
      monthly_units: Number(consumption),
      orientation: orientation.toLowerCase(),
      roof_area: null,
    };

    console.log("ESTIMATE PAYLOAD:", payload);

    // 3️⃣ API CALL AFTER DELAY
    const res = await axios.post(`${API}/solar/estimate`, payload);

    console.log("API RESPONSE:", res.data);

    // 4️⃣ MOVE TO RESULT SCREEN
    router.replace({
      pathname: "/solarestimate",
      // params: {
      //   data: JSON.stringify(res.data),
      // },
    });

  } catch (error: any) {
    console.log("❌ API FAILED:", error.response?.data || error.message);
    alert("Estimate failed");
  }
};

  // Modal States
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [dropdownTarget, setDropdownTarget] = useState<
    "panelType" | "orientation" | null
  >(null);

  const handleIntegerInput = (text: string, setter: any) => {
    const cleaned = text.replace(/[^0-9]/g, "");
    setter(cleaned);
  };

  const handleDecimalInput = (text: string, setter: any) => {
    let cleaned = text.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    if (parts.length > 2) cleaned = parts[0] + "." + parts.slice(1).join("");
    if (cleaned === ".") cleaned = "";
    setter(cleaned);
  };

  const openDropdown = (target: "panelType" | "orientation") => {
    setDropdownTarget(target);
    setDropdownVisible(true);
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: 50 }}
    >
      <View style={styles.card}>
        <Text style={styles.header}>
          Please fill out the following information
        </Text>
        <View style={styles.separator} />

        {/* Electricity Consumption - Fixed Unit */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Electricity consumption in Units</Text>
          <View style={styles.row}>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.innerInput}
                keyboardType="number-pad"
                placeholder="eg. 900"
                placeholderTextColor="#999"
                value={consumption}
                onChangeText={(t) => handleIntegerInput(t, setConsumption)}
              />
              <Text style={styles.unitInline}>{unit}</Text>
            </View>
          </View>
        </View>

        {/* Panel Type */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Panel Type</Text>
          <View style={styles.row}>
            <TextInput
              style={[
                styles.input,
                { flex: 1, color: isPanelTypeSelected ? "#333" : "#999" },
              ]}
              value={panelType}
              editable={false}
            />
            <TouchableOpacity
              style={styles.unitBox}
              onPress={() => openDropdown("panelType")}
            >
              <Text style={styles.unitText}>{panelType} ▼</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Power Output */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Power output per panel</Text>
          <View style={styles.row}>
            <TextInput
              style={[styles.input, { flex: 1, color: "#666" }]}
              value={powerOutput ? `${powerOutput}${powerUnit}` : ""}
              editable={false}
            />
          </View>
        </View>

        {/* Your Location */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Your location</Text>
          <View style={styles.disabledInput}>
            <Text style={styles.disabledText}>{location}</Text>
          </View>
        </View>

        {/* Panel Orientation - Locked */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Panel Orientation</Text>
          <View style={styles.row}>
            <TextInput
              style={[styles.input, { flex: 1, color: "#666" }]}
              value={panelOrientation}
              editable={false}
            />
          </View>
        </View>


        {/* Orientation - Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Orientation</Text>
          <View style={styles.row}>
            <TextInput
              style={[
                styles.input,
                { flex: 1, color: isOrientationSelected ? "#333" : "#999" },
              ]}
              value={orientation}
              editable={false}
            />
            <TouchableOpacity
              style={styles.unitBox}
              onPress={() => openDropdown("orientation")}
            >
              <Text style={styles.unitText}>{orientation} ▼</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Solar Hours */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Solar hours per day</Text>
          <View style={styles.row}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              keyboardType="decimal-pad"
              value={solarHours}
              onChangeText={(t) => handleDecimalInput(t, setSolarHours)}
              placeholder="5.1"
              placeholderTextColor="#999"
            />
            <Text style={styles.sideLabel}>hrs/day</Text>
          </View>
        </View>

        {/* Bill Offset */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Bill offset percentage</Text>
          <View style={styles.row}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              keyboardType="decimal-pad"
              value={billOffset}
              onChangeText={(t) => handleDecimalInput(t, setBillOffset)}
              placeholder="80"
              placeholderTextColor="#999"
            />
            <Text style={styles.sideLabel}>%</Text>
          </View>
        </View>

        {/* Environmental Factor */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Environmental factor</Text>
          <View style={styles.row}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              keyboardType="decimal-pad"
              value={envFactor}
              onChangeText={(t) => handleDecimalInput(t, setEnvFactor)}
              placeholder="80"
              placeholderTextColor="#999"
            />
            <Text style={styles.sideLabel}>%</Text>
          </View>
        </View>

        {/* Navigation Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.backButton]}
            onPress={() => router.push("/welcome")}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            // onPress={() => router.push("/analyzing-screen")},
            onPress={handleSubmit}


          >
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Dropdown Modal for Panel Type & Orientation */}
      <Modal visible={dropdownVisible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setDropdownVisible(false)}
        >
          <View style={styles.modalContent}>
            {/* Panel Type Options */}
            {dropdownTarget === "panelType" &&
              panelTypeOptions.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={styles.modalOption}
                  onPress={() => {
                    setPanelType(item.value);
                    setIsPanelTypeSelected(true);
                    setPowerOutput(
                      item.value === "Residential" ? "550" : "200",
                    );
                    setDropdownVisible(false);
                  }}
                >
                  <Text style={styles.modalOptionText}>{item.label}</Text>
                  <View style={styles.radioOuter}>
                    {panelType === item.value && (
                      <View style={styles.radioInner} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}

            {/* Orientation Options */}
            {dropdownTarget === "orientation" &&
              orientationOptions.map((item) => (
                <TouchableOpacity
                  key={item.value}
                  style={styles.modalOption}
                  onPress={() => {
                    setOrientation(item.value);
                    setIsOrientationSelected(true);
                    setDropdownVisible(false);
                  }}
                >
                  <Text style={styles.modalOptionText}>{item.label}</Text>
                  <View style={styles.radioOuter}>
                    {orientation === item.value && (
                      <View style={styles.radioInner} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#E5E5E5" },
  card: {
    backgroundColor: "#F5F5F5",
    borderRadius: 30,
    padding: 25,
    marginTop: 40,
    marginHorizontal: 20,
    elevation: 5,
    minHeight: 850,
  },
  header: { fontSize: 24, fontWeight: "bold", color: "#000", marginBottom: 15 },
  separator: { height: 1, backgroundColor: "#DDD", marginBottom: 20 },
  inputGroup: { marginBottom: 18 },
  label: { fontSize: 16, fontWeight: "bold", color: "#000", marginBottom: 8 },
  row: { flexDirection: "row", alignItems: "center", gap: 10 },
  inputWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DEDEDE",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 45,
  },
  innerInput: { flex: 1, fontSize: 14, color: "#333" },
  unitInline: { color: "#333", fontSize: 14, marginLeft: 8, fontWeight: "500" },
  input: {
    backgroundColor: "#DEDEDE",
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    height: 45,
  },
  disabledInput: {
    backgroundColor: "#DEDEDE",
    borderRadius: 10,
    padding: 12,
    width: "100%",
    height: 45,
    justifyContent: "center",
  },
  disabledText: { color: "#333", fontSize: 14 },
  unitBox: {
    backgroundColor: "#000",
    borderRadius: 8,
    paddingHorizontal: 15,
    height: 45,
    justifyContent: "center",
    minWidth: 90,
    alignItems: "center",
  },
  unitText: { color: "#FFF", fontSize: 12, fontWeight: "600" },
  sideLabel: { fontWeight: "bold", width: 60, marginLeft: 5 },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
  },
  button: {
    backgroundColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 25,
  },
  backButton: { backgroundColor: "#000" },
  buttonText: { color: "#FFF", fontWeight: "bold", fontSize: 16 },
  backButtonText: { color: "#ffffff", fontWeight: "bold", fontSize: 16 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#FFF",
    width: "80%",
    borderRadius: 15,
    padding: 10,
  },
  modalOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  modalOptionText: { fontSize: 18, fontWeight: "600" },
  radioOuter: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  radioInner: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: "#000",
  },
});