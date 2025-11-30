import { Stack } from 'expo-router';
import { CartProvider } from '../context/CartContext'; // Import Provider

export default function RootLayout() {
  return (
    // Bungkus Stack dengan CartProvider
    <CartProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1F1F1F',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
              backgroundColor: '#121212'
          }
        }}
      >
        <Stack.Screen 
          name="(tabs)" 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="details/[id]" 
          options={{ title: 'Detail Menu' }} 
        />
      </Stack>
    </CartProvider>
  );
}