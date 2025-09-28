import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import AppIntroSlider from 'react-native-app-intro-slider';
import Lucide from '@react-native-vector-icons/lucide';

const slides = [
  {
    key: 1,
    title: 'Wishlist: Where Fashion Dreams Begin',
    text: 'Save your favorite picks in one place. Your dream wardrobe awaits.',
    image: require('../assets/images/intro1.png'),
    backgroundColor: '#fff9f4',
  },
  {
    key: 2,
    title: 'Shop Smart: Style Meets Confidence',
    text: 'Discover outfits that reflect your personality and elevate your look.',
    image: require('../assets/images/intro2.png'),
    backgroundColor: '#fff9f4',
  },
  {
    key: 3,
    title: 'Track It: Fashion at Your Fingertips',
    text: 'From checkout to doorstep, follow your order every stylish step of the way.',
    image: require('../assets/images/intro3.png'),
    backgroundColor: '#fff9f4',
  },
];

const AppIntroSliderScreen = ({ navigation }) => {
  const renderItem = ({ item }) => (
    <View style={[styles.slide, { backgroundColor: item.backgroundColor }]}>
      <TouchableOpacity style={styles.skipBtn} onPress={handleDone}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
      <Image source={item.image} style={styles.image} resizeMode="contain" />
      <View style={styles.textview}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.text}>{item.text}</Text>
      </View>
    </View>
  );

  const handleDone = () => {
    navigation.replace('GetStartedScreen');
  };

  const renderNextButton = () => (
    <View style={styles.buttonCircle}>
      <Lucide name="arrow-right" size={20} color="#fff" />
    </View>
  );

  const renderDoneButton = () => (
    <View style={styles.buttonCircle}>
      <Lucide name="check" size={20} color="#fff" />
    </View>
  );

  const renderSkipButton = () => null;

  return (
    <AppIntroSlider
      data={slides}
      renderItem={renderItem}
      onDone={handleDone}
      renderNextButton={renderNextButton}
      renderDoneButton={renderDoneButton}
      renderSkipButton={renderSkipButton}
      dotStyle={{ backgroundColor: '#E4D5C9' }}
      activeDotStyle={{ backgroundColor: '#704F38' }}
    />
  );
};

export default AppIntroSliderScreen;

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    position: 'relative',
  },
  image: {
    width: '95%',
    height: '50%',
  },
  title: {
    fontSize: 24,
    color: '#704F38',
    fontFamily: 'Lora-Bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  text: {
    fontSize: 15,
    color: '#797979',
    fontFamily: 'Lora-Regular',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  buttonCircle: {
    width: 45,
    height: 45,
    backgroundColor: '#704F38',
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipBtn: {
    position: 'absolute',
    top: 25,
    right: 25,
    zIndex: 2,
  },
  skipText: {
    fontSize: 14,
    color: '#704F38',
    fontFamily: 'Lora-Regular',
  },
  textview: {
    backgroundColor: '#ffffffff',
    width: '95%',
    height: '25%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    elevation: 10,
    shadowRadius: 20,
  },
});
