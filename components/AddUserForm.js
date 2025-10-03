import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { addUser } from '../redux/userSlice';

export default function AddUserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!name.trim() || !email.trim()) {
      return alert('Name and Email are required!');
    }
    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: email.trim(),
      company: { name: 'Local User' }
    };
    dispatch(addUser(newUser));
    setName(''); setEmail('');
  };

  return React.createElement(
    View,
    { style: styles.container },
    React.createElement(TextInput, {
      placeholder: 'Name',
      value: name,
      onChangeText: setName,
      style: styles.input
    }),
    React.createElement(TextInput, {
      placeholder: 'Email',
      value: email,
      onChangeText: setEmail,
      autoCapitalize: 'none',
      keyboardType: 'email-address',
      style: styles.input
    }),
    React.createElement(Button, { title: 'Add User', onPress: handleAdd })
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 6,
    marginBottom: 8
  }
});