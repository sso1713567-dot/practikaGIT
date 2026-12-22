import React, { useState } from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';

import SearchBar from '../components/SearchBar';
import ListingCard from '../components/ListingCard';
import colors from '../constants/colors';
import useListingStore from '../store/ListingStore';

const categories = ['Все', 'Учёба', 'Канцелярия', 'Разное'];

export default function CatalogScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Все');

  // Получаем объявления из Zustand
  const listings = useListingStore((state) => state.listings);

  // Поиск и фильтрация по категориям
  const filtered = listings.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === 'Все' || item.category === category)
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={true}
    >
      <Text style={styles.title}>Все объявления</Text>

      <SearchBar
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.heading}>Категории</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((item) => (
          <Text
            key={item}
            onPress={() => setCategory(item)}
            style={[
              styles.category,
              category === item && styles.activeCategory,
            ]}
          >
            {category === item ? '✓ ' : ''}
            {item}
          </Text>
        ))}
      </ScrollView>

      <Text style={styles.heading}>
        Найдено: {filtered.length}
      </Text>

      {filtered.length > 0 ? (
        filtered.map((item) => (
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
    padding: 20,
    paddingTop: 55,
  },
  content: {
    paddingBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 20,
    marginBottom: 12,
  },
  category: {
    padding: 10,
    marginRight: 8,
    backgroundColor: colors.secondary,
    borderRadius: 15,
    color: colors.primary,
  },
  activeCategory: {
    borderWidth: 1,
    borderColor: colors.primary,
  },
  empty: {
    color: colors.secondaryText,
    marginTop: 15,
  },
});