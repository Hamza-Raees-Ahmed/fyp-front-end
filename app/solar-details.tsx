import { API } from "@/services/api";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Modal,
  SafeAreaView,
 ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Bottom Icon
const BottomIcon = ({ imageSource, onPress, active }: any) => (
  <TouchableOpacity style={styles.bottomIconContainer} onPress={onPress}>
    {active && <View style={styles.activeIndicator} />}

    <Image
      source={imageSource}
      style={[
        styles.bottomIconImage,
        { tintColor: active ? "#4caf50" : "#666" },
      ]}
      resizeMode="contain"
    />
  </TouchableOpacity>
);

export default function SolarDetailsScreen() {
  const [systemSize, setSystemSize] = useState("");
  const [panelType, setPanelType] = useState("");
  const [inverterType, setInverterType] = useState("");
  const [batteryCapacity, setBatteryCapacity] = useState("");

  const [loading, setLoading] = useState(false);

  const [panelModalVisible, setPanelModalVisible] = useState(false);
  const [inverterModalVisible, setInverterModalVisible] = useState(false);

  const panelOptions = ["Monocrystalline", "Polycrystalline"];
  const inverterOptions = ["On-Grid", "Hybrid", "Off-Grid"];

  useEffect(() => {
    loadSolarSystem();
  }, []);

  // GET DATA
  const loadSolarSystem = async () => {
    try {
      setLoading(true);

      const userId = await AsyncStorage.getItem("userId");

      if (!userId) return;

      const res = await axios.get(
        `${API}/solar-system/user/${userId}`
      );

      const data = res.data.data;

      setSystemSize(String(data.system_size_kw || ""));
      setPanelType(data.panel_type || "");
      setInverterType(data.inverter_type || "");
      setBatteryCapacity(String(data.battery_capacity || ""));

    } catch (error: any) {
      console.log(
        "ERROR:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  // UPDATE DATA
  const updateSolardetails = async () => {
    try {
      const userId = await AsyncStorage.getItem("userId");

      if (!userId) return;

      const payload = {
        system_size_kw: Number(systemSize),
        panel_type: panelType,
        inverter_type: inverterType,
        has_battery: batteryCapacity ? true : false,
        battery_capacity: Number(batteryCapacity),
      };

      const res = await axios.put(
        `${API}/solar-system/update/${userId}`,
        payload
      );

      console.log(res.data, "UPDATED");

      Alert.alert(
        "Success",
        "Solar system updated successfully"
      );

    } catch (error: any) {
      console.log(
        "UPDATE ERROR:",
        error.response?.data || error.message
      );

      Alert.alert(
        "Error",
        "Failed to update solar details"
      );
    }
  };

  // MODAL
  const SelectionModal = ({
    visible,
    setVisible,
    options,
    selectedValue,
    onSelect,
  }: any) => (
    <Modal transparent visible={visible} animationType="fade">
      <TouchableOpacity
        style={styles.modalOverlay}
        activeOpacity={1}
        onPress={() => setVisible(false)}
      >
        <View style={styles.modalContent}>
          {options.map((option: string, index: number) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.optionRow,
                index !== options.length - 1 &&
                  styles.borderBottom,
              ]}
              onPress={() => {
                onSelect(option);
                setVisible(false);
              }}
            >
              <Text style={styles.optionText}>
                {option}
              </Text>

              <MaterialCommunityIcons
                name={
                  selectedValue.toLowerCase() ===
                  option.toLowerCase()
                    ? "radiobox-marked"
                    : "radiobox-blank"
                }
                size={24}
                color="#4CAF50"
              />
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name="chevron-back"
            size={24}
            color="black"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Solar Details
        </Text>
      </View>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator
            size="large"
            color="#4CAF50"
          />

          <Text style={styles.loadingText}>
            Getting Solar Details...
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >

          {/* System Size */}
          <Text style={styles.inputLabel}>
            Solar System Size (kW)
          </Text>

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={systemSize}
              onChangeText={setSystemSize}
              keyboardType="numeric"
              placeholder="Enter system size"
              placeholderTextColor="#999"
            />

            <Ionicons
              name="create-outline"
              size={18}
              color="#4CAF50"
            />
          </View>

          {/* Panel Type */}
          <Text style={styles.inputLabel}>
            Panel Type
          </Text>

          <TouchableOpacity
            style={styles.inputWrapper}
            onPress={() => setPanelModalVisible(true)}
          >
            <Text style={styles.inputText}>
              {panelType || "Select Panel Type"}
            </Text>

            <Ionicons
              name="create-outline"
              size={18}
              color="#4CAF50"
            />
          </TouchableOpacity>

          {/* Inverter Type */}
          <Text style={styles.inputLabel}>
            Inverter Type
          </Text>

          <TouchableOpacity
            style={styles.inputWrapper}
            onPress={() => setInverterModalVisible(true)}
          >
            <Text style={styles.inputText}>
              {inverterType || "Select Inverter Type"}
            </Text>

            <Ionicons
              name="create-outline"
              size={18}
              color="#4CAF50"
            />
          </TouchableOpacity>

          {/* Battery */}
          <Text style={styles.inputLabel}>
            Battery Capacity (kWh)
          </Text>

          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={batteryCapacity}
              onChangeText={setBatteryCapacity}
              keyboardType="numeric"
              placeholder="Enter battery capacity"
              placeholderTextColor="#999"
            />

            <Ionicons
              name="create-outline"
              size={18}
              color="#4CAF50"
            />
          </View>

          {/* Update Button */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={updateSolardetails}
            activeOpacity={0.8}
          >
            <Ionicons
              name="save-outline"
              size={20}
              color="#fff"
            />

            <Text style={styles.saveButtonText}>
              Update Details
            </Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {/* Panel Modal */}
      <SelectionModal
        visible={panelModalVisible}
        setVisible={setPanelModalVisible}
        options={panelOptions}
        selectedValue={panelType}
        onSelect={setPanelType}
      />

      {/* Inverter Modal */}
      <SelectionModal
        visible={inverterModalVisible}
        setVisible={setInverterModalVisible}
        options={inverterOptions}
        selectedValue={inverterType}
        onSelect={setInverterType}
      />

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <BottomIcon
          imageSource={require("../assets/images/home.png")}
          onPress={() =>
            router.push("/estimatesolar-generation")
          }
          active={false}
        />

        <BottomIcon
          imageSource={require("../assets/images/bar-chart.png")}
          onPress={() => router.push("/stats")}
          active={false}
        />

        <BottomIcon
          imageSource={require("../assets/images/clock.png")}
          onPress={() => router.push("/usage")}
          active={false}
        />

        <BottomIcon
          imageSource={require("../assets/images/user.png")}
          onPress={() => router.push("/profile")}
          active={true}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    marginTop: 30,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 10,
  },

  scrollContent: {
    paddingHorizontal: 25,
    paddingBottom: 120,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 100,
  },

  loadingText: {
    marginTop: 15,
    fontSize: 16,
    fontWeight: "600",
    color: "#4CAF50",
  },

  inputLabel: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000",
    marginBottom: 8,
    marginTop: 20,
  },

  inputWrapper: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: "#000",
    fontWeight: "600",
  },

  inputText: {
    fontSize: 15,
    color: "#000",
    fontWeight: "600",
  },

  saveButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 15,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    marginTop: 40,
    elevation: 4,
  },

  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    width: "80%",
    backgroundColor: "white",
    borderRadius: 15,
    paddingVertical: 10,
    elevation: 10,
  },

  optionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 20,
  },

  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },

  optionText: {
    fontSize: 18,
    fontWeight: "500",
  },

  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 70,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#eee",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    elevation: 10,
  },

  bottomIconContainer: {
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    width: 60,
  },

  bottomIconImage: {
    width: 26,
    height: 26,
  },

  activeIndicator: {
    position: "absolute",
    top: 0,
    width: 35,
    height: 3,
    backgroundColor: "#4caf50",
    borderRadius: 2,
  },
});