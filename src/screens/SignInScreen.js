import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getAuth,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';
// import apiHandler from '../utils/apiHandler';

const SignInScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const SaveInfo = async () => {
    if (!email.endsWith('@gmail.com')) {
      Alert.alert('Invalid Email', 'Email must end with @gmail.com');
      return;
    } else if (password.length < 8) {
      Alert.alert(
        'Invalid Password Length',
        'Password must be at least 8 characters/digits',
      );
    } else {
      await signInWithEmailAndPassword(getAuth(), email, password).then(() => {
        navigation.navigate('BottomTabNavigator');
        Alert.alert('User Login Successfully!');
        console.log('User LogIn Successfully!');
      });
      await AsyncStorage.setItem('@isLoggedIn', JSON.stringify(true));
    }
  };

  // const fetchresponse = async () => {
  //   const res = await apiHandler(`https://fakestoreapi.com/users`);
  //   setUser(res);
  //   setLoading(false);
  // };

  // const saveInfo = async () => {
  //   if (!email.endsWith('@gmail.com')) {
  //     Alert.alert('Invalid Email', 'Email not valid must ends with @gmail.com');
  //     return;
  //   }

  //   console.log('Entered Email:', email);
  //   console.log('Entered Password:', password);

  //   const userFound = user.find(
  //     user => user.email === email.toLowerCase() && user.password === password,
  //   );

  //   if (userFound) {
  //     await AsyncStorage.setItem('isLoggedIn', 'true');
  //     await AsyncStorage.setItem(
  //       'userData',
  //       JSON.stringify({
  //         name: `${userFound.name.firstname} ${userFound.name.lastname}`,
  //         email: userFound.email,
  //       }),
  //     );
  //     navigation.navigate('BottomTabNavigator');
  //   } else {
  //     Alert.alert(
  //       'Account Not Found',
  //       'User does not exist. Please sign up first.',
  //     );
  //   }
  // };

  return (
    <View style={styles.container}>
      <View style={{ top: '15%' }}>
        <Text style={styles.signin}>SignIn</Text>
        <Text style={styles.subheading}>Welcome back you've been missed!</Text>

        <View style={styles.inputcontainer}>
          <CustomInput
            placeholder={'example@gmail.com'}
            placeholderTextColor={'#797979'}
            text={'Email'}
            keyboardType={'email-address'}
            value={email}
            onChangeText={setEmail}
          />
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
          <TouchableOpacity>
            <Text style={styles.forgotpassword}>Forgot Password?</Text>
          </TouchableOpacity>

          <CustomButton
            title={'SignIn'}
            style={{ marginTop: 20 }}
            onPress={SaveInfo}
          />

          <View style={{ top: '15%', alignItems: 'center' }}>
            <Text
              style={{
                color: '#797979',
                fontFamily: 'Lora-Medium',
                fontSize: 13,
              }}
            >
              Or sign in with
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
              <Text style={styles.subheading}>Don't have an account?</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('SignUpScreen')}
              >
                <Text style={styles.forgotpassword}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff9f4' },
  signin: {
    fontFamily: 'Lora-Bold',
    color: '#1F2029',
    fontSize: 25,
    textAlign: 'center',
    marginBottom: 2,
  },
  subheading: {
    fontFamily: 'Lora-SemiBold',
    color: '#797979',
    textAlign: 'center',
    fontSize: 13,
  },
  inputcontainer: {
    paddingHorizontal: 17,
    top: '10%',
    // flex: 0.05,
    // justifyContent: 'flex-end',
    // marginTop: 20,
    // backgroundColor:'red'
  },
  forgotpassword: {
    textAlign: 'right',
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
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff9f4',
  },
});
