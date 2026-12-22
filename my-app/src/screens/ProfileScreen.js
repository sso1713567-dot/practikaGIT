import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import useUserStore from '../store/UserStore';

export default function ProfileScreen({ onOpenMyListings }) {
  const user = useUserStore((state) => state.user);
  const isAuthenticated = useUserStore((state) => state.isAuthenticated);
  const updateProfile = useUserStore((state) => state.updateProfile);
  const login = useUserStore((state) => state.login);
  const logout = useUserStore((state) => state.logout);

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');

  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
    setPhone(user?.phone || '');
  }, [user]);

  const handleSave = () => {
    updateProfile({
      name: name,
      email: email,
      phone: phone,
    });
  };

  const handleLogin = () => {
    login({
      id: 'student1',
      name: 'Студент',
      email: 'student@campus.ru',
      phone: '',
      avatar: null,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Мой профиль</Text>

      {isAuthenticated && user ? (
        <>
          <View style={styles.card}>
            <Text style={styles.avatar}>
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </Text>

            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>

          <Text style={styles.heading}>Данные аккаунта</Text>

          <Text style={styles.label}>Имя</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Введите имя"
          />

          <Text style={styles.label}>Почта</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Введите почту"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Телефон</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Введите телефон"
            keyboardType="phone-pad"
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.saveText}>Сохранить изменения</Text>
          </TouchableOpacity>

          <Text style={styles.heading}>Мой аккаунт</Text>

          <TouchableOpacity
  style={styles.option}
  onPress={onOpenMyListings}
>
  <Text>Мои объявления</Text>
</TouchableOpacity>
          <Text style={styles.option}>Избранное</Text>
          <Text style={styles.option}>Настройки</Text>
          <Text style={styles.option}>Помощь</Text>

          <TouchableOpacity
            style={styles.logoutButton}
            onPress={logout}
          >
            <Text style={styles.logoutText}>Выйти из аккаунта</Text>
          </TouchableOpacity>
        </>
      ) : (
        <View style={styles.card}>
          <Text style={styles.name}>Вы не авторизованы</Text>

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleLogin}
          >
            <Text style={styles.saveText}>Войти как студент</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FA',
  },
  content: {
    padding: 20,
    paddingTop: 55,
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#6750A4',
  },
  card: {
    backgroundColor: 'white',
    padding: 25,
    marginTop: 25,
    alignItems: 'center',
    borderRadius: 15,
  },
  avatar: {
    fontSize: 35,color: '#6750A4',
    fontWeight: 'bold',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
  email: {
    color: 'gray',
    marginTop: 5,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    color: '#444',
    marginBottom: 6,
  },
  input: {
    backgroundColor: 'white',
    padding: 13,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E5EC',
  },
  saveButton: {
    backgroundColor: '#6750A4',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  saveText: {
    color: 'white',
    fontWeight: 'bold',
  },
  option: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 8,
    borderRadius: 10,
  },
  logoutButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 15,
  },
  logoutText: {
    color: '#BA1A1A',
    fontWeight: 'bold',
  },
});