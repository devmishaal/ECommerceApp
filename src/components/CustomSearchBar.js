import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Lucide from '@react-native-vector-icons/lucide';
import { useNavigation } from '@react-navigation/native';

const CustomSearchBar = ({ onFilterPress }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.navigate('SearchScreen')}
        style={styles.searchBox}
        activeOpacity={0.8}
      >
        <Lucide name="search" size={20} color="#704F38" />
        <Text style={styles.fakeInput}>Search</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.filterIcon} onPress={onFilterPress}>
        <Lucide name="sliders-horizontal" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default CustomSearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginTop: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#fff9f4',
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#797979',
    height: 45,
  },
  fakeInput: {
    marginLeft: 8,
    fontFamily: 'Lora-Regular',
    color: '#797979',
    fontSize: 15,
  },
  filterIcon: {
    backgroundColor: '#704F38',
    padding: 11,
    marginLeft: 10,
    borderRadius: 12,
  },
});
