
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';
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

export default function EditItemScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const itemId = Array.isArray(id) ? id[0] : id;

  const { items, updateItem } = useItems();

  const item = items.find(
    (currentItem) => String(currentItem.id) === String(itemId)
  );

  function handleCancel() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/my-items');
    }
  }

  function handleUpdateItem(values) {
    updateItem(item.id, values);
    router.replace('/(tabs)/my-items');
  }

  if (!item || item.ownerId !== currentUser.id) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Text style={styles.title}>Item not found</Text>

          <Text style={styles.subtitle}>
            This item does not exist or you do not have permission to edit it.
          </Text>

          <Pressable
            onPress={() => router.replace('/(tabs)/my-items')}
            style={styles.button}
          >
            <Text style={styles.buttonText}>
              Back to My Items
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <Pressable onPress={handleCancel}>
            <Text style={styles.backText}>← My Items</Text>
          </Pressable>

          <Text style={styles.title}>Edit Item</Text>

          <Text style={styles.subtitle}>
            Update the information about your listing.
          </Text>

          <ItemForm
            key={item.id}
            initialValues={item}
            submitLabel="Save Changes"
            onSubmit={handleUpdateItem}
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

  button: {
    backgroundColor: COLORS.primary,
    padding: 14,
    alignItems: 'center',
    borderRadius: 11,
    marginTop: 15,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
