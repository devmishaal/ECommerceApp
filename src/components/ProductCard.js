import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const ProductCard = ({ image, title, price, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: image }} style={styles.image} />
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <Text style={styles.price}>${price}</Text>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 14,
    width: 155,
    elevation: 5,
    marginHorizontal: 5,
    marginTop: 17,
  },
  image: {
    width: '100%',
    height: 120,
    resizeMode: 'contain',
    borderRadius: 12,
  },
  title: {
    marginTop: 8,
    fontFamily: 'Lora-Regular',
    fontSize: 14,
    color: '#2d1c10',
  },
  price: {
    marginTop: 4,
    fontFamily: 'Lora-Bold',
    fontSize: 16,
    color: '#6b3d2b',
  },
});
