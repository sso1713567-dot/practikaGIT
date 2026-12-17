import React, { useState } from 'react';
import { Text, ScrollView, StyleSheet } from 'react-native';

import SearchBar from '../components/SearchBar';
import CategoryItem from '../components/CategoryItem';
import ListingCard from '../components/ListingCard';
import colors from '../constants/colors';

const listings = [
  {
    id: '1',title: 'Тетради 48 листов',price: 100,category: 'Учёба',description: 'Новые тетради, несколько штук.',
  },
  {
    id: '2',title: 'Набор ручек',price: 150,category: 'Канцелярия',description: 'Синие ручки для учёбы.',
  },
];

const categories = ['Все', 'Учёба', 'Канцелярия', 'Разное'];

export default function HomeScreen() {
  const [search, setSearch] = useState('');

  return (
    <ScrollView
  style={styles.container}
  contentContainerStyle={styles.content}
  showsVerticalScrollIndicator={true}
>
      <Text style={styles.logo}>Campus Market</Text>

      <Text style={styles.title}> Привет! Найди всё для учёбы</Text>

      <Text style={styles.subtitle}>Покупай и продавай товары среди студентов своего кампуса.</Text>

      <SearchBar
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.sectionTitle}>Популярные категории</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map(category => (<CategoryItem key={category} title={category} />
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Недавно добавили</Text>
      {listings
        .filter(item => item.title.toLowerCase().includes(search.toLowerCase()))
        .map(item => (<ListingCard key={item.id} item={item} />
        ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1,backgroundColor: colors.background,padding: 20,
  },
  logo: {fontSize: 26,fontWeight: 'bold',color: colors.primary, marginTop: 35,
  },
  title: {fontSize: 22,fontWeight: 'bold',color: colors.text,marginTop: 25,
  },
  subtitle: {fontSize: 14,color: colors.secondaryText,marginTop: 8,marginBottom: 20,
  },
  sectionTitle: {fontSize: 19,fontWeight: 'bold',color: colors.text,marginTop: 25, marginBottom: 15,
  },
});