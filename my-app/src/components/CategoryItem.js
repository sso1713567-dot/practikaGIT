import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CategoryItem({ title, onPress }) {
  return (
    <TouchableOpacity
      style={styles.category}
      onPress={onPress}
    >
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  category: {
    backgroundColor: '#EADDFF',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 20,
    marginRight: 10,
  },
  title: {
    color: '#6750A4',
    fontWeight: '600',
  },
});