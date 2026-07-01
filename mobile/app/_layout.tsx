import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: { backgroundColor: "#4c1d95", borderTopColor: "#7c3aed" },
        tabBarActiveTintColor: "#f59e0b",
        tabBarInactiveTintColor: "#c4b5fd",
        headerStyle: { backgroundColor: "#4c1d95" },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "800", fontSize: 20 },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: () => <Text style={{ fontSize: 20 }}>🏠</Text> }} />
      <Tabs.Screen name="letters" options={{ title: "Letters", tabBarIcon: () => <Text style={{ fontSize: 20 }}>🔤</Text> }} />
      <Tabs.Screen name="numbers" options={{ title: "Numbers", tabBarIcon: () => <Text style={{ fontSize: 20 }}>🔢</Text> }} />
      <Tabs.Screen name="quiz" options={{ title: "Quiz", tabBarIcon: () => <Text style={{ fontSize: 20 }}>🧠</Text> }} />
    </Tabs>
  );
}
