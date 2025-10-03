import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return React.createElement(
    View,
    { style: styles.wrap },
    React.createElement(TextInput, {
      placeholder: 'Search by name or email',
      value: searchTerm,
      onChangeText: setSearchTerm,
      autoCapitalize: 'none',
      style: styles.input
    })
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 6
  }
});