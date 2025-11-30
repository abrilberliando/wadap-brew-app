import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // Import ini

export default function Profile() {
  return (
    // Ganti jadi SafeAreaView
    <SafeAreaView style={styles.container}>
      <View style={styles.profileHeader}>
        <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }} 
            style={styles.avatar} 
        />
        <Text style={styles.name}>Wadap G</Text>
        <Text style={styles.role}>Coffee Enthusiast ☕</Text>
      </View>

      <View style={styles.menuContainer}>
        <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="settings-outline" size={24} color="#fff" />
            <Text style={styles.menuText}>Pengaturan</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="receipt-outline" size={24} color="#fff" />
            <Text style={styles.menuText}>Riwayat Pesanan</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="log-out-outline" size={24} color="#FF4444" />
            <Text style={[styles.menuText, { color: '#FF4444' }]}>Keluar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingHorizontal: 20, // Ganti padding jadi horizontal aja
  },
  profileHeader: {
    alignItems: 'center',
    marginTop: 40, // Kurangi margin top karena udah ada SafeArea
    marginBottom: 40,
  },
  // ... sisanya sama
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#FFA500',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  role: {
    fontSize: 16,
    color: '#aaa',
  },
  menuContainer: {
    backgroundColor: '#1F1F1F',
    borderRadius: 16,
    padding: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  menuText: {
    fontSize: 16,
    color: '#fff',
    marginLeft: 16,
    fontWeight: '500',
  },
});