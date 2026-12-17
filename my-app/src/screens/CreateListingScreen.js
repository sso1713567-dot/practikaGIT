import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function CreateListingScreen({ onCreateListing }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const publish = () => {
    if (!title || !price || !description || Number(price) <= 0) {alert('Заполните все поля правильно');
      return;
    }

    onCreateListing?.({title,price: Number(price),description,category: 'Разное',
    });

    alert('Объявление создано');
    setTitle('');
    setPrice('');
    setDescription('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Новое объявление</Text>
      <TextInput style={styles.input} placeholder="Название" value={title} onChangeText={setTitle} />
      <TextInput style={styles.input} placeholder="Цена" keyboardType="numeric" value={price} onChangeText={setPrice} />
      <TextInput style={styles.input} placeholder="Описание" value={description} onChangeText={setDescription} />
      <Button title="Опубликовать" onPress={publish} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F7F7FA' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { backgroundColor: 'white', padding: 12, marginBottom: 12, borderRadius: 8 },
});