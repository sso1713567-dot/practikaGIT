import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import useListingStore from '../store/ListingStore';
import useUserStore from '../store/UserStore';
import colors from '../constants/colors';

export default function MyListingsScreen({ onBack }) {
  const listings = useListingStore((state) => state.listings);
  const updateListing = useListingStore((state) => state.updateListing);
  const deleteListing = useListingStore((state) => state.deleteListing);

  const user = useUserStore((state) => state.user);

  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const myListings = listings.filter(
    (item) => item.seller?.id === user?.id
  );

  const startEditing = (item) => {
    setEditingId(item.id);
    setTitle(item.title || '');
    setPrice(String(item.price || ''));
    setDescription(item.description || '');
  };

  const saveEditing = async () => {
    if (
      !title.trim() ||
      !price.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) <= 0 ||
      !description.trim()
    ) {
      Alert.alert('Ошибка', 'Проверьте заполнение полей');
      return;
    }

    try {
      await updateListing(editingId, {
        title: title.trim(),
        price: Number(price),
        description: description.trim(),
      });

      setEditingId(null);
      Alert.alert('Готово', 'Объявление обновлено');
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось изменить объявление');
    }
  };

  const confirmDelete = (id) => {
    Alert.alert(
      'Удалить объявление?',
      'Это действие нельзя отменить.',
      [
        {
          text: 'Отмена',
          style: 'cancel',
        },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: async () => {
            await deleteListing(id);
          },
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <TouchableOpacity
        onPress={onBack}
        style={styles.backButton}
      >
        <Text style={styles.backText}>← Назад в профиль</Text>
      </TouchableOpacity>

      <Text style={styles.heading}>Мои объявления</Text>

      <Text style={styles.counter}>
        Всего объявлений: {myListings.length}
      </Text>

      {myListings.length === 0 ? (
        <Text style={styles.empty}>
          У вас пока нет опубликованных объявлений
        </Text>
      ) : (
        myListings.map((item) => (
          <View key={item.id} style={styles.card}>
            {editingId === item.id ? (
              <>
                <Text style={styles.label}>Название</Text>
                <TextInput
                  style={styles.input}
                  value={title}
                  onChangeText={setTitle}
                />

                <Text style={styles.label}>Цена</Text>
                <TextInput
                  style={styles.input}
                  value={price}
                  onChangeText={setPrice}
                  keyboardType="numeric"
                />

                <Text style={styles.label}>Описание</Text>
                <TextInput
                  style={[styles.input, styles.descriptionInput]}
                  value={description}
                  onChangeText={setDescription}
                  multiline
                />

                <TouchableOpacity
                  style={styles.button}
                  onPress={saveEditing}
                >
                  <Text style={styles.buttonText}>Сохранить</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => setEditingId(null)}
                  style={styles.cancelButton}
                ><Text style={styles.cancelText}>Отмена</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.category}>
                  {item.category}
                </Text>

                <Text style={styles.title}>
                  {item.title}
                </Text>

                <Text style={styles.description}>
                  {item.description}
                </Text>

                <Text style={styles.price}>
                  {item.price} ₽
                </Text>

                <View style={styles.actions}>
                  <TouchableOpacity
                    style={styles.button}
                    onPress={() => startEditing(item)}
                  >
                    <Text style={styles.buttonText}>
                      Изменить
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => confirmDelete(item.id)}
                  >
                    <Text style={styles.deleteText}>
                      Удалить
                    </Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        ))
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
  backButton: {
    marginBottom: 20,
  },
  backText: {
    color: colors.primary,
    fontSize: 15,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  counter: {
    color: colors.secondaryText,
    marginBottom: 20,
  },
  empty: {
    color: colors.secondaryText,
    marginTop: 20,
  },
  card: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: colors.border,
  },
  category: {
    color: colors.primary,
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  description: {
    color: colors.secondaryText,
    marginTop: 6,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginTop: 10,
  },
  label: {
    color: colors.text,
    marginBottom: 5,
  },
  input: {
    backgroundColor: colors.background,
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
  },
  descriptionInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  actions: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 10,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#FCE8E8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    flex: 1,
  },
  deleteText: {
    color: '#BA1A1A',
    fontWeight: 'bold',
  },
  cancelButton: {
    padding: 12,
    alignItems: 'center',
  },
  cancelText: {
    color: colors.secondaryText,
  },
});