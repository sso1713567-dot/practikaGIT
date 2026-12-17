import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мой профиль</Text>

      <View style={styles.card}>
        <Text style={styles.avatar}>U</Text>
        <Text style={styles.name}>Пользователь</Text>
        <Text style={styles.email}>student@campus.ru</Text>
      </View>

      <Text style={styles.heading}>Мой аккаунт</Text>
      <Text style={styles.option}>Мои объявления</Text>
      <Text style={styles.option}>Избранное</Text>
      <Text style={styles.option}>Настройки</Text>
      <Text style={styles.option}>Помощь</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,padding: 20,paddingTop: 55,backgroundColor: '#F7F7FA',
  },
  title: {
    fontSize: 26,fontWeight: 'bold',color: '#6750A4',
  },
  card: {
    backgroundColor: 'white',padding: 25,marginTop: 25,alignItems: 'center',borderRadius: 15,
  },
  avatar: {
    fontSize: 35,color: '#6750A4',fontWeight: 'bold',
  },
  name: {
    fontSize: 20,fontWeight: 'bold',marginTop: 10,
  },
  email: {
    color: 'gray',marginTop: 5,
  },
  heading: {
    fontSize: 19,fontWeight: 'bold',marginTop: 25,marginBottom: 10,
  },
  option: {
    backgroundColor: 'white',padding: 15,marginBottom: 8,borderRadius: 10,
  },
});