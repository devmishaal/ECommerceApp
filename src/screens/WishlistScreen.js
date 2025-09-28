import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useWishlist } from '../context/WishlistContext';
import { ArrowLeft, Heart } from 'lucide-react-native';

const screenWidth = Dimensions.get('window').width;

const categories = ['All', 'Women', 'Man', 'Jewelery', 'Electronics'];

const WishlistScreen = ({ navigation }) => {
  const { wishlist, toggleWishlist } = useWishlist();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const getFilteredData = () => {
    switch (selectedCategory) {
      case 'Man':
        return wishlist.filter(item => item.category === "men's clothing");
      case 'Women':
        return wishlist.filter(item => item.category === "women's clothing");
      case 'Jewelery':
        return wishlist.filter(item => item.category === 'jewelery');
      case 'Electronics':
        return wishlist.filter(item => item.category === 'electronics');
      case 'All':
      default:
        return wishlist;
    }
  };

  const filteredData = getFilteredData();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View style={styles.bellicon}>
            <ArrowLeft size={24} color="#1F2029" />
          </View>
        </TouchableOpacity>
        <Text style={styles.heading}>My Wishlist</Text>
        <View style={{ width: 38 }} />
      </View>

      <View style={styles.categoryWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {filteredData.length === 0 ? (
        <Text style={styles.empty}>No items in this category</Text>
      ) : (
        <FlatList
          data={filteredData}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          contentContainerStyle={{ padding: 16 }}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate('ProductDetailScreen', {
                  productId: item.id,
                })
              }
            >
              <View style={styles.imageContainer}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.heartIcon}>
                  <TouchableOpacity onPress={() => toggleWishlist(item)}>
                    <Heart size={16} color="#704F38" fill="#704F38" />
                  </TouchableOpacity>
                </View>
              </View>
              <Text numberOfLines={1} style={styles.title}>
                {item.title}
              </Text>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              {/* <Text style={styles.rating}>⭐ {item.rating?.rate || 4.5}</Text> */}
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

export default WishlistScreen;

const CARD_WIDTH = (screenWidth - 48) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff9f4',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  heading: {
    fontSize: 18,
    fontFamily: 'Lora-SemiBold',
    color: '#1F2029',
  },
  empty: {
    fontFamily: 'Lora-Regular',
    fontSize: 16,
    color: '#797979',
    marginTop: 40,
    textAlign: 'center',
  },
  bellicon: {
    borderWidth: 1,
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#adadadff',
    borderRadius: 25,
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    margin: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EDEDED',
    backgroundColor: 'white',
  },
  categoryActive: {
    backgroundColor: '#704F38',
  },
  categoryText: {
    fontSize: 14,
    fontFamily: 'Lora-Regular',
    color: '#1F2029',
  },
  categoryTextActive: {
    color: '#fff',
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#fdfcfc',
    borderRadius: 14,
    padding: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#EDEDED',
    shadowColor: '#000',
    shadowRadius: 14,
    elevation: 5,
  },
  imageContainer: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 10,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  heartIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 4,
    elevation: 2,
  },
  title: {
    fontFamily: 'Lora-SemiBold',
    fontSize: 14,
    color: '#1F2029',
    marginBottom: 4,
  },
  price: {
    fontFamily: 'Lora-Regular',
    fontSize: 13,
    color: '#704F38',
  },
  rating: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
 categoryWrapper: {
  // paddingVertical: 10,
  paddingLeft: 10,
},
categoryScroll: {
  alignItems: 'center',
},

});
