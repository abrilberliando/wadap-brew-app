import React, { createContext, useContext, useEffect, useState } from 'react';
// 1. Import AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage';

type CartItem = {
  id: string;
  name: string;
  price: string;
  image: string;
  quantity: number;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (item: any) => void;
  removeFromCart: (id: string) => void;
  getTotalPrice: () => string;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  // Kita butuh state ini biar gak "Save" data kosong pas aplikasi baru loading
  const [isLoaded, setIsLoaded] = useState(false); 

  // LOGIC 1: LOAD DATA DARI HP (Jalan cuma sekali pas awal buka)
  useEffect(() => {
    const loadCartData = async () => {
      try {
        const savedCart = await AsyncStorage.getItem('@wadapbrew_cart');
        if (savedCart) {
          // Kalo ada data, ubah dari String JSON balik ke Object
          setItems(JSON.parse(savedCart));
        }
      } catch (error) {
        console.error("Gagal load data keranjang:", error);
      } finally {
        // Tandain kalo proses loading udah selesai
        setIsLoaded(true);
      }
    };

    loadCartData();
  }, []);

  // LOGIC 2: SAVE DATA KE HP (Jalan tiap kali 'items' berubah)
  useEffect(() => {
    // Cuma simpen kalo proses loading awal udah selesai
    if (isLoaded) {
      const saveCartData = async () => {
        try {
          // Ubah Object 'items' jadi String JSON biar bisa disimpen
          await AsyncStorage.setItem('@wadapbrew_cart', JSON.stringify(items));
        } catch (error) {
          console.error("Gagal simpen data keranjang:", error);
        }
      };
      saveCartData();
    }
  }, [items, isLoaded]); // <- Perhatiin dependency array-nya

  const addToCart = (product: any) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  const getTotalPrice = () => {
    let total = 0;
    items.forEach((item) => {
      const priceNumber = parseInt(item.price.replace(/[^0-9]/g, ''));
      total += priceNumber * item.quantity;
    });
    return `Rp ${total.toLocaleString('id-ID')}`;
  };

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, getTotalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}