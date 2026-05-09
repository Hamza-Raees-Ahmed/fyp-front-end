
import { API } from "@/services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import axios from "axios";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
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

// ================= TYPES =================
type Appliance = {
  id?: number;
  label: string;
  options: string[];
  isCustom?: boolean;
  power: string;
  selected: string;
  usage: string;
  quantity: number;
};

// ================= WATT DATA =================
const WATTAGE_DATA: Record<string, string> = {
  "Fan A/C": "75",
  "Fan D/C": "50",
  "Fan Inverter": "45",
  "Led Bulb 5W": "5",
  "Led Bulb 7W": "7",
  "Led Bulb 12W": "12",
  "Led Bulb 15W": "15",
  "Led Bulb 18W": "18",
  "Led Tv 32": "40",
  "Led Tv 42": "60",
  "Led Tv 55": "80",
  "Led Tv 65": "120",
  "Refrigerator A/C ": "250",
  "Refrigerator Inverter ": "150",
  "Washing machine A/C ": "500",
  "Washing machine Inverter ": "300",
  "Iron Plastic body": "1000",
  "Iron Metal body": "1200",
  "Split A/C 1.0 ton": "1200",
  "Split A/C 1.5 ton": "1800",
  "Split A/C 2.0 ton": "2400",
  "Inverter A/C 1 ton": "1000",
  "Inverter A/C 1.5 ton": "1400",
  Standard: "1200",
};

// ================= BOTTOM ICON =================
const BottomIcon = ({ imageSource, onPress, active }: any) => (
  <TouchableOpacity style={styles.bottomIconContainer} onPress={onPress}>
    {active && <View style={styles.activeIndicator} />}
    <Image
      source={imageSource}
      style={[
        styles.bottomIconImage,
        { tintColor: active ? "#2ECC71" : "#888" },
      ]}
      resizeMode="contain"
    />
  </TouchableOpacity>
);

// ================= MAIN =================
export default function ApplianceUsagePattern() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [applianceList, setApplianceList] = useState<Appliance[]>([]);

  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const [modalVisible, setModalVisible] = useState(false);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const [addModalVisible, setAddModalVisible] = useState(false);

  const [newName, setNewName] = useState("");
  const [newPower, setNewPower] = useState("");
  const [newQty, setNewQty] = useState(0);
  const [newUsage, setNewUsage] = useState("");

  // ================= FETCH DATA =================
  useEffect(() => {
    const getUser = async () => {
      const id = await AsyncStorage.getItem("userId");

      if (id) {
        fetchAppliances(id);
      }
    };

    getUser();
  }, []);

  const fetchAppliances = async (uid: string) => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${API}/appliance/usage-pattern/${uid}`
      );

      const data = Array.isArray(res.data.data)
        ? res.data.data
        : [];

      const formatted: Appliance[] = data.map((item: any) => ({
        id: item.id,
        label: item.appliance_name,
        selected: item.appliance_name,
        quantity: item.quantity || 0,
        usage: String(item.usage_hours || "1"),
        power: String(item.power_rating || "0"),
        options: [item.appliance_name],
      }));

      setApplianceList(formatted);

    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Failed to load appliances");
    } finally {
      setLoading(false);
    }
  };

  // ================= FUNCTIONS =================

  const toggleEdit = (index: number) => {
    setEditingIndex(editingIndex === index ? null : index);
  };

  const openOptionsModal = (index: number) => {
    if (editingIndex !== index) return;

    setActiveIndex(index);

    setModalVisible(true);
  };

  const handleSelectOption = (value: string) => {
    if (activeIndex === null) return;

    const updated = [...applianceList];

    if (updated[activeIndex]) {
      updated[activeIndex] = {
        ...updated[activeIndex],
        selected: value,
        power: WATTAGE_DATA[value] || "0",
      };

      setApplianceList(updated);
    }

    setModalVisible(false);
  };

  const updateUsage = (index: number, text: string) => {
    const updated = [...applianceList];

    if (updated[index]) {
      updated[index] = {
        ...updated[index],
        usage: text.replace(/[^0-9]/g, ""),
      };

      setApplianceList(updated);
    }
  };

  const updateQuantity = (
    index: number,
    type: "inc" | "dec"
  ) => {
    if (editingIndex !== index) return;

    const updated = [...applianceList];

    if (updated[index]) {
      let qty = updated[index].quantity ?? 0;

      if (type === "inc") qty += 1;

      if (type === "dec" && qty > 0) qty -= 1;

      updated[index] = {
        ...updated[index],
        quantity: qty,
      };

      setApplianceList(updated);
    }
  };

  // ================= ADD APPLIANCE =================
  const handleDoneAdd = () => {
    if (!newName.trim()) return;

    const newAppliance: Appliance = {
      label: newName,
      options: [newName],
      isCustom: true,
      power: newPower || "0",
      selected: newName,
      usage: newUsage || "1",
      quantity: newQty,
    };

    setApplianceList([
      ...applianceList,
      newAppliance,
    ]);

    closeAddModal();
  };

  const closeAddModal = () => {
    setNewName("");
    setNewPower("");
    setNewQty(0);
    setNewUsage("");
    setAddModalVisible(false);
  };

  // ================= LOADING =================
  if (loading) {
    return (
      <SafeAreaView style={styles.screen}>
        <Text style={{ textAlign: "center", marginTop: 50 }}>
          Loading...
        </Text>
      </SafeAreaView>
    );
  }
  // ================= UPDATE FUNCTION =================
const handleUpdateAppliance = async (item: Appliance) => {
  try {
    if (!item.id) return;

    const payload = {
      appliance_name: item.selected,
      quantity: Number(item.quantity || 0),
      daily_hours: Number(item.usage || 0), // ✅ FIX HERE
      power_rating: Number(item.power || 0),
    };

    console.log("UPDATE PAYLOAD:", payload);

    const res = await axios.put(
      `${API}/appliance/update/${item.id}`,
      payload
    );

    console.log("SUCCESS:", res.data);

    Alert.alert("Success", "Updated successfully");

    setEditingIndex(null);

    const userId = await AsyncStorage.getItem("userId");
    if (userId) fetchAppliances(userId);

  } catch (err: any) {
    console.log("UPDATE ERROR:", err?.response?.data || err);

    Alert.alert(
      "Error",
      JSON.stringify(err?.response?.data)
    );
  }
};
// ================= DELETE FUNCTION =================

const handleDelete = async (
  index: number
) => {
  try {
    const item = applianceList[index];

    if (!item?.id) return;

    await axios.delete(
      `${API}/appliance/delete/${item.id}`
    );

    const updated =
      applianceList.filter(
        (_, i) => i !== index
      );

    setApplianceList(updated);

    Alert.alert(
      "Deleted",
      "Appliance deleted successfully"
    );

  } catch (err) {
    console.log(err);

    Alert.alert(
      "Error",
      "Delete failed"
    );
  }
};
const handleSaveAllAppliances = async () => {
  try {
    const userId = await AsyncStorage.getItem("userId");

    if (!userId) {
      Alert.alert("Error", "User not found");
      return;
    }

    // ONLY NEW APPLIANCES
    const newAppliances = applianceList
      .filter((item) => !item.id)
      .map((item) => ({
        user_id: Number(userId),
        appliance_name: item.selected,
        quantity: Number(item.quantity),
        usage_hours: Number(item.usage),
        power_rating: Number(item.power),
      }));

    if (newAppliances.length === 0) {
      Alert.alert(
        "Info",
        "No new appliances to save"
      );
      return;
    }

    console.log(
      "FINAL SAVE PAYLOAD:",
      newAppliances
    );

    await axios.post(
      `${API}/appliance/usage-pattern`,
      newAppliances
    );

    Alert.alert(
      "Success",
      "New appliances added successfully"
    );

    // refresh data from db
    fetchAppliances(userId);

  } catch (err: any) {
    console.log(
      "SAVE ERROR:",
      err?.response?.data || err
    );

    Alert.alert(
      "Error",
      JSON.stringify(err?.response?.data)
    );
  }
};


  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name="chevron-back"
            size={24}
            color="black"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          My Appliances
        </Text>
      </View>

      <View style={styles.headerDivider} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {applianceList.map((item, index) => {
          const isEditing = editingIndex === index;

          return (
            <View
              key={item.id || index}
              style={[
                styles.section,
                isEditing && styles.editingSection,
              ]}
            >
              <View style={styles.row}>
                {/* LEFT */}
                <View style={styles.left}>
                  <Text style={styles.label}>
                    {item.label}
                  </Text>

                  <TouchableOpacity
                    style={[
                      styles.dropdown,
                      !isEditing && styles.lockedBg,
                    ]}
                    onPress={() =>
                      openOptionsModal(index)
                    }
                  >
                    <Text style={styles.dropdownText}>
                      {item.selected}
                    </Text>

                    <Ionicons
                      name="chevron-down"
                      size={16}
                      color={
                        isEditing ? "black" : "#999"
                      }
                    />
                  </TouchableOpacity>
                </View>

                {/* CENTER */}
                <View style={styles.center}>
                  <Text style={styles.label}></Text>

                  <View
                    style={[
                      styles.qtyContainer,
                      !isEditing && styles.lockedBg,
                    ]}
                  >
                    <TouchableOpacity
                      onPress={() =>
                        updateQuantity(index, "dec")
                      }
                    >
                      <Text style={styles.qtySymbol}>
                        -
                      </Text>
                    </TouchableOpacity>

                    <Text style={styles.qtyValue}>
                      {item.quantity}
                    </Text>

                    <TouchableOpacity
                      onPress={() =>
                        updateQuantity(index, "inc")
                      }
                    >
                      <Text style={styles.qtySymbol}>
                        +
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {/* RIGHT */}
                <View style={styles.right}>
                  <Text style={styles.label}>
                    Power rating (Watt)
                  </Text>

                  <View
                    style={[
                      styles.powerInput,
                      !isEditing && styles.lockedBg,
                    ]}
                  >
                    <Text style={styles.powerText}>
                      {item.power}
                    </Text>
                  </View>
                </View>
              </View>

              {/* USAGE */}
              <View style={styles.usageRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>
                    usage hours
                  </Text>

                  <TextInput
                    style={[
                      styles.usageTextInput,
                      !isEditing && styles.lockedBg,
                      { width: "60%" },
                    ]}
                    value={item.usage}
                    onChangeText={(text) =>
                      updateUsage(index, text)
                    }
                    keyboardType="numeric"
                    editable={isEditing}
                    placeholder="Hrs"
                  />
                </View>

                <View style={styles.actionIcons}>
                 <TouchableOpacity
  onPress={() => {
    if (editingIndex === index) {
      handleUpdateAppliance(item);
    } else {
      toggleEdit(index);
    }
  }}
>
  <MaterialCommunityIcons
    name={
      isEditing
        ? "content-save-outline"
        : "pencil-outline"
    }
    size={24}
    color={
      isEditing
        ? "#28a745"
        : "black"
    }
  />
</TouchableOpacity>

                  <TouchableOpacity
                    onPress={() =>
                      handleDelete(index)
                    }
                  >
                    <MaterialCommunityIcons
                      name="trash-can-outline"
                      size={24}
                      color="#d9534f"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.divider} />
            </View>
          );
        })}

        {/* ADD BTN */}
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => setAddModalVisible(true)}
        >
          <Text style={styles.addText}>+Add</Text>
        </TouchableOpacity>

        {/* SAVE BTN */}
      <TouchableOpacity
  style={styles.saveMainBtn}
  onPress={handleSaveAllAppliances}
>
          <Text style={styles.saveMainText}>
            Save
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* ADD MODAL */}
      <Modal visible={addModalVisible} transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.addPopup}>
            <Text style={styles.popupTitle}>
              Add Appliance
            </Text>

            <TextInput
              style={styles.popupInput}
              placeholder="Appliance Name"
              value={newName}
              onChangeText={setNewName}
            />

            <TextInput
              style={[
                styles.popupInput,
                { marginTop: 10 },
              ]}
              placeholder="Usage Hours"
              keyboardType="numeric"
              value={newUsage}
              onChangeText={setNewUsage}
            />

            <TextInput
              style={[
                styles.popupInput,
                { marginTop: 10 },
              ]}
              placeholder="Power"
              keyboardType="numeric"
              value={newPower}
              onChangeText={setNewPower}
            />

            <View
              style={[
                styles.qtyContainer,
                { marginTop: 10 },
              ]}
            >
              <TouchableOpacity
                onPress={() =>
                  setNewQty(Math.max(0, newQty - 1))
                }
              >
                <Text>-</Text>
              </TouchableOpacity>

              <Text>{newQty}</Text>

              <TouchableOpacity
                onPress={() =>
                  setNewQty(newQty + 1)
                }
              >
                <Text>+</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.popupFooterButtons}>
              <TouchableOpacity
                style={styles.blackBtn}
                onPress={closeAddModal}
              >
                <Text style={styles.whiteBtnText}>
                  Close
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.blackBtn}
                onPress={handleDoneAdd}
              >
                <Text style={styles.whiteBtnText}>
                  Done
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* OPTIONS MODAL */}
      <Modal visible={modalVisible} transparent>
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <FlatList
              data={
                activeIndex !== null
                  ? applianceList[activeIndex]
                      ?.options || []
                  : []
              }
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalItem}
                  onPress={() =>
                    handleSelectOption(item)
                  }
                >
                  <Text style={styles.modalItemText}>
                    {item}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>

      {/* BOTTOM BAR */}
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
  screen: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    paddingTop: 40,
  },
  headerTitle: { fontSize: 20, fontWeight: "bold", marginLeft: 15 },
  headerDivider: { height: 1, backgroundColor: "#eee", width: "100%" },
  section: { paddingHorizontal: 20, marginBottom: 10, paddingVertical: 5 },
  editingSection: { backgroundColor: "#f9f9f9", borderRadius: 10 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  usageRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: 10,
  },
  left: { flex: 1 },
  center: { flex: 0.5, alignItems: "center", marginHorizontal: 5 },
  right: { 
    flex: 0.5,
     backgroundColor: "#eee",
    height: 43,
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 12,
    color: "#333232",
    fontWeight: "600",
    gap: 15,

  },
  label: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#7a7a7a",
    marginBottom: 4,
    
  },
  dropdown: {
    backgroundColor: "#eee",
    height: 38,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  usageTextInput: {
    backgroundColor: "#eee",
    height: 38,
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 12,
    color: "#333232",
    fontWeight: "600",
  },
  lockedBg: { backgroundColor: "#f5f5f5", opacity: 0.7 },
  dropdownText: { fontSize: 12, color: "#333232", fontWeight: "600" },
  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    height: 38,
    paddingHorizontal: 5,
    width: "100%",
    justifyContent: "space-between",
  },
  qtySymbol: {
    fontSize: 18,
    color: "#2b2c2b",
    fontWeight: "bold",
    paddingHorizontal: 5,
  },
  qtyValue: { fontSize: 13, fontWeight: "bold" },
  powerInput: {
    backgroundColor: "#eee",
    height: 38,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  powerText: { fontSize: 12, fontWeight: "bold", },
  actionIcons: {
    flexDirection: "row",
    width: 65,
    justifyContent: "space-between",
  },
  divider: { height: 1, backgroundColor: "#ddd", marginTop: 15 },
  addBtn: {
    backgroundColor: "#28a745",
    width: 80,
    height: 35,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 20,
    marginTop: 10,
  },
  addText: { color: "#fff", fontWeight: "bold" },
  saveMainBtn: {
    backgroundColor: "#000",
    width: "40%",
    height: 45,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 30,
  },
  saveMainText: { color: "#fff", fontWeight: "bold" },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  addPopup: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },
  popupTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },
  popupDivider: { height: 1, backgroundColor: "#eee", marginBottom: 15 },
  popupInput: {
    backgroundColor: "#f0f0f0",
    height: 40,
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 13,
  },
  popupFooterButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 25,
  },
  blackBtn: {
    backgroundColor: "#000",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 10,
  },
  whiteBtnText: { color: "#fff", fontWeight: "bold" },
  modalContent: {
    width: "75%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 10,
    maxHeight: "50%",
  },
  modalItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  modalItemText: { fontSize: 15 },
  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 70,
    borderTopWidth: 1,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  bottomIconContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 60,
    height: "100%",
  },
  bottomIconImage: { width: 24, height: 24 },
  activeIndicator: {
    position: "absolute",
    top: 0,
    width: 30,
    height: 4,
    backgroundColor: "#2ECC71",
    borderRadius: 2,
  },
});
