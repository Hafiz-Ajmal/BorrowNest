
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import ItemForm from '@/components/items/ItemForm';
import { useItems } from '@/context/ItemsContext';
import { currentUser } from '@/data/users';

const COLORS = {
  primary: '#25A995',
  navy: '#17324D',
  background: '#F4F7FA',
  secondary: '#667788',
};

export default function AddItemScreen() {
  const router = useRouter();
  const { addItem } = useItems();

  function handleAddItem(values) {
    addItem({
      ...values,
      owner: currentUser.name,
      ownerId: currentUser.id,
    });

    router.replace('/(tabs)/my-items');
  }

  function handleCancel() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/my-items');
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>

          <Pressable onPress={handleCancel}>
            <Text style={styles.backText}>
              ← My Items
            </Text>
          </Pressable>

          <Text style={styles.title}>
            Add New Item
          </Text>

          <Text style={styles.subtitle}>
            Share something useful with your community.
          </Text>

          <ItemForm
            submitLabel="Create Listing"
            onSubmit={handleAddItem}
            onCancel={handleCancel}
          />

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    width: '100%',
    maxWidth: 700,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 35,
  },

  backText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 22,
  },

  title: {
    color: COLORS.navy,
    fontSize: 27,
    fontWeight: '800',
  },

  subtitle: {
    color: COLORS.secondary,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
    marginBottom: 23,
  },
});
