// app/(tabs)/_layout.jsx
import { Redirect, Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';

export default function TabLayout() {
  const { user, loading } = useAuth();

  // ⚠️ If not authenticated, go to auth
  if (!loading && !user) {
    return <Redirect href="/auth" />;
  }

  if (loading) return null; // or loading spinner

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          backgroundColor: '#1a1a1a',
          borderTopWidth: 1,
          borderTopColor: '#333',
          height: 60,
          paddingBottom: 8,
        },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '500' },
      }}
    >
      <Tabs.Screen name="home" options={{ headerShown: false, tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "home" : "home-outline"} size={24} color={color} /> }} />
      <Tabs.Screen name="classwork" options={{ headerShown: false, tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "book" : "book-outline"} size={24} color={color} /> }} />
      <Tabs.Screen name="quiz" options={{ headerShown: false, tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "help-circle" : "help-circle-outline"} size={24} color={color} /> }} />
      <Tabs.Screen name="setting" options={{ headerShown: false, tabBarIcon: ({ color, focused }) => <Ionicons name={focused ? "settings" : "settings-outline"} size={24} color={color} /> }} />
    </Tabs>
  );
}