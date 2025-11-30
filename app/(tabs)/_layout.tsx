import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { useCart } from '../../context/CartContext';

export default function TabLayout() {
  const { items } = useCart();
  return (
    <Tabs
      screenOptions={{
        headerShown: false, // Kita sembunyiin header default tab
        tabBarStyle: {
          backgroundColor: '#1F1F1F', // Warna background tab bar gelap
          borderTopColor: '#333',
          height: 80,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#FFA500', // Warna icon pas aktif (Orange)
        tabBarInactiveTintColor: '#888', // Warna icon pas gak aktif (Abu)
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarBadge: items.length > 0 ? items.length : undefined, // Logic Badge (Angka Merah)
          tabBarBadgeStyle: { backgroundColor: '#FFA500', color: 'black' },
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'cart' : 'cart-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'person' : 'person-outline'} size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}