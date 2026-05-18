//done
import { useRouter } from "expo-router";
// import air_condition from '../assets/images/air-condition.png'
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ChevronLeft } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, G } from "react-native-svg";

import { API } from "@/services/api";

// ─── Image map ────────────────────────────────────────────────────────────────
const APPLIANCE_IMAGES: { [key: string]: any } = {
  fan: require("../assets/images/ceiling.png"),
  ac: require("../assets/images/air-conditioner1.png"),
  light: require("../assets/images/lamp.png"),
  microwave: require("../assets/images/oven.png"),
  fridge: require("../assets/images/refrigerator.png"),
  tv: require("../assets/images/smart-tv.png"),
  washingmachine: require("../assets/images/washing-machine.png"),
  iron: require("../assets/images/iron.png"),
  default: require("../assets/images/others.png"),
};
// console.log(APPLIANCE_IMAGES.ac,"ac img")
// ─── Chart colors ─────────────────────────────────────────────────────────────
const COLORS = [
  "#4CAF50",
  "#F44336",
  "#81D4FA",
  "#FFB300",
  "#AB47BC",
  "#26C6DA",
  "#FF7043",
  "#7986CB",
];

const { width } = Dimensions.get("window");

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getImageKey = (name: string): string => {
  const n = name.toLowerCase();
  
  // ── Pehle specific appliances check karo ─────────────────────────────────
  if (n.includes("washing machine") || n.includes("wash")) return "washingmachine";
  if (n.includes("refrigerator") || n.includes("fridge")) return "fridge";
  if (n.includes("fan")) return "fan";
  if (n.includes("light") || n.includes("lamp") || n.includes("bulb")) return "light";
  if (n.includes("micro") || n.includes("oven")) return "microwave";
  if (n.includes("tv") || n.includes("television")) return "tv";
  if (n.includes("iron")) return "iron";

  // ── AC — sabse baad check karo ────────────────────────────────────────────
  if (
    n.includes("a/c") ||
    n.includes("split ac") ||
    n.includes("inverter ac") ||
    n.includes("standard ac") ||
    n.includes("window ac") ||
    n.includes("portable ac") ||
    n.includes(" ac") ||
    n === "ac" ||
    n.includes("air-condition") ||
    n.includes("air conditioner")
  ) return "ac";

  return "default";
};

// ─── Donut Chart Component ────────────────────────────────────────────────────
interface DonutSlice {
  name: string;
  value: number;
  color: string;
}

const DonutChart = ({ slices }: { slices: DonutSlice[] }) => {
  const SIZE = 160;
  const RADIUS = 60;
  const STROKE = 20;
  const CENTER = SIZE / 2;
  const circumference = 2 * Math.PI * RADIUS;
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  if (total === 0) return null;

  let cumulative = 0;

  return (
    <View style={{ width: SIZE, height: SIZE, alignItems: "center", justifyContent: "center" }}>
      <Svg width={SIZE} height={SIZE}>
        <G rotation="-90" origin={`${CENTER},${CENTER}`}>
          {slices.map((slice, i) => {
            const percent = slice.value / total;
            const dash = percent * circumference;
            const gap = circumference - dash;
            const offset = -cumulative * circumference;
            cumulative += percent;
            return (
              <Circle
                key={i}
                cx={CENTER}
                cy={CENTER}
                r={RADIUS}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={STROKE}
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={offset}
                strokeLinecap="butt"
              />
            );
          })}
        </G>
      </Svg>
      {/* Center bolt icon */}
      <View style={styles.chartInnerAbsolute}>
        <Image
          source={require("../assets/images/bolt.png")}
          style={styles.boltIcon}
        />
      </View>
    </View>
  );
};

// ─── Bottom Icon ──────────────────────────────────────────────────────────────
const BottomIcon = ({ imageSource, onPress, active }: any) => (
  <TouchableOpacity style={styles.bottomIconContainer} onPress={onPress}>
    {active && <View style={styles.activeIndicator} />}
    <Image
      source={imageSource}
      style={[styles.bottomIconImage, { tintColor: active ? "#2ECC71" : "#888" }]}
      resizeMode="contain"
    />
  </TouchableOpacity>
);

