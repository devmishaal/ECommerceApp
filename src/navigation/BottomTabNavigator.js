import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Heart, Home, ShoppingBag, CircleUserRound } from 'lucide-react-native';
import HomeScreen from '../screens/HomeScreen';
import WishlistScreen from '../screens/WishlistScreen';
import CartScreen from '../screens/CartScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#865f43ff',
        tabBarInactiveTintColor: '#b9b9b9ff',
        tabBarShowLabel: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: [
          {
            position: 'absolute',
            bottom: 4,
            left: 20,
            right: 20,
            backgroundColor: '#1F2029',
            borderRadius: 40,
            height: 65,
            elevation: 9,
            margin: 15,
            shadowColor: 'black',
            shadowRadius: 10,
          },
          route.name === 'CartScreen' ? { display: 'none' } : null,
        ],
        tabBarIconStyle: {
          position: 'absolute',
          top: 4,
          width: 55,
          height: 55,
          borderRadius: 35,
        },
      })}
    >
      <Tab.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => <Home size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="CartScreen"
        component={CartScreen}
        options={{
          tabBarIcon: ({ color }) => <ShoppingBag size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="WishlistScreen"
        component={WishlistScreen}
        options={{
          tabBarIcon: ({ color }) => <Heart size={26} color={color} />,
        }}
      />
      <Tab.Screen
        name="ProfileScreen"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <CircleUserRound size={26} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
