import { useRouter } from 'expo-router';
import { Button, StyleSheet } from 'react-native';

import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <ThemedView style={styles.container}>
      <Button title="Go to Detail" onPress={() => router.push('/detail')} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
