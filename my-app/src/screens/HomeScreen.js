import React, { useState, useEffect } from 'react';
import {
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import SearchBar from '../components/SearchBar';
import CategoryItem from '../components/CategoryItem';
import ListingCard from '../components/ListingCard';
import colors from '../constants/colors';
import useListingStore from '../store/ListingStore';

const categories = [
  'Все',
  'Учёба',
  'Канцелярия',
  'Разное',
  'Техника',
  'Для дома',
];

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Все');

  const listings = useListingStore((state) => state.listings);
  const isLoading = useListingStore((state) => state.isLoading);
  const loadListings = useListingStore((state) => state.loadListings);

  useEffect(() => {
    loadListings();
  }, [loadListings]);

  const filteredListings = listings.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'Все' || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={true}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.logo}>Campus Market</Text>

      <Text style={styles.title}>
        Привет! Найди всё для учёбы
      </Text>

      <Text style={styles.subtitle}>
        Покупай и продавай товары среди студентов своего кампуса.
      </Text>

      <SearchBar
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.sectionTitle}>
        Популярные категории
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {categories.map((item) => (
          <CategoryItem
            key={item}
            title={item}
            onPress={() => setCategory(item)}
          />
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>
        Недавно добавили ({filteredListings.length})
      </Text>

      {isLoading && listings.length === 0 ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : filteredListings.length > 0 ? (
        filteredListings.map((item) => (
          <ListingCard key={item.id} item={item} />
        ))
      ) : (
        <Text style={styles.empty}>
          Объявления не найдены
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 25,
  },
  subtitle: {
    fontSize: 14,
    color: colors.secondaryText,
    marginTop: 8,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 25,
    marginBottom: 15,
  },
  empty: {
    color: colors.secondaryText,
    marginTop: 15,
  },
});