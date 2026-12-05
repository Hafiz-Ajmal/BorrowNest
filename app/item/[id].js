
import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { useItems } from '@/context/ItemsContext';
import { currentUser } from '@/data/users';

const COLORS = {
  primary: '#25A995',
  navy: '#17324D',
  background: '#F4F7FA',
  secondary: '#667788',
  white: '#FFFFFF',
  border: '#E7EDF2',
};

export default function ItemDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const itemId = Array.isArray(id) ? id[0] : id;

  const { items } = useItems();

  const item = items.find(
    (currentItem) => String(currentItem.id) === String(itemId)
  );

  function goBack() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)');
    }
  }

  if (!item) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyState}>
          <Text style={styles.title}>Item not found</Text>

          <Text style={styles.subtitle}>
            This listing may have been removed.
          </Text>

          <Pressable onPress={goBack} style={styles.button}>
            <Text style={styles.buttonText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isOwner = item.ownerId === currentUser.id;
  const isAvailable = item.status === 'Available';

  function handleRequest() {
    router.push({
      pathname: '/request/new',
      params: { itemId: String(item.id) },
    });
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>

          {/* Back button */}
          <Pressable onPress={goBack}>
            <Text style={styles.backText}>← Back</Text>
          </Pressable>

          {/* Item image */}
          <Image
            source={{ uri: item.image }}
            style={styles.itemImage}
            resizeMode="cover"
          />

          {/* Item information */}
          <View style={styles.detailsCard}>

            <View style={styles.topRow}>
              <Text style={styles.category}>
                {item.category}
              </Text>

              <View
                style={[
                  styles.statusBadge,
                  isAvailable
                    ? styles.availableBadge
                    : styles.unavailableBadge,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    isAvailable
                      ? styles.availableText
                      : styles.unavailableText,
                  ]}
                >
                  {item.status}
                </Text>
              </View>
            </View>

            <Text style={styles.itemName}>
              {item.name}
            </Text>

            <Text style={styles.community}>
              {item.community}, Lahore
            </Text>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              Description
            </Text>

            <Text style={styles.description}>
              {item.description}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>
              Item Owner
            </Text>

            <Text style={styles.owner}>
              {item.owner}
            </Text>

            {/* Request button */}
            {isOwner ? (
              <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                  This is your listing.
                </Text>
              </View>
            ) : isAvailable ? (
              <Pressable
                onPress={handleRequest}
                style={styles.button}
              >
                <Text style={styles.buttonText}>
                  Request to Borrow
                </Text>
              </Pressable>
            ) : (
              <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                  This item is currently unavailable.
                </Text>
              </View>
            )}

          </View>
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
    maxWidth: 850,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 35,
  },

  backText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 18,
  },

  itemImage: {
    width: '100%',
    height: 280,
    borderRadius: 17,
    backgroundColor: '#E7EDF2',
  },

  detailsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    marginTop: 18,
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  category: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },

  statusBadge: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 8,
  },

  availableBadge: {
    backgroundColor: '#E5F8F1',
  },

  unavailableBadge: {
    backgroundColor: '#FFF3D9',
  },

  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },

  availableText: {
    color: '#17845F',
  },

  unavailableText: {
    color: '#A66C13',
  },

  itemName: {
    color: COLORS.navy,
    fontSize: 25,
    fontWeight: '800',
    marginTop: 15,
  },

  community: {
    color: COLORS.secondary,
    fontSize: 13,
    marginTop: 8,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 20,
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 9,
  },

  description: {
    color: COLORS.secondary,
    fontSize: 14,
    lineHeight: 23,
  },

  owner: {
    color: COLORS.secondary,
    fontSize: 14,
  },

  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
  },

  buttonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },

  infoBox: {
    backgroundColor: '#EAF0F7',
    padding: 15,
    borderRadius: 10,
    marginTop: 22,
  },

  infoText: {
    color: COLORS.navy,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
  },

  emptyState: {
    flex: 1,
    padding: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    color: COLORS.navy,
    fontSize: 23,
    fontWeight: '800',
  },

  subtitle: {
    color: COLORS.secondary,
    marginTop: 10,
  },
});
