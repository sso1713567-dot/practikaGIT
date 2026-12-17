import { View, Text, StyleSheet } from 'react-native';

export default function FavoritesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Избранное</Text>
      <Text style={styles.description}>
        Здесь будут находиться товары, которые ты сохранила.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FA',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#22223A',
  },
  description: {
    fontSize: 15,
    color: '#77778A',
    textAlign: 'center',
    marginTop: 12,
  },
});