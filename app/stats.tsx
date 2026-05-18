import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  CheckCircle2,
  ChevronLeft,
  Clock,
  Laptop,
  Sun,
  XCircle,
  Zap,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageSourcePropType,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as Notifications from "expo-notifications"; // ✅ NEW
import { API } from "../services/api.js";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ✅ NEW: Jab app foreground mein ho tab bhi notification dikhao
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,  // ✅ add karein
    shouldShowList: true,    // ✅ add karein
  }),
});

// --- Sub-component: BottomIcon ---
interface BottomIconProps {
  imageSource: ImageSourcePropType;
  onPress: () => void;
  active: boolean;
}

const BottomIcon = ({ imageSource, onPress, active }: BottomIconProps) => (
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

const StatisticsScreen = () => {
  const router = useRouter();

  // --- API State Management ---
  const [loading, setLoading] = useState(true);
  const [statsData, setStatsData] = useState<any>(null);

  const API_BASE_URL = API;

  // ✅ NEW: Notification permission maango
  const registerForNotifications = async (): Promise<boolean> => {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      Alert.alert(
        "Notification Permission",
        "Notifications allow nahi ki gayi. Settings se on karein."
      );
      return false;
    }
    return true;
  };

  // ✅ NEW: API data se notification schedule karo aglay ghante ke liye
  const scheduleHourlyNotification = async (data: any) => {
    const hasPermission = await registerForNotifications();
    if (!hasPermission) return;

    // Pehle saari purani scheduled notifications cancel karo
    await Notifications.cancelAllScheduledNotificationsAsync();

    const solarKw = data?.solar_prediction?.solar_kw ?? 0;
    const criticalLoad = data?.optimization?.critical_load_watts ?? 0;
    const totalUsedWatts = data?.optimization?.total_used_watts ?? 0;
    const applianceStatus = data?.optimization?.appliance_status || {};

    const onAppliances = Object.keys(applianceStatus).filter(
      (k) => applianceStatus[k] === "ON"
    );
    const offAppliances = Object.keys(applianceStatus).filter(
      (k) => applianceStatus[k] === "OFF"
    );

    // Notification text banao
    const onText =
      onAppliances.length > 0
        ? `✅ Chalao: ${onAppliances.join(", ")}`
        : "✅ Koi appliance ON nahi";
    const offText =
      offAppliances.length > 0
        ? `❌ Band karo: ${offAppliances.join(", ")}`
        : "";

    const body = [
      `☀️ Solar: ${solarKw} kW`,
      `⚡ Critical Load: ${criticalLoad}W | Use: ${totalUsedWatts}W`,
      onText,
      offText,
    ]
      .filter(Boolean)
      .join("\n");

    // Aglay ghante ki shuruat calculate karo
    const nextHour = new Date();
    nextHour.setHours(nextHour.getHours() + 1, 0, 0, 0);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "⚡ Energy Update — Agla Ghanta",
        body: body,
        sound: true,
      },
      trigger: {
        date: nextHour,
      },
    });

    console.log(
      "✅ Notification scheduled for:",
      nextHour.toLocaleTimeString()
    );
  };

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const USER_ID = await AsyncStorage.getItem("userId");
      setLoading(true);
      const response = await fetch(
        `${API_BASE_URL}/optimization/status/${USER_ID}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data from backend");
      }

      const data = await response.json();
      console.log("Data from Backend:", data);
      setStatsData(data);

      // ✅ NEW: Data milte hi notification schedule karo
      await scheduleHourlyNotification(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
      Alert.alert("Error", "Could not load statistics. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // --- Helper: Next Hour Time Window ---
  const getNextHourWindow = () => {
    const now = new Date();
    const nextHour = new Date(now);
    nextHour.setHours(now.getHours() + 1, 0, 0, 0);
    const endHour = new Date(nextHour);
    endHour.setHours(nextHour.getHours() + 1);

    const formatOptions: Intl.DateTimeFormatOptions = {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };
    return `${nextHour.toLocaleTimeString([], formatOptions)} - ${endHour.toLocaleTimeString([], formatOptions)}`;
  };

  // --- Dynamic Data Extraction ---
  const solarKw = statsData?.solar_prediction?.solar_kw ?? 0;
  const criticalLoad = statsData?.optimization?.critical_load_watts ?? 0;
  const totalUsedWatts = statsData?.optimization?.total_used_watts ?? 0;

  const isSolarLowerThanCritical =
    (statsData?.solar_prediction?.solar_watts || 0) < criticalLoad;

  const applianceStatus = statsData?.optimization?.appliance_status || {};
  const recommendedAppliances = Object.keys(applianceStatus).filter(
    (key) => applianceStatus[key] === "ON"
  );
  const avoidedAppliances = Object.keys(applianceStatus).filter(
    (key) => applianceStatus[key] === "OFF"
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft color="black" size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Statistics</Text>
      </View>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Text style={{ marginTop: 10, color: "#666" }}>
            Loading insights...
          </Text>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.subHeader}>Next hour Energy insights</Text>

          {/* Prediction Window Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Clock size={20} color="#666" />
              <Text style={styles.cardTitle}>Prediction Window</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.row}>
              <Sun size={32} color="#FDB813" />
              <View style={styles.rowTextContainer}>
                <Text style={styles.boldText}>
                  Next Hour: {getNextHourWindow()}
                </Text>
                <Text style={styles.grayText}>
                  Estimated solar production: {solarKw} kW
                </Text>
              </View>
            </View>
          </View>

          {/* Estimated Load Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Zap size={20} color="#4CAF50" />
              <Text style={styles.cardTitle}>Estimated Load - Next hour</Text>
            </View>
            <View style={styles.divider} />

            {recommendedAppliances.length > 0 ? (
              recommendedAppliances.map((appName, index) => (
                <View key={index} style={styles.loadRow}>
                  <Text style={styles.loadLabel} numberOfLines={1}>
                    {appName}
                  </Text>
                  <View style={styles.progressBarBg}>
                    <View
                      style={[
                        styles.progressBarFill,
                        { width: "100%", backgroundColor: "#C0FF00" },
                      ]}
                    />
                  </View>
                  <Text style={styles.loadValue}>ON</Text>
                </View>
              ))
            ) : (
              <Text style={styles.grayText}>No active load recommendations.</Text>
            )}

            <View style={styles.divider} />
            <Text style={styles.criticalLoad}>Critical Load: {criticalLoad}W</Text>
            <Text
              style={[
                styles.criticalLoad,
                { color: "#666", fontSize: 13, marginTop: 5 },
              ]}
            >
              Total Projected Use: {totalUsedWatts}W
            </Text>
          </View>

          {/* Appliance Recommendation Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Laptop size={20} color="#666" />
              <Text style={styles.cardTitle}>Appliance Recommendation</Text>
            </View>

            {avoidedAppliances.map((appName, index) => (
              <View key={`avoid-${index}`} style={styles.recommendationItem}>
                <XCircle size={22} color="#FF5252" />
                <Text style={styles.recText}>{appName} - Turn Off</Text>
                <Text style={[styles.recValue, { color: "#FF5252" }]}>OFF</Text>
              </View>
            ))}

            {recommendedAppliances.map((appName, index) => (
              <View key={`rec-${index}`} style={styles.recommendationItem}>
                <CheckCircle2 size={22} color="#4CAF50" />
                <Text style={styles.recText}>{appName}</Text>
                <Text style={[styles.recValue, { color: "#4CAF50" }]}>ON</Text>
              </View>
            ))}

            {avoidedAppliances.length === 0 &&
              recommendedAppliances.length === 0 && (
                <Text style={styles.grayText}>
                  No recommendations available right now.
                </Text>
              )}
          </View>

          {/* Personalized Tips Section */}
          <View style={styles.tipsSection}>
            <Text style={styles.tipsTitle}>Recommendations</Text>
            <Text style={styles.tipsSubtitle}>
              Personalized tips for optimizing energy
            </Text>

            <View style={styles.tipCardBorder}>
              <View style={styles.tipCardInner}>
                <Text style={styles.tipText}>
                  {isSolarLowerThanCritical
                    ? "Solar generation is lower than critical load. Avoid running high power appliances this hour."
                    : "Solar generation looks good! You can comfortably run your appliances."}
                </Text>
                <Text style={styles.todayLabel}>Today</Text>
              </View>
            </View>

            <LinearGradient
              colors={["#1B9C1B", "#C0FF00"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientTipCard}
            >
              <Text style={styles.gradientTipText}>
                Shift high load usage to peak solar hours (12 PM - 3 PM) to
                maximize savings.
              </Text>
              <Text style={styles.todayLabelWhite}>Today</Text>
            </LinearGradient>
          </View>
        </ScrollView>
      )}

      {/* Consistent Bottom Bar */}
      <View style={styles.bottomBar}>
        <BottomIcon
          imageSource={require("../assets/images/home.png")}
          onPress={() => router.push("/estimatesolar-generation")}
          active={false}
        />
        <BottomIcon
          imageSource={require("../assets/images/bar-chart.png")}
          onPress={() => router.push("/stats")}
          active={true}
        />
        <BottomIcon
          imageSource={require("../assets/images/clock.png")}
          onPress={() => router.push("/usage")}
          active={false}
        />
        <BottomIcon
          imageSource={require("../assets/images/user.png")}
          onPress={() => router.push("/profile")}
          active={false}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 45,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 10,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  subHeader: {
    fontSize: 16,
    color: "#888",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
    color: "#333",
  },
  divider: {
    height: 1,
    backgroundColor: "#EEE",
    marginVertical: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowTextContainer: {
    marginLeft: 15,
  },
  boldText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
  },
  grayText: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  loadRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
  },
  loadLabel: {
    width: 80,
    fontSize: 14,
    color: "#444",
  },
  progressBarBg: {
    flex: 1,
    height: 10,
    backgroundColor: "#222",
    borderRadius: 5,
    marginHorizontal: 10,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 5,
  },
  loadValue: {
    width: 35,
    fontSize: 13,
    color: "#4CAF50",
    fontWeight: "bold",
    textAlign: "right",
  },
  criticalLoad: {
    fontSize: 15,
    color: "#444",
    textAlign: "left",
    paddingLeft: 5,
    fontWeight: "bold",
  },
  recommendationItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
  },
  recText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#444",
  },
  recValue: {
    fontWeight: "600",
    fontSize: 14,
  },
  tipsSection: {
    marginTop: 10,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  tipsSubtitle: {
    fontSize: 14,
    color: "#888",
    marginBottom: 15,
  },
  tipCardBorder: {
    borderWidth: 2,
    borderColor: "#C0FF00",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  tipCardInner: {
    minHeight: 80,
    justifyContent: "space-between",
  },
  tipText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#111",
    lineHeight: 20,
  },
  gradientTipCard: {
    borderRadius: 15,
    padding: 15,
    minHeight: 100,
    justifyContent: "space-between",
  },
  gradientTipText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#000",
    lineHeight: 20,
  },
  todayLabel: {
    color: "#AAA",
    fontSize: 12,
    marginTop: 10,
  },
  todayLabelWhite: {
    color: "rgba(0,0,0,0.5)",
    fontSize: 12,
    marginTop: 10,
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

export default StatisticsScreen;