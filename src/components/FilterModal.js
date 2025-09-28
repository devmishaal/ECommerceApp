import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import Slider from '@react-native-community/slider';

const { height } = Dimensions.get('window');

const FilterModal = ({ visible, onClose, onApply }) => {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [sortBy, setSortBy] = useState('Most Recent');
  const [selectedGender, setSelectedGender] = useState('All');
  const [selectedSort, setSelectedSort] = useState(null);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [price, setPrice] = useState(150);

  const brands = ['All', 'Nike', 'Adidas', 'Puma', 'Reebok'];
  const genders = ['All', 'Men', 'Women'];
  const sortOptions = ['Most Recent', 'Popular', 'Price High'];

  const resetFilter = () => {
    setSelectedBrand('All');
    setSelectedGender('All');
    setSortBy('Most Recent');
    setPriceRange(50);
  };

  const handleApply = () => {
    onApply({
      gender: selectedGender,
      sort: selectedSort,
      priceRange: [0, price],
    });
  };

  return (
    <Modal
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}
      transparent
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.sectionTitle}>Brands</Text>
            <View style={styles.optionRow}>
              {brands.map(brand => (
                <TouchableOpacity
                  key={brand}
                  onPress={() => setSelectedBrand(brand)}
                  style={[
                    styles.chip,
                    selectedBrand === brand && styles.chipSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      selectedBrand === brand && styles.chipTextSelected,
                    ]}
                  >
                    {brand}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Gender</Text>
            <View style={styles.optionRow}>
              {genders.map(gender => (
                <TouchableOpacity
                  key={gender}
                  onPress={() => setSelectedGender(gender)}
                  style={[
                    styles.chip,
                    selectedGender === gender && styles.chipSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      selectedGender === gender && styles.chipTextSelected,
                    ]}
                  >
                    {gender}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Sort by</Text>
            <View style={styles.optionRow}>
              {sortOptions.map(option => (
                <TouchableOpacity
                  key={option}
                  onPress={() => setSortBy(option)}
                  style={[
                    styles.chip,
                    sortBy === option && styles.chipSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      sortBy === option && styles.chipTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Pricing Range</Text>
            <Slider
              style={{ width: '100%', height: 40 }}
              minimumValue={0}
              maximumValue={150}
              step={1}
              value={price}
              onValueChange={value => setPrice(value)}
              minimumTrackTintColor="#704F38"
              maximumTrackTintColor="#ccc"
              thumbTintColor="#704F38"
            />
            <Text style={styles.priceText}>Up to ${price}</Text>
          </ScrollView>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.resetButton} onPress={resetFilter}>
              <Text style={styles.resetText}>Reset Filter</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={handleApply}>
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default FilterModal;

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: '#00000080',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: height * 0.85,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2029',
    marginBottom: 10,
    marginTop: 20,
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 100,
    backgroundColor: '#F4F0EC',
    marginBottom: 8,
  },
  chipSelected: {
    backgroundColor: '#704F38',
  },
  chipText: {
    color: '#1F2029',
    fontSize: 14,
  },
  chipTextSelected: {
    color: '#fff',
  },
  priceText: {
    fontSize: 14,
    color: '#704F38',
    marginTop: 8,
    alignSelf: 'flex-end',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 24,
    justifyContent: 'space-between',
  },
  resetButton: {
    flex: 1,
    marginRight: 8,
    backgroundColor: '#F4F0EC',
    paddingVertical: 12,
    borderRadius: 100,
    alignItems: 'center',
  },
  applyButton: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: '#704F38',
    paddingVertical: 12,
    borderRadius: 100,
    alignItems: 'center',
  },
  resetText: {
    color: '#704F38',
    fontWeight: '600',
  },
  applyText: {
    color: '#fff',
    fontWeight: '600',
  },
});
