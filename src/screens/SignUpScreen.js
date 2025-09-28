import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createUserWithEmailAndPassword,
  getAuth,
} from '@react-native-firebase/auth';

const SignUpScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUserName] = useState('');

  const SignUp = async () => {
    if (!username || !email || !password) {
      Alert.alert('Fill all fields!');
    } else if (!email.endsWith('@gmail.com')) {
      Alert.alert('Email must endswith @gmail.com');
    } else if (password.length < 8) {
      Alert.alert('Password must be at least 8 characters');
    } else {
      await createUserWithEmailAndPassword(getAuth(), email, password).then(
        () => {
          console.log('User Created with those Creditials Please Login');
          navigation.navigate('SignInScreen');
          Alert.alert('Account Created Successfully!');
          console.log('User Account Created Successfully!');
        },
      );
      await AsyncStorage.setItem('@isLoggedIn', JSON.stringify(true));
      console.log('SignedUp Successfully!');
    }
  };

  // const saveInfo = async () => {
  //   if (!username || !email || !password) {
  //     Alert.alert('Fill all fields!');
  //     return;
  //   }

  //   if (!email.endsWith('@gmail.com')) {
  //     Alert.alert('Email not valid. Must end with @gmail.com');
  //     return;
  //   }

  //   try {
  //     const response = await fetch('https://fakestoreapi.com/users', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify({
  //         email: email.toLowerCase(),
  //         username: username,
  //         password: password,
  //         name: {
  //           firstname: 'Test',
  //           lastname: 'User',
  //         },
  //         address: {
  //           city: 'Faketown',
  //           street: 'Fake Street',
  //           number: 123,
  //           zipcode: '12345-6789',
  //           geolocation: {
  //             lat: '0',
  //             long: '0',
  //           },
  //         },
  //         phone: '123456789',
  //       }),
  //     });

  //     const json = await response.json();
  //     console.log('API Response:', json);

  //     if (response.ok) {
  //       Alert.alert('Success', 'Account created successfully!');
  //       navigation.replace('SignInScreen');
  //     } else {
  //       Alert.alert('Signup Failed', 'Could not create account.');
  //     }
  //   } catch (error) {
  //     console.error('Signup error:', error);
  //     Alert.alert('Error', 'Something went wrong while creating account.');
  //   }
  //   await AsyncStorage.setItem(
  //     'userData',
  //     JSON.stringify({
  //       name: `${json.name.firstname} ${json.name.lastname}`,
  //       email: json.email,
  //     }),
  //   );
  // };

  return (
    <View style={styles.container}>
      <View style={{ top: '7%' }}>
        <Text style={styles.signin}>Create Account</Text>
        <Text style={styles.subheading}>
          {
            'Fill your information below or register \n with your social account.'
          }
        </Text>

        <View style={styles.inputcontainer}>
          <CustomInput
            placeholder={'johndoe'}
            placeholderTextColor={'#797979'}
            text={'Username'}
            value={username}
            onChangeText={setUserName}
          />
          <View style={{ marginTop: 10 }}>
            <CustomInput
              placeholder={'example@gmail.com'}
              placeholderTextColor={'#797979'}
              text={'Email'}
              keyboardType={'email-address'}
              value={email}
              onChangeText={setEmail}
            />
          </View>
          <View style={{ marginTop: 10 }}>
            <CustomInput
              placeholder={'**********'}
              placeholderTextColor={'#797979'}
              text={'Password'}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={true}
            />
          </View>

          <CustomButton
            title={'SignUp'}
            style={{ top: '10%' }}
            onPress={SignUp}
          />

          <View style={{ top: '20%', alignItems: 'center' }}>
            <Text
              style={{
                color: '#797979',
                fontFamily: 'Lora-Medium',
                fontSize: 13,
              }}
            >
              Or sign up with
            </Text>

            <View style={{ flexDirection: 'row', marginTop: 20 }}>
              <TouchableOpacity style={styles.imagestyle}>
                <Image
                  source={require('../assets/images/apple.png')}
                  style={styles.icon}
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.imagestyle}>
                <Image
                  source={require('../assets/images/google.png')}
                  style={styles.icon}
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.imagestyle}>
                <Image
                  source={require('../assets/images/fb.png')}
                  style={styles.icon}
                />
              </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', marginTop: 20 }}>
              <Text style={styles.subheading}>Already have an account?</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('SignInScreen')}
              >
                <Text style={styles.forgotpassword}>Sign In</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity>
              <Text style={styles.forgotpassword}>Terms & Condition</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff9f4' },
  signin: {
    fontFamily: 'Lora-Bold',
    color: '#1F2029',
    fontSize: 25,
    textAlign: 'center',
    marginBottom: 12,
  },
  subheading: {
    fontFamily: 'Lora-SemiBold',
    color: '#797979',
    textAlign: 'center',
    fontSize: 13,
    // marginHorizontal: 50,
  },
  inputcontainer: {
    paddingHorizontal: 17,
    top: '5%',
    // flex: 0.05,
    // justifyContent: 'flex-end',
    // marginTop: 20,
    // backgroundColor:'red'
  },
  forgotpassword: {
    // textAlign: 'right',
    color: '#704F38',
    fontFamily: 'Lora-SemiBold',
    fontSize: 12,
    textDecorationLine: 'underline',
    marginLeft: 3,
  },
  icon: {
    width: 35,
    height: 35,
  },
  imagestyle: {
    backgroundColor: 'white',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#ccccccff',
    height: 40,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
});
