import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  User,
  CreditCard,
  Package,
  Settings,
  HelpCircle,
  ShieldCheck,
  Users,
  LogOut,
  Pencil,
  ChevronRight,
  ArrowLeft,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { getAuth, signOut } from '@react-native-firebase/auth';

const ProfileScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    signOut();
  }, []);

  const SignOut = async () => {
    await signOut(getAuth()).then(() => {
      console.log('Signed Out Successfully!');
      Alert.alert('Signed Out Successfully!');
    });
    await AsyncStorage.removeItem('@isLoggedIn');
    console.log('Item User Removed');
  };

  const profileOptions = [
    { title: 'Your profile', icon: <User size={20} color="#797979" /> },
    {
      title: 'Payment Methods',
      icon: <CreditCard size={20} color="#797979" />,
    },
    { title: 'My Orders', icon: <Package size={20} color="#797979" /> },
    { title: 'Settings', icon: <Settings size={20} color="#797979" /> },
    { title: 'Help Center', icon: <HelpCircle size={20} color="#797979" /> },
    {
      title: 'Privacy Policy',
      icon: <ShieldCheck size={20} color="#797979" />,
    },
    { title: 'Invite Friends', icon: <Users size={20} color="#797979" /> },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <View style={styles.iconWrapper}>
            <ArrowLeft size={22} color="#1F2029" />
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.profileContainer}>
        <Image
          source={require('../assets/images/profile.jpg')}
          style={styles.avatar}
        />

        <Text style={styles.name}>Guest</Text>
        <TouchableOpacity style={styles.editIcon}>
          <Pencil size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.optionsContainer}>
        {profileOptions.map((option, index) => (
          <TouchableOpacity key={index} style={styles.optionRow}>
            {option.icon}
            <Text style={styles.optionText}>{option.title}</Text>
            <ChevronRight size={20} color="#797979" />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={SignOut}>
        <LogOut size={20} color="#ff4d4d" />
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff9f4',
    flex: 1,
    // paddingBottom: 50,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 35,
  },
  editIcon: {
    backgroundColor: '#8B5E3C',
    padding: 6,
    borderRadius: 10,
    position: 'absolute',
    right: 110,
    top: 70,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 12,
  },
  optionsContainer: {
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
    gap: 15,
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  logoutButton: {
    marginTop: 20,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 16,
    color: '#ff4d4d',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // padding: 20,
    alignItems: 'center',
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
});
