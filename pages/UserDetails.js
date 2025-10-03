import React, { useState } from 'react';
import { View, Text, Button, TextInput, StyleSheet, Alert } from 'react-native';
import { useDispatch } from 'react-redux';
import { updateUser } from '../redux/userSlice';

export default function UserDetails({ route, navigation }) {
  const { user, editable } = route.params || {};
  const dispatch = useDispatch();

  // Keep local editable state if editable true
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [website, setWebsite] = useState(user?.website || '');

  if (!user) {
    return React.createElement(View, { style: styles.root }, React.createElement(Text, null, 'User not found'));
  }

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      return Alert.alert('Validation', 'Name and Email are required.');
    }
    const updated = {
      ...user,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      website: website.trim()
    };
    dispatch(updateUser(updated));
    navigation.goBack();
  };

  const addressText = user.address ? `${user.address.street || ''}, ${user.address.city || ''}` : 'N/A';

  return React.createElement(
    View,
    { style: styles.root },
    React.createElement(Text, { style: styles.title }, user.name),
    editable
      ? React.createElement(TextInput, { style: styles.input, value: name, onChangeText: setName, placeholder: 'Name' })
      : React.createElement(Text, { style: styles.label }, 'Name: ' + user.name),
    editable
      ? React.createElement(TextInput, { style: styles.input, value: email, onChangeText: setEmail, placeholder: 'Email', keyboardType: 'email-address', autoCapitalize: 'none' })
      : React.createElement(Text, { style: styles.label }, 'Email: ' + user.email),
    React.createElement(Text, { style: styles.label }, 'Company: ' + (user.company?.name || 'Local User')),
    React.createElement(Text, { style: styles.label }, 'Address: ' + addressText),
    editable
      ? React.createElement(TextInput, { style: styles.input, value: phone, onChangeText: setPhone, placeholder: 'Phone' })
      : React.createElement(Text, { style: styles.label }, 'Phone: ' + (user.phone || 'N/A')),
    editable
      ? React.createElement(TextInput, { style: styles.input, value: website, onChangeText: setWebsite, placeholder: 'Website' })
      : React.createElement(Text, { style: styles.label }, 'Website: ' + (user.website || 'N/A')),
    editable
      ? React.createElement(Button, { title: 'Save', onPress: handleSave })
      : React.createElement(Button, { title: 'Back', onPress: () => navigation.goBack() })
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  label: { fontSize: 16, color: '#333', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 6,
    marginBottom: 8
  }
});