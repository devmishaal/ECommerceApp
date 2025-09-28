import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    loadWishlist();
  }, []);

  useEffect(() => {
    saveWishlist(wishlist);
  }, [wishlist]);

  const saveWishlist = async (data) => {
    try {
      await AsyncStorage.setItem('@wishlist', JSON.stringify(data));
    } catch (e) {
      console.log('Error saving wishlist', e);
    }
  };

  const loadWishlist = async () => {
    try {
      const json = await AsyncStorage.getItem('@wishlist');
      if (json !== null) {
        setWishlist(JSON.parse(json));
      }
    } catch (e) {
      console.log('Error loading wishlist', e);
    }
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.find(item => item.id === product.id);
    if (exists) {
      setWishlist(prev => prev.filter(item => item.id !== product.id));
    } else {
      setWishlist(prev => [...prev, product]);
    }
  };

  const isWishlisted = (id) => {
    return wishlist.some(item => item.id === id);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, toggleWishlist, isWishlisted }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
