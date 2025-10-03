import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { setUsers } from '../redux/userSlice';
import AddUserForm from '../components/AddUserForm';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';

export default function Home({ navigation }) {
  const users = useSelector(state => state.users.list);
  const dispatch = useDispatch();
  const [search, setSearch] = useState('');

  useEffect(() => {
    // Fetch once from API and dispatch setUsers
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        // normalize ids to string
        const normalized = data.map(u => ({ ...u, id: u.id.toString() }));
        dispatch(setUsers(normalized));
      })
      .catch(err => {
        console.error('Fetch users failed', err);
      });
  }, [dispatch]);

  const filtered = users.filter(u => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (u.name || '').toLowerCase().includes(q) || (u.email || '').toLowerCase().includes(q);
  });

  const children = [
    React.createElement(Text, { key: 'title', style: styles.title }, 'User Management'),
    React.createElement(AddUserForm, { key: 'add' }),
    React.createElement(SearchBar, { key: 'search', searchTerm: search, setSearchTerm: setSearch }),
    React.createElement(View, { key: 'listwrap', style: { width: '100%' } },
      filtered.map(user => React.createElement(UserCard, { key: user.id, user, navigation }))
    )
  ];

  return React.createElement(
    ScrollView,
    { style: styles.root, contentContainerStyle: styles.container },
    children
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f5f5f5' },
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 }
});