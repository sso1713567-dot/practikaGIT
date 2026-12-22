import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import useListingStore from '../store/ListingStore';
import useUserStore from '../store/UserStore';
import colors from '../constants/colors';

export default function CreateListingScreen() {
  const addListing = useListingStore((state) => state.addListing);
  const user = useUserStore((state) => state.user);

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Учёба');
  const [isSaving, setIsSaving] = useState(false);

  const categories = [
    'Учёба',
    'Канцелярия',
    'Техника',
    'Для дома',
    'Разное',
  ];

  const publish = async () => {
    if (
      !title.trim() ||
      !price.trim() ||
      !description.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0
    ) {
      Alert.alert('Ошибка', 'Заполните все поля правильно');
      return;
    }

    try {
      setIsSaving(true);

      await addListing({
        title: title.trim(),
        price: Number(price),
        description: description.trim(),
        category,
        condition: 'Хорошее',

        seller: {
          id: user?.id || 'student1',
          name: user?.name || 'Студент',
          phone: user?.phone || '',
          email: user?.email || '',
        },

        address: {
          building: 'Общежитие №1',
          room: '',
          coordinates: {
            latitude: 55.751,
            longitude: 37.618,
          },
        },

        priority: 'medium',
        photos: [],
      });

      Alert.alert('Готово', 'Объявление опубликовано');

      setTitle('');
      setPrice('');
      setDescription('');
      setCategory('Учёба');
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось создать объявление');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Новое объявление</Text>

      <Text style={styles.label}>Название товара</Text>
      <TextInput
        style={styles.input}
        placeholder="Например, учебник по математике"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Цена (₽)</Text>
      <TextInput
        style={styles.input}
        placeholder="Введите цену"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Text style={styles.label}>Описание</Text>
      <TextInput
        style={[styles.input, styles.description]}
        placeholder="Расскажите о товаре"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Категория</Text>

      <View style={styles.categories}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.category,
              category === item && styles.activeCategory,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                category === item && styles.activeCategoryText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={publish}
        disabled={isSaving}
      >
        <Text style={styles.buttonText}>
          {isSaving ? 'Публикация...' : 'Опубликовать'}
        </Text>
      </TouchableOpacity>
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
  title: {fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.surface,
    padding: 13,
    marginBottom: 18,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
  },
  description: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  category: {
    padding: 10,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: colors.secondary,
    borderRadius: 10,
  },
  activeCategory: {
    backgroundColor: colors.primary,
  },
  categoryText: {
    color: colors.primary,
  },
  activeCategoryText: {
    color: 'white',
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});