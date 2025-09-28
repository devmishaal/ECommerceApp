import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import Geolocation from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomSearchBar from '../components/CustomSearchBar';
import ProductCard from '../components/ProductCard';
import FilterModal from '../components/FilterModal';
import apiHandler from '../utils/apiHandler';
import { BellRing, MapPin } from 'lucide-react-native';

const filters = ['All', 'Women', 'Men', 'Jewelery', 'Electronics', 'Newest'];

const HomeScreen = () => {
  const [currentCity, setCurrentCity] = useState('Fetching...');
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [products, setProducts] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const navigation = useNavigation();

  const bannerImages = [
    require('../assets/images/banner1.jpg'),
    require('../assets/images/banner2.jpg'),
    require('../assets/images/banner3.jpg'),
     require('../assets/images/banner4.jpg'),
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      const json = await response.json();
      setProducts(json);
      setFilteredProducts(json);
    } catch (err) {
      console.error('Product fetch failed:', err);
    }
  };

// const fetchProducts = async () => {
//   const res =  await apiHandler('https://fakestoreapi.com/products');
//   setProducts(res)
//   setFilteredProducts(res)
// }
  
  const handleFilterPress = filter => {
    setSelectedFilter(filter);

    if (filter === 'All') {
      setFilteredProducts(products);
    } else if (filter === 'Men') {
      const manProducts = products.filter(
        item => item.category === "men's clothing",
      );
      setFilteredProducts(manProducts);
    } else if (filter === 'Women') {
      const womenProducts = products.filter(
        item => item.category === "women's clothing",
      );
      setFilteredProducts(womenProducts);
    } else if (filter === 'Jewelery') {
      const jeweleryproducts = products.filter(
        item => item.category === 'jewelery',
      );
      setFilteredProducts(jeweleryproducts);
    } else if (filter === 'Electronics') {
      const eproducts = products.filter(
        item => item.category === 'electronics',
      );
      setFilteredProducts(eproducts);
    } else {
      setFilteredProducts(products);
    }
  };

  const handleSearch = query => {
    setSearchQuery(query);

    if (query.trim() === '') {
      handleFilterPress(selectedFilter);
      return;
    }

    const filtered = products.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()),
    );

    setFilteredProducts(filtered);
  };

  const getCurrentLocation = async () => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Location permission denied');
          return;
        }
      }

      Geolocation.getCurrentPosition(
        async position => {
          const { latitude, longitude } = position.coords;
          const apiKey = 'a9e69cf557ecfe6ddbf4e72af2e21b2a';
          const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${apiKey}`,
          );
          const data = await response.json();
          if (data && data.length > 0) {
            setCurrentCity(data[0].name);
          }
        },
        error => {
          console.log('Error getting location:', error);
        },
      );
    } catch (error) {
      console.log('Error:', error);
    }
  };

  const handleFilterApply = ({ gender, sort, priceRange }) => {
    let updated = [...products];

    if (gender === 'Man') {
      updated = updated.filter(p => p.category === "men's clothing");
    } else if (gender === 'Women') {
      updated = updated.filter(p => p.category === "women's clothing");
    }

    if (priceRange) {
      const [min, max] = priceRange;
      updated = updated.filter(p => p.price >= min && p.price <= max);
    }

    if (sort === 'Price: Low to High') {
      updated.sort((a, b) => a.price - b.price);
    } else if (sort === 'Price: High to Low') {
      updated.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(updated);
    setIsFilterVisible(false);
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <View style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={{ flexDirection: 'column', justifyContent: 'center' }}>
          <Text style={styles.location}>Location</Text>
          <View style={styles.locationWrapper}>
            <MapPin size={18} color="#704F38" />
            <Text style={styles.locationText}>{currentCity} ▼</Text>
          </View>
        </View>
        <TouchableOpacity>
          <View style={styles.bellicon}>
            <BellRing size={22} color="#1F2029" />
          </View>
        </TouchableOpacity>
      </View>

      <CustomSearchBar
        value={searchQuery}
        onChangeText={text => {
          setSearchQuery(text);
          handleSearch(text);
        }}
        onFilterPress={() => setIsFilterVisible(true)}
      />

      <FilterModal
        visible={isFilterVisible}
        onClose={() => setIsFilterVisible(false)}
        onApply={handleFilterApply}
      />

      <ScrollView>
        <View
          style={{
            // marginTop: 20,
            justifyContent: 'center',
            alignSelf: 'center',
          }}
        >
          <Carousel
            loop={true}
            width={330}
            height={118}
            autoPlay
            snapEnabled={true}
            pagingEnabled={true}
            scrollAnimationDuration={1500}
            data={bannerImages}
            renderItem={({ item }) => (
              <Image
                source={item}
                style={styles.bannerImage}
                resizeMode="cover"
              />
            )}
          />
        </View>

        {/* <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Category</Text>
            <Text style={styles.seeAll}>See All</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((item, index) => (
              <TouchableOpacity key={index} style={styles.categoryItem}>
                <Text style={styles.categoryText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View> */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Flash Sale</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filters.map((filter, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.filterButton,
                  selectedFilter === filter && styles.filterButtonActive,
                ]}
                onPress={() => [
                  setSelectedFilter(filter),
                  handleFilterPress(filter),
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    selectedFilter === filter && styles.filterTextActive,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <FlatList
            data={filteredProducts}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
            scrollEnabled={false}
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <ProductCard
                image={item.image}
                title={item.title}
                price={item.price}
                // categories={item.category}
                onPress={() =>
                  navigation.navigate('ProductDetailScreen', {
                    productId: item.id,
                  })
                }
              />
            )}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    backgroundColor: '#fff9f4',
    flex: 1,
  },
  header: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  locationWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 16,
    fontFamily: 'Lora-Regular',
    color: '#1F2029',
    marginLeft: 6,
  },

  filterIcon: {
    backgroundColor: '#704F38',
    padding: 11,
    marginLeft: 10,
    borderRadius: 12,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  section: {
    marginTop: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    alignItems: 'center',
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
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Lora-Bold',
    color: '#1F2029',
  },
  seeAll: {
    fontSize: 14,
    fontFamily: 'Lora-Regular',
    color: '#704F38',
  },
  categoryItem: {
    backgroundColor: '#f2e8dc',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 10,
  },
  categoryText: {
    fontFamily: 'Lora-Regular',
    color: '#6b4e3d',
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: '#eee3d0',
    borderRadius: 20,
    marginRight: 10,
    marginTop: 10,
  },
  filterButtonActive: {
    backgroundColor: '#704F38',
  },
  filterText: {
    fontFamily: 'Lora-Regular',
    color: '#4b2e2e',
  },
  filterTextActive: {
    color: '#fff',
  },
  location: {
    color: '#797979',
    fontFamily: 'Lora-Regular',
    fontSize: 14,
  },
});
