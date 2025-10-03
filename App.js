import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from './pages/Home';
import UserDetails from './pages/UserDetails';
import store from './redux/store';

const Stack = createStackNavigator();

function MainApp() {
  return React.createElement(
    NavigationContainer,
    null,
    React.createElement(
      Stack.Navigator,
      { screenOptions: { headerShown: true } },
      React.createElement(Stack.Screen, { name: 'Home', component: Home }),
      React.createElement(Stack.Screen, { name: 'UserDetails', component: UserDetails })
    )
  );
}

export default function AppWrapper() {
  return React.createElement(
    Provider,
    { store },
    React.createElement(View, { style: styles.root }, React.createElement(MainApp))
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f5f5f5' }
});