import { StyleSheet, Text, View, TextInput } from 'react-native';
import React from 'react';

const CustomInput = ({
  placeholder,
  placeholderTextColor,
  keyboardType,
  text,
  value,
  onChangeText,
  secureTextEntry
}) => {
  return (
    <View>
      <Text style={styles.email}>{text}</Text>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          keyboardType={keyboardType}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
        />
      </View>
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  input: {
    fontSize: 14,
    fontFamily: 'Lora-Regular',
    color: '#797979',
    // marginLeft: 10,
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 15,
    borderRadius: 25,
    backgroundColor: '#fff',
    marginTop: 3,
  },
  email: { fontFamily: 'Lora-Medium', fontSize: 14 },
});
