import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import CustomButton from '../components/CustomButton';

const GetStartedScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/images/slide1.png')}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.infoBox}>
        <Text style={styles.heading}>
          The Fashion App That Makes You Look Your Best
        </Text>

        <Text style={styles.description}>
          Discover the styles that fit your personality and shop your favorite
          outfits effortlessly.
        </Text>

        <CustomButton
          title="Let's Get Started"
          onPress={() => navigation.navigate('SignUpScreen')}
          icon={true}
        />

        <View style={styles.signInRow}>
          <Text style={styles.signInText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignInScreen')}>
            <Text style={styles.signInLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default GetStartedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffebdaff',
    // padding: 20,
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '60%',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    // borderBottomLeftRadius: 30,
    // borderBottomRightRadius: 30,
  },
  heading: {
    fontSize: 24,
    color: '#704F38',
    fontFamily: 'Lora-Bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  description: {
    fontSize: 15,
    color: '#797979',
    fontFamily: 'Lora-Regular',
    textAlign: 'center',
    marginBottom: 30,
  },
  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  signInText: {
    color: '#797979',
    fontFamily: 'Lora-Regular',
    fontSize: 14,
  },
  signInLink: {
    color: '#704F38',
    fontFamily: 'Lora-Bold',
    textDecorationLine: 'underline',
    marginLeft: 7,
  },
  infoBox: {
    backgroundColor: '#ffffffff',
    width: '100%',
    height: '45%',
    borderStartStartRadius: 30,
    borderEndStartRadius:30,
    elevation: 10,
    shadowRadius: 20,
    alignSelf: 'center',
    padding: 20,
    position: 'absolute',
    zIndex: 10,
    bottom: 0,
    paddingVertical:30,
  },
});
