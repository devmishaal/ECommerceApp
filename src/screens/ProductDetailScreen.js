import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, Heart } from 'lucide-react-native';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import CustomButton from '../components/CustomButton';
import apiHandler from '../utils/apiHandler';

const ProductDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { productId } = route.params;
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProductDetails();
  }, []);

  // const fetchProductDetails = async () => {
  //   try {
  //     const res = await fetch(`https://fakestoreapi.com/products/${productId}`);
  //     const data = await res.json();
  //     setProduct(data);
  //   } catch (error) {
  //     console.error('Failed to load product:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const fetchProductDetails = async () => {
    const res = await apiHandler(
      `https://fakestoreapi.com/products/${productId}`,
    );
    setProduct(res);
    setLoading(false);
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#704F38" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View style={styles.backButton}>
            <ArrowLeft size={24} color="#1F2029" />
          </View>
        </TouchableOpacity>
        <Text style={styles.title}>Product Details</Text>
        <TouchableOpacity
          onPress={() => {
            toggleWishlist(product);
            navigation.navigate('BottomTabNavigator', {
              screen: 'WishlistScreen',
            });
          }}
          style={styles.backButton}
        >
          <Heart
            fill={isWishlisted(product.id) ? '#704F38' : 'none'}
            color={isWishlisted(product.id) ? '#704F38' : '#1F2029'}
            size={23}
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.infoContainer}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <Text style={styles.productdetailtext}>Product Details:</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.button}>
        <CustomButton
          title="Add to Cart"
          onPress={() => {
            addToCart(product);
            navigation.navigate('BottomTabNavigator', {
              screen: 'CartScreen',
            });
          }}
        />
      </View>
    </View>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    width: 35,
    height: 35,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: 350,
  },
  infoContainer: {
    backgroundColor: '#fff9f4',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    padding: 20,
    zIndex: 10,
    elevation: 10,
    shadowRadius: 25,
    shadowColor: 'black',
    paddingBottom: 30,
  },

  category: {
    color: '#797979',
    fontSize: 16,
    fontFamily: 'Lora-Regular',
  },
  title: {
    fontSize: 22,
    fontFamily: 'Lora-Bold',
    color: '#1F2029',
  },
  price: {
    fontSize: 17,
    color: '#704F38',
    fontFamily: 'Lora-SemiBold',
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#797979',
    fontFamily: 'Lora-Medium',
    lineHeight: 20,
    marginBottom: 20,
  },
  productdetailtext: {
    fontSize: 18,
    fontFamily: 'Lora-Medium',
    textDecorationLine: 'underline',
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    zIndex: 10,
    justifyContent: 'space-between',
    backgroundColor: '#fff9f4',
    borderEndEndRadius: 25,
    borderStartEndRadius: 25,
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    elevation: 9,
    shadowRadius: 25,
    shadowColor: 'black',
  },
  button: {
    backgroundColor: '#fff',
    padding: 15,
    elevation: 9,
    shadowRadius: 25,
    shadowColor: 'black',
  },
});
