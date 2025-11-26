import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootStackParamList } from "../types/navigation";

type WelcomeScreenProps = NativeStackScreenProps<RootStackParamList, "Welcome">;

const heroLines = [
  { label: "Plan", icon: "🗂️" },
  { label: "Prioritize", icon: "⚡" },
  { label: "Progress", icon: "🚀" },
] as const;

const WelcomeScreen = ({ navigation }: WelcomeScreenProps) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.kicker}>TO-DO</Text>
        <View style={styles.headingList}>
          {heroLines.map(({ label, icon }) => (
            <View key={label} style={styles.headingRow}>
              <Text style={styles.heading}>{label}</Text>
              <Text style={styles.headingIcon}>{icon}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.copy}>
          Create a to-do list, set your priorities, and check off tasks as you
          complete them.
        </Text>
        <Pressable
          testID="create-todo-list"
          accessibilityRole="button"
          style={styles.cta}
          onPress={() => navigation.navigate("TodoList")}
        >
          <Text style={styles.ctaText}>Create to-do list</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#05060A",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  kicker: {
    color: "#8F95B2",
    textTransform: "uppercase",
    letterSpacing: 2,
    fontWeight: "700",
    marginBottom: 12,
  },
  headingList: {
    marginBottom: 12,
  },
  heading: {
    fontSize: 36,
    fontWeight: "800",
    color: "#FFFFFF",
    marginRight: 12,
  },
  headingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  headingIcon: {
    fontSize: 36,
    color: "#FAF9FF",
  },
  copy: {
    color: "#B4B6D2",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 32,
  },
  cta: {
    backgroundColor: "#686DFF",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },
  ctaText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
