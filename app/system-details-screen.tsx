import { API } from "@/services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

export default function SystemDetailsScreen() {
  const [solarSize, setSolarSize] = useState("");
  const [panelArea, setPanelArea] = useState("");
  const [powerOutput, setPowerOutput] = useState("550W");
  const [hasBattery, setHasBattery] = useState(false);
  const [batteryCapacity, setBatteryCapacity] = useState("");
  const [unit, setUnit] = useState("sq. m");
  const [panelType, setPanelType] = useState("Monocrystalline");
  const [inverterType, setInverterType] = useState("on-grid");
  const [powerUnit, setPowerUnit] = useState("W");
  const [panelQuantity, setPanelQuantity] = useState(0);

  const [isPanelSelected, setIsPanelSelected] = useState(false);
  const [isInverterSelected, setIsInverterSelected] = useState(false);

  const [unitModalVisible, setUnitModalVisible] = useState(false);
  const [panelModalVisible, setPanelModalVisible] = useState(false);
  const [inverterModalVisible, setInverterModalVisible] = useState(false);
  const [powerUnitModalVisible, setPowerUnitModalVisible] = useState(false);
  const [loading, setLoading] = useState(false); // ✅ Loading state

  const router = useRouter();

  const increasePanel = () => setPanelQuantity((prev) => prev + 1);
  const decreasePanel = () =>
    setPanelQuantity((prev) => (prev > 0 ? prev - 1 : 0));

  const submitSystem = async () => {
    try {
      const userId = await AsyncStorage.getItem("userId");
      console.log(userId, "useridddddddd");

      if (!userId) {
        Alert.alert("Error", "User not found");
        return;
      }

      setLoading(true); // ✅ Loading shuru

      const payload = {
        system_size_kw: parseFloat(solarSize),
        number_of_panels: parseInt(panelArea),
        per_panel_watt: parseInt(powerOutput),
        panel_type: panelType.toLowerCase(),
        inverter_type: inverterType,
        has_battery: hasBattery,
        battery_capacity: hasBattery ? parseFloat(batteryCapacity) : null,
        user_id: userId,
      };

      const response = await axios.post(`${API}/solar-system/add`, payload);
      console.log(response, "+++++++++++++++ response");
      console.log("SUCCESS:", response.data);

      Alert.alert("Success", "System saved successfully");
      router.push("/appliance-usage-pattern");

    } catch (error) {
      const err = error as any;
      console.log("ERROR:", err?.response?.data || err?.message);
      Alert.alert(
        "Error",
        err?.response?.data?.detail || err?.message || "Something went wrong"
      );
    } finally {
      setLoading(false); // ✅ Loading band
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.screen}
    >
      {/* ✅ Loading Modal */}
      <Modal transparent visible={loading} animationType="fade">
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#28a745" />
            <Text style={styles.loadingText}>Adding system details...</Text>
          </View>
        </View>
      </Modal>

      <View style={styles.cardWrapper}>
        <View style={styles.mainCard}>
          <Text style={styles.title}>
            Please enter your System{"\n"}details
          </Text>
          <View style={styles.separator} />

          {/* 1. Solar System Size */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Solar System size(kW)</Text>
            <TextInput
              value={solarSize}
              onChangeText={setSolarSize}
              keyboardType="numeric"
              placeholder="eg.3kW"
              placeholderTextColor="#999"
              style={[styles.fullInput, solarSize ? styles.darkText : null]}
              editable={!loading}
            />
          </View>

          {/* 2. Panel Type */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Panel type</Text>
            <Pressable
              style={styles.dropdownInput}
              onPress={() => !loading && setPanelModalVisible(true)}
            >
              <Text style={isPanelSelected ? styles.darkText : styles.placeholderText}>
                {panelType}
              </Text>
              <Text style={styles.arrowIcon}>▼</Text>
            </Pressable>
          </View>

          {/* 3. Number of Panels */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Numbers of Panels</Text>
            <View style={styles.row}>
              <TextInput
                value={panelArea}
                onChangeText={setPanelArea}
                keyboardType="numeric"
                placeholder="eg.18"
                placeholderTextColor="#999"
                style={[
                  styles.fullInput,
                  { flex: 2.5 },
                  panelArea ? styles.darkText : null,
                ]}
                editable={!loading}
              />
            </View>
          </View>

          {/* 4. Power output per panel */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Power output per panel</Text>
            <View style={styles.row}>
              <TextInput
                value={powerOutput}
                onChangeText={() => setPowerOutput("550W")}
                keyboardType="numeric"
                placeholder="eg.550W"
                placeholderTextColor="#999"
                style={[
                  styles.fullInput,
                  { flex: 1, marginRight: 10 },
                  powerOutput ? styles.darkText : null,
                ]}
                editable={!loading}
              />
            </View>
          </View>

          {/* 5. Inverter type */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Inverter type</Text>
            <Pressable
              style={styles.dropdownInput}
              onPress={() => !loading && setInverterModalVisible(true)}
            >
              <Text style={isInverterSelected ? styles.darkText : styles.placeholderText}>
                {inverterType}
              </Text>
              <Text style={styles.arrowIcon}>▼</Text>
            </Pressable>
          </View>

          {/* 6. Battery Question */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Do you have battery?</Text>
            <Switch
              value={hasBattery}
              onValueChange={setHasBattery}
              trackColor={{ false: "#999", true: "#28a745" }}
              thumbColor={"#fff"}
              style={styles.switchStyle}
              disabled={loading}
            />
          </View>

          {/* 7. Battery Capacity */}
          {hasBattery && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Battery capacity(amp)</Text>
              <TextInput
                value={batteryCapacity}
                onChangeText={setBatteryCapacity}
                keyboardType="numeric"
                placeholder="100"
                placeholderTextColor="#999"
                style={[
                  styles.fullInput,
                  { width: "45%" },
                  batteryCapacity ? styles.darkText : null,
                ]}
                editable={!loading}
              />
            </View>
          )}

          {/* ✅ Next Button — loading mein disabled */}
          <Pressable
            style={[styles.nextButton, loading && { opacity: 0.6 }]}
            onPress={submitSystem}
            disabled={loading}
          >
            <Text style={styles.nextText}>
              {loading ? "Saving..." : "Next"}
            </Text>
          </Pressable>

          <Pressable
            style={[styles.backButton, loading && { opacity: 0.6 }]}
            onPress={() => !loading && router.push("/welcome")}
            disabled={loading}
          >
            <Text style={styles.backText}>Back</Text>
          </Pressable>

          <View style={styles.progressContainer}>
            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>
          </View>
        </View>
      </View>

      {/* Modals */}
      <SelectionModal
        visible={panelModalVisible}
        setVisible={setPanelModalVisible}
        options={["Monocrystalline", "Polycrystalline"]}
        selected={panelType}
        onSelect={(val: string) => {
          setPanelType(val);
          setIsPanelSelected(true);
        }}
      />
      <SelectionModal
        visible={inverterModalVisible}
        setVisible={setInverterModalVisible}
        options={["on-grid", "hybrid", "off-grid"]}
        selected={inverterType}
        onSelect={(val: string) => {
          setInverterType(val);
          setIsInverterSelected(true);
        }}
      />
      <SelectionModal
        visible={unitModalVisible}
        setVisible={setUnitModalVisible}
        options={["sq. m", "sq. ft"]}
        selected={unit}
        onSelect={setUnit}
      />
      <SelectionModal
        visible={powerUnitModalVisible}
        setVisible={setPowerUnitModalVisible}
        options={["W", "kW"]}
        selected={powerUnit}
        onSelect={setPowerUnit}
      />
    </KeyboardAvoidingView>
  );
}

function SelectionModal({ visible, setVisible, options, selected, onSelect }: any) {
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <Pressable style={styles.modalOverlay} onPress={() => setVisible(false)}>
        <View style={styles.modalCard}>
          {options.map((o: string, index: number) => (
            <Pressable
              key={o}
              style={[
                styles.modalRow,
                index === options.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={() => {
                onSelect(o);
                setVisible(false);
              }}
            >
              <Text style={styles.modalText}>{o}</Text>
              <View style={styles.radioOuter}>
                {selected === o && <View style={styles.radioInner} />}
              </View>
            </Pressable>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#FFF" },
  cardWrapper: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 30,
  },
  mainCard: {
    backgroundColor: "#F2F2F2",
    borderRadius: 35,
    padding: 22,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#000",
    marginBottom: 12,
    lineHeight: 26,
  },
  separator: { height: 1, backgroundColor: "#CCC", marginBottom: 12 },
  inputGroup: { marginBottom: 12 },
  label: { fontSize: 16, fontWeight: "700", color: "#000", marginBottom: 5 },
  fullInput: {
    backgroundColor: "#D9D9D9",
    height: 38,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
  },
  dropdownInput: {
    backgroundColor: "#D9D9D9",
    height: 38,
    borderRadius: 8,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  placeholderText: { color: "#999", fontWeight: "600" },
  darkText: { color: "#000", fontWeight: "700" },
  arrowIcon: { fontSize: 16, color: "#000" },
  row: { flexDirection: "row", alignItems: "center" },
  unitTagSmall: {
    backgroundColor: "#000",
    height: 38,
    borderRadius: 8,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 70,
  },
  unitTagText: { color: "#FFF", fontSize: 12, fontWeight: "600" },
  unitTagArrow: { color: "#FFF", fontSize: 14, marginLeft: 3 },
  counterBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E0E0E0",
    borderRadius: 5,
    height: 30,
    paddingHorizontal: 4,
    marginHorizontal: 6,
    borderWidth: 0.5,
    borderColor: "#BBB",
  },
  counterBtn: { paddingHorizontal: 6 },
  counterIcon: { fontSize: 16, color: "#444" },
  counterVal: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    minWidth: 14,
    textAlign: "center",
  },
  switchStyle: {
    alignSelf: "flex-start",
    transform: [{ scale: 0.95 }],
    marginLeft: -4,
  },
  nextButton: {
    backgroundColor: "#000",
    paddingVertical: 10,
    paddingHorizontal: 35,
    borderRadius: 22,
    alignSelf: "flex-end",
    marginTop: 5,
  },
  backButton: {
    backgroundColor: "#000",
    paddingVertical: 10,
    paddingHorizontal: 35,
    borderRadius: 22,
    marginTop: -42,
    alignSelf: "flex-start",
  },
  nextText: { color: "#FFF", fontWeight: "bold", fontSize: 15 },
  backText: { color: "#FFF", fontWeight: "bold", fontSize: 15 },
  progressContainer: { marginTop: 20, alignItems: "center" },
  progressTrack: {
    width: 45,
    height: 7,
    backgroundColor: "#000",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: { width: "60%", height: "100%", backgroundColor: "#34C759" },

  // ✅ Loading styles
  loadingOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingBox: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 30,
    alignItems: "center",
    elevation: 10,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalCard: {
    width: "80%",
    backgroundColor: "#FFF",
    borderRadius: 15,
    paddingVertical: 10,
    overflow: "hidden",
  },
  modalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  modalText: { fontSize: 18, fontWeight: "600", color: "#000" },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#000",
  },
});