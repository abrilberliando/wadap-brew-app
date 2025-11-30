// 1. Ganti import View dengan SafeAreaView
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // Import dari sini
import { coffees } from '../../constants/coffee';

export default function Home() {
  const renderItem = ({ item }: { item: any }) => (
    <Link 
      href={{
        pathname: "/details/[id]",
        params: { id: item.id }
      }} 
      asChild
    >
      <TouchableOpacity style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.cardImage} />
        <View style={styles.cardContent}>
            <View>
                <Text style={styles.cardTitle}>{item.name}</Text>
                <Text style={styles.cardPrice}>{item.price}</Text>
            </View>
            <View style={styles.ratingBadge}>
                <Ionicons name="star" size={14} color="#FFD700" style={{ marginRight: 4 }} />
                <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
        </View>
      </TouchableOpacity>
    </Link>
  );

  return (
    // 2. Ganti View pembungkus utama jadi SafeAreaView
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
         <Text style={styles.greeting}>Wadap, G! 👋</Text>
         <Text style={styles.subtitle}>List kopi andalan hari ini:</Text>
      </View>

      <FlatList
        data={coffees}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // padding: 20, <-- Hapus padding bawaan container kalo dirasa kejauhan, atau sesuaikan
    paddingHorizontal: 20, // Pake horizontal aja biar atas bawah diatur SafeArea
    backgroundColor: '#121212',
  },
  header: {
    marginTop: 10, // Tambah dikit biar napas
    marginBottom: 20,
  },
  // ... sisanya sama
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#aaa',
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#1F1F1F',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333',
  },
  cardImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  cardContent: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  cardPrice: {
    fontSize: 16,
    color: '#FFA500',
    fontWeight: '600',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 14,
  },
});