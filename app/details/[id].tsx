import { Ionicons } from '@expo/vector-icons'; // Import Icon
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { coffees } from '../../constants/coffee';
import { useCart } from '../../context/CartContext';

export default function DetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const coffee = coffees.find((c) => c.id === id);

  const { addToCart } = useCart();

  if (!coffee) {
    return (
      <View style={styles.container}>
        <Text style={styles.textWhite}>Menu tidak ditemukan, G.</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: coffee.name }} />
      
      <ScrollView style={styles.container}>
        <Image source={{ uri: coffee.image }} style={styles.image} />
        
        <View style={styles.content}>
          <View style={styles.titleRow}>
             <Text style={styles.title}>{coffee.name}</Text>
             {/* Rating pake Icon */}
             <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Ionicons name="star" size={20} color="#FFD700" style={{ marginRight: 4 }} />
                <Text style={styles.rating}>{coffee.rating}</Text>
             </View>
          </View>
          
          <Text style={styles.price}>{coffee.price}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Deskripsi</Text>
          <Text style={styles.description}>{coffee.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => {
            // Panggil fungsi addToCart
            addToCart(coffee);
            
            // Alert konfirmasi
            Alert.alert(
                "Berhasil Masuk Keranjang! 🛒", 
                `${coffee?.name} udah diamankan.`,
                [
                    { text: "Pesen Lagi", style: "cancel" },
                    { 
                        text: "Lihat Keranjang", 
                        onPress: () => router.push('/cart') 
                    } 
                ]
            );
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Ionicons name="cart" size={24} color="#000" style={{ marginRight: 8 }} />
            <Text style={styles.buttonText}>Order Sekarang</Text>
          </View>
        </TouchableOpacity>
      </View>
    </> // Penutup fragm
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  textWhite: {
    color: '#fff',
  },
  image: {
    width: '100%',
    height: 350,
    resizeMode: 'cover',
  },
  content: {
    padding: 24,
    paddingBottom: 100,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  rating: {
    fontSize: 18,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  price: {
    fontSize: 22,
    color: '#FFA500',
    fontWeight: '600',
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#333',
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ddd',
    marginBottom: 8,
    marginTop: 10,
  },
  description: {
    fontSize: 16,
    color: '#aaa',
    lineHeight: 24,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#121212',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  button: {
    backgroundColor: '#FFA500',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
});