import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  Keyboard,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ArrowLeft, Search } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

const RECENT_KEY = '@recent_searches';

const SearchScreen = () => {
  const navigation = useNavigation();
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetchProducts();
    loadRecentSearches();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('https://fakestoreapi.com/products');
      const data = await res.json();
      setProducts(data);
      setFiltered(data);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  const loadRecentSearches = async () => {
    try {
      const saved = await AsyncStorage.getItem(RECENT_KEY);
      if (saved) setRecentSearches(JSON.parse(saved));
    } catch (e) {
      console.error('Loading recent failed:', e);
    }
  };

  const saveRecentSearch = async newList => {
    try {
      await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(newList));
    } catch (e) {
      console.error('Saving recent failed:', e);
    }
  };

  const handleSearch = text => {
    setQuery(text);
    if (!text.trim()) {
      setFiltered([]);
      return;
    }
    const result = products.filter(item =>
      item.title.toLowerCase().includes(text.toLowerCase())
    );
    setFiltered(result);
  };

  const submitSearch = async () => {
    if (!query.trim()) return;

    const newList = [query, ...recentSearches.filter(i => i !== query)];
    const trimmed = newList.slice(0, 5);
    setRecentSearches(trimmed);
    await saveRecentSearch(trimmed);

    const result = products.filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(result);
    Keyboard.dismiss();
  };

  const onRecentPress = async item => {
    setQuery(item);
    const result = products.filter(product =>
      product.title.toLowerCase().includes(item.toLowerCase())
    );
    setFiltered(result);

    const newList = [item, ...recentSearches.filter(i => i !== item)];
    const trimmed = newList.slice(0, 5);
    setRecentSearches(trimmed);
    await saveRecentSearch(trimmed);
  };

  const clearRecents = async () => {
    setRecentSearches([]);
    await AsyncStorage.removeItem(RECENT_KEY);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View style={styles.iconWrapper}>
            <ArrowLeft size={22} color="#1F2029" />
          </View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
        <View style={{ width: 38 }} />
      </View>

      <View style={{ paddingHorizontal: 16 }}>
        <View style={styles.inputWrapper}>
          <Search size={20} color="#704F38" />
          <TextInput
            placeholder="Search product..."
            placeholderTextColor="#797979"
            style={styles.input}
            value={query}
            onChangeText={handleSearch}
            onSubmitEditing={submitSearch}
            returnKeyType="search"
          />
        </View>

        {recentSearches.length > 0 && query.trim() === '' && (
          <View style={styles.recentContainer}>
            <View style={styles.recentHeader}>
              <Text style={styles.sectionTitle}>Recent Searches</Text>
              <TouchableOpacity onPress={clearRecents}>
                <Text style={styles.clearAll}>Clear All</Text>
              </TouchableOpacity>
            </View>

            {recentSearches.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.recentItem}
                onPress={() => onRecentPress(item)}
              >
                <Search size={16} color="#704F38" style={{ marginRight: 8 }} />
                <Text style={styles.recentText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <FlatList
          data={filtered}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 30 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('ProductDetailScreen', {
                    productId: item.id,
                  })
                }
                style={{ flexDirection: 'row', alignItems: 'center' }}
              >
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={{ flex: 1 }}>
                  <Text numberOfLines={1} style={styles.title}>
                    {item.title}
                  </Text>
                  <Text style={styles.price}>${item.price}</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff9f4' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Lora-Bold',
    color: '#1F2029',
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#adadadff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 12,
    paddingVertical: 2,
    borderRadius: 25,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Lora-Regular',
    marginLeft: 10,
    color: '#1F2029',
  },
  recentContainer: {
    marginTop: 10,
    marginBottom: 20,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'Lora-Bold',
    color: '#704F38',
  },
  clearAll: {
    fontSize: 14,
    color: '#9A775E',
    fontFamily: 'Lora-Regular',
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#f8f3ef',
    borderRadius: 100,
    marginBottom: 10,
  },
  recentText: {
    fontSize: 14,
    fontFamily: 'Lora-Regular',
    color: '#1F2029',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 7,
    elevation: 3,
    gap: 12,
    shadowRadius: 12,
    margin: 5,
  },
  image: {
    width: 60,
    height: 70,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 14,
    fontFamily: 'Lora-SemiBold',
    color: '#1F2029',
  },
  price: {
    fontSize: 13,
    fontFamily: 'Lora-Regular',
    color: '#704F38',
    marginTop: 4,
  },
});
