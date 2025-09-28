import React, { useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import SplashScreen from './src/screens/SplashScreen';
import GetStartedScreen from './src/screens/GetStartedScreen';
import BottomTabNavigator from './src/navigation/BottomTabNavigator';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import SearchScreen from './src/screens/SearchScreen';
import AppIntroSliderScreen from './src/screens/AppIntroSliderScreen';

import { WishlistProvider } from './src/context/WishlistContext';
import { CartProvider } from './src/context/CartContext';
import SignInScreen from './src/screens/SignInScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';

const App = () => {
  const Stack = createNativeStackNavigator();

  const [user, setUser] = useState(false);

  const checkLogin = async () => {
    const userToken = await AsyncStorage.getItem('@isLoggedIn');

    if (userToken != null) {
      const isLoggedIn = JSON.parse(userToken);
      setUser(isLoggedIn);
    } else {
      setUser(false);
      await AsyncStorage.removeItem('@isLoggedIn');
    }
  };
  useEffect(() => {
    checkLogin();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <CartProvider>
        <WishlistProvider>
          <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              {!user ? (
                <>
                  <Stack.Screen name="SplashScreen" component={SplashScreen} />
                  <Stack.Screen
                    name="AppIntroSliderScreen"
                    component={AppIntroSliderScreen}
                  />
                  <Stack.Screen
                    name="GetStartedScreen"
                    component={GetStartedScreen}
                  />
                  <Stack.Screen name="SignInScreen" component={SignInScreen} />
                  <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
                  <Stack.Screen
                    name="BottomTabNavigator"
                    component={BottomTabNavigator}
                  />
                </>
              ) : (
                <>
                  <Stack.Screen
                    name="BottomTabNavigator"
                    component={BottomTabNavigator}
                  />
                  <Stack.Screen
                    name="ProductDetailScreen"
                    component={ProductDetailScreen}
                  />
                  <Stack.Screen name="SearchScreen" component={SearchScreen} />
                  <Stack.Screen
                    name="CheckoutScreen"
                    component={CheckoutScreen}
                  />
                </>
              )}
            </Stack.Navigator>
          </NavigationContainer>
        </WishlistProvider>
      </CartProvider>
    </GestureHandlerRootView>
  );
};

export default App;

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff9f4',
  },
});
