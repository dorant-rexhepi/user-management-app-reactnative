import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { deleteUser } from '../redux/userSlice';

export default function UserCard({ user, navigation }) {
  const dispatch = useDispatch();

  const onDelete = () => {
    // confirm and delete
    dispatch(deleteUser(user.id));
  };

  const onEdit = () => {
    // simple edit: here we pass user to details page and user can edit there (or implement modal)
    navigation.navigate('UserDetails', { user, editable: true });
  };

  return React.createElement(
    TouchableOpacity,
    { onPress: () => navigation.navigate('UserDetails', { user }), style: styles.touch },
    React.createElement(
      View,
      { style: styles.card },
      React.createElement(Text, { style: styles.name }, user.name),
      React.createElement(Text, { style: styles.sub }, user.email),
      React.createElement(Text, { style: styles.sub }, user.company?.name || 'Local User'),
      React.createElement(
        View,
        { style: styles.actions },
        React.createElement(TouchableOpacity, { onPress: onEdit, style: styles.btnEdit }, React.createElement(Text, { style: styles.btnText }, 'Edit')),
        React.createElement(TouchableOpacity, { onPress: onDelete, style: styles.btnDelete }, React.createElement(Text, { style: styles.btnText }, 'Delete'))
      )
    )
  );
}

const styles = StyleSheet.create({
  touch: { width: '100%' },
  card: {
    backgroundColor: 'white',
    padding: 14,
    marginBottom: 12,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3
  },
  name: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  sub: { color: '#555', marginBottom: 2 },
  actions: { flexDirection: 'row', marginTop: 8 },
  btnEdit: { marginRight: 8, paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#1976d2', borderRadius: 6 },
  btnDelete: { paddingVertical: 6, paddingHorizontal: 10, backgroundColor: '#dc3545', borderRadius: 6 },
  btnText: { color: 'white', fontWeight: '600' }
});