import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import CatalogScreen from './src/screens/CatalogScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import CreateListingScreen from './src/screens/CreateListingScreen';
import ChatsScreen from './src/screens/ChatsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import MyListingsScreen from './src/screens/MyListingsScreen';

const screens = [
  HomeScreen,
  CatalogScreen,
  FavoritesScreen,
  CreateListingScreen,
  ChatsScreen,
  ProfileScreen,
];

const tabs = [
  'Главная',
  'Каталог',
  'Избранное',
  'Создать',
  'Чаты',
  'Профиль',
];

const icons = ['⌂', '▦', '♡', '+', '▤', '○'];

export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [showMyListings, setShowMyListings] = useState(false);

  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    opacity.setValue(0);

    Animated.timing(opacity, {
      toValue: 1,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, [activeTab, showMyListings]);

  const Screen = showMyListings
    ? MyListingsScreen
    : screens[activeTab];

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.screen, { opacity }]}>
        {showMyListings ? (
          <Screen onBack={() => setShowMyListings(false)} />
        ) : activeTab === 5 ? (
          <Screen
            onOpenMyListings={() => setShowMyListings(true)}
          />
        ) : (
          <Screen />
        )}
      </Animated.View>

      {!showMyListings && (
        <View style={styles.menu}>
          {tabs.map((tab, index) => (
            <TouchableOpacity
              key={tab}
              style={styles.tab}
              onPress={() => setActiveTab(index)}
            >
              <Text style={styles.icon}>{icons[index]}</Text>
              <Text style={styles.label}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FA',
  },
  screen: {
    flex: 1,
  },
  menu: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
    color: '#6750A4',
  },
  label: {
    fontSize: 9,
    color: '#777',
  },
});