// ─── Legend Item ──────────────────────────────────────────────────────────────
const LegendItem = ({ color, label }: { color: string; label: string }) => (
  <View style={styles.legendItem}>
    <View style={[styles.legendColor, { backgroundColor: color }]} />
    <Text style={styles.legendLabel} numberOfLines={1}>{label}</Text>
  </View>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function UsageScreen() {
  const router = useRouter();
  const [applianceData, setApplianceData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const userId = await AsyncStorage.getItem("userId");
      if (!userId) throw new Error("User ID not found");

      const response = await fetch(
        `${API}/appliance/usage-pattern/${userId}`
      );
      if (!response.ok) throw new Error("Failed to fetch appliances");

      const json = await response.json();
      const raw: any[] = json.data || [];

      // Map API fields → UI fields with color assigned per index
      const mapped = raw.map((item: any, index: number) => ({
        id: String(item.id),
        name: item.appliance_name,
        usage: `${item.usage_hours} hour${item.usage_hours !== 1 ? "s" : ""}`,
        energy: ((item.power_rating * item.quantity) / 1000).toFixed(1),
        totalWatts: item.power_rating * item.quantity,
        imageKey: getImageKey(item.appliance_name),
        color: COLORS[index % COLORS.length],
      }));

      // Sort by energy descending
      mapped.sort((a, b) => b.totalWatts - a.totalWatts);
      // Re-assign colors after sort so rank order matches color order
      mapped.forEach((item, i) => { item.color = COLORS[i % COLORS.length]; });

      setApplianceData(mapped);
    } catch (error) {
      console.error("Usage fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Top 4 in legend individually, rest → "Others"
  const top4 = applianceData.slice(0, 4);
  const rest = applianceData.slice(4);
  const othersWatts = rest.reduce((sum, a) => sum + a.totalWatts, 0);

  const donutSlices: DonutSlice[] = [
    ...top4.map((a) => ({ name: a.name, value: a.totalWatts, color: a.color })),
    ...(othersWatts > 0 ? [{ name: "Others", value: othersWatts, color: "#E6EE9C" }] : []),
  ];

  const legendEntries = [
    ...top4.map((a) => ({ label: a.name, color: a.color })),
    ...(othersWatts > 0 ? [{ label: "Others", color: "#E6EE9C" }] : []),
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#FBFBFB" }}>
      <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft color="black" size={28} strokeWidth={2.5} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Usage</Text>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollPadding}
        >
          {/* CHART CARD */}
          <View style={styles.topCard}>
            <Text style={styles.cardHeader}>Most used appliances</Text>

            {loading ? (
              <ActivityIndicator size="large" color="#2ECC71" style={{ marginVertical: 30 }} />
            ) : applianceData.length === 0 ? (
              <Text style={styles.emptyText}>No appliances found.</Text>
            ) : (
              <View style={styles.chartContainer}>
                {/* DYNAMIC DONUT CHART */}
                <DonutChart slices={donutSlices} />

                {/* DYNAMIC LEGEND */}
                <View style={styles.legendContainer}>
                  {legendEntries.map((entry, i) => (
                    <LegendItem key={i} color={entry.color} label={entry.label} />
                  ))}
                </View>
              </View>
            )}
          </View>

          <Text style={styles.sectionLabel}>Total Usage</Text>

          {loading ? (
            <ActivityIndicator size="large" color="#2ECC71" style={{ marginTop: 50 }} />
          ) : applianceData.length === 0 ? (
            <Text style={styles.emptyText}>No appliances found.</Text>
          ) : (
            applianceData.map((item) => (
              <View key={item.id} style={styles.applianceCard}>
                <View style={styles.row}>
                  <View style={[styles.iconCircle, { borderLeftWidth: 3, borderLeftColor: item.color }]}>
                    <Image
                      source={APPLIANCE_IMAGES[item.imageKey] || APPLIANCE_IMAGES.default}
                      style={styles.applianceIconImage}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={styles.infoCol}>
                    <Text style={styles.nameText}>{item.name.toUpperCase()}</Text>
                    <Text style={styles.usageText}>Usage hours: {item.usage}</Text>
                  </View>
                </View>
                <View style={styles.energyCol}>
                  <Text style={styles.energyValueText}>{item.energy}</Text>
                  <Text style={styles.unitText}>kW</Text>
                </View>
              </View>
            ))
          )}

          {/* View my appliances button */}
          <TouchableOpacity
            style={styles.viewAppliancesBtn}
            onPress={() => router.push("/my-appliances")}
          >
            <Text style={styles.viewAppliancesText}>View my appliances {">"}</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>

      {/* BOTTOM BAR */}
      <View style={styles.bottomBar}>
        <BottomIcon
          imageSource={require("../assets/images/home.png")}
          onPress={() => router.push("/estimatesolar-generation")}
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
          active={true}
        />
        <BottomIcon
          imageSource={require("../assets/images/user.png")}
          onPress={() => router.push("/profile")}
          active={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backButton: { marginRight: 10 },
  headerTitle: { fontSize: 24, fontWeight: "bold", color: "#000" },
  scrollPadding: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 120 },

  // Chart Card
  topCard: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 24,
    marginBottom: 25,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  cardHeader: {
    fontSize: 22,
    color: "#4F4F4F",
    fontWeight: "600",
    marginBottom: 20,
  },
  chartContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  chartInnerAbsolute: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  boltIcon: { width: 30, height: 30, tintColor: "#000" },

  // Legend
  legendContainer: { flex: 1, marginLeft: 25, gap: 12 },
  legendItem: { flexDirection: "row", alignItems: "center" },
  legendColor: { width: 18, height: 18, borderRadius: 2, marginRight: 10 },
  legendLabel: { fontSize: 16, color: "#4F4F4F", fontWeight: "500", flexShrink: 1 },

  // Section
  sectionLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#8E8E93",
    marginBottom: 15,
    marginLeft: 5,
  },
  emptyText: {
    textAlign: "center",
    color: "#BCBCBC",
    fontSize: 15,
    marginTop: 40,
  },

  // Appliance Card
  applianceCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
  },
  row: { flexDirection: "row", alignItems: "center" },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#F8F8F8",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  applianceIconImage: { width: 28, height: 28 },
  infoCol: { marginLeft: 12 },
  nameText: { fontSize: 16, fontWeight: "700", color: "#333" },
  usageText: { fontSize: 12, color: "#BCBCBC", marginTop: 2 },
  energyCol: { flexDirection: "row", alignItems: "baseline" },
  energyValueText: { fontSize: 18, fontWeight: "bold", color: "#000" },
  unitText: { fontSize: 12, color: "#8E8E93", marginLeft: 2 },
  viewAppliancesBtn: { alignSelf: "flex-end", marginTop: 10, marginRight: 5 },
  viewAppliancesText: { color: "#2ECC71", fontWeight: "600", fontSize: 14 },

  // Bottom Bar
  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 85,
    backgroundColor: "#FFF",
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: 15,
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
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