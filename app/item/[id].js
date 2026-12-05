
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';


import { currentUser } from '@/data/users';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useItems } from '@/context/ItemsContext';

const COLORS = {
  primary: '#25A995',
  navy: '#17324D',
  background: '#F4F7FA',
  secondary: '#667788',
  white: '#FFFFFF',
  border: '#E7EDF2',
};

export default function ItemDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  // Get the ID from the dynamic URL.
  const itemId = Array.isArray(id) ? id[0] : id;

  // Find the selected item in static data.
  const { items } = useItems();
  const item = items.find(
    (currentItem) => currentItem.id === itemId
  );

  // Handle browser refresh or direct URL access.
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  // Handle invalid item IDs.
  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFound}>
            Item not found.
          </Text>

          <Pressable onPress={handleBack}>
            <Text style={styles.backText}>
              Go Back
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isOwnItem = item.ownerId === currentUser.id;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={handleBack}
            style={styles.backButton}
          >
            <SymbolView
              name={{
                ios: 'chevron.left',
                android: 'arrow_back',
                web: 'arrow_back',
              }}
              tintColor={COLORS.navy}
              size={21}
            />
          </Pressable>

          <Text style={styles.headerTitle}>
            Item Details
          </Text>

          <View style={styles.headerSpacer} />
        </View>

        {/* Item Image */}
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Main Content */}
        <View style={styles.content}>

          {/* Availability */}
          <View style={[
            styles.statusBadge,
            item.status !== 'Available' && styles.unavailableBadge,
          ]}>
            <Text style={[
              styles.statusText,
              item.status !== 'Available' && styles.unavailableText,
            ]}>
              {item.status}
            </Text>
          </View>

          {/* Item Information */}
          <Text style={styles.category}>
            {item.category}
          </Text>

          <Text style={styles.title}>
            {item.name}
          </Text>

          <View style={styles.locationRow}>
            <SymbolView
              name={{
                ios: 'mappin',
                android: 'location_on',
                web: 'location_on',
              }}
              tintColor={COLORS.secondary}
              size={14}
            />
            <Text style={styles.location}>
              {item.community}, Lahore
            </Text>
          </View>

          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionTitle}>
            About this item
          </Text>

          <Text style={styles.description}>
            {item.description ||
              'No description available for this item.'}
          </Text>

          <View style={styles.divider} />

          {/* Owner */}
          <Text style={styles.sectionTitle}>
            Listed by
          </Text>

          <View style={styles.ownerCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.owner.charAt(0)}
              </Text>
            </View>

            <View style={styles.ownerInfo}>
              <Text style={styles.ownerName}>
                {item.owner}
              </Text>

              <Text style={styles.ownerSubtitle}>
                Community member
              </Text>
            </View>

          </View>

          <View style={styles.divider} />

          {/* Request to Borrow */}
          <Pressable
            disabled={item.status !== 'Available' || isOwnItem}
            onPress={() => {
              router.push(`/request/new?itemId=${item.id}`);
            }}
            style={[
              styles.requestButton,
              (item.status !== 'Available' || isOwnItem) &&
              styles.disabledButton,
            ]}
          >
            <Text style={styles.requestButtonText}>
              {isOwnItem
                ? 'Your Own Listing'
                : item.status === 'Available'
                  ? 'Request to Borrow'
                  : 'Currently Unavailable'}
            </Text>
          </Pressable>

          <Text style={styles.note}>
            Arrange the physical exchange directly
            with the owner.
          </Text>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },

  backButton: {
    width: 38,
    height: 38,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
  },

  headerSpacer: {
    width: 38,
  },

  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#E7EDF2',
  },

  content: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    padding: 22,
    paddingBottom: 40,
  },

  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5F8F1',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9,
    marginBottom: 15,
  },

  statusText: {
    color: '#17845F',
    fontSize: 12,
    fontWeight: '700',
  },

  unavailableBadge: {
    backgroundColor: '#FDECEC',
  },

  unavailableText: {
    color: '#DC5555',
  },

  category: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },

  title: {
    color: COLORS.navy,
    fontSize: 27,
    fontWeight: '800',
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 12,
  },

  location: {
    fontSize: 14,
    color: COLORS.secondary,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 24,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 12,
  },

  description: {
    fontSize: 14,
    lineHeight: 23,
    color: COLORS.secondary,
  },

  ownerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    padding: 14,
    borderRadius: 14,
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 24,
    backgroundColor: '#DDF4EE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    fontSize: 19,
    color: COLORS.primary,
    fontWeight: '800',
  },

  ownerInfo: {
    flex: 1,
  },

  ownerName: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '700',
  },

  ownerSubtitle: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 4,
  },

  requestButton: {
    height: 54,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },

  disabledButton: {
    backgroundColor: '#AAB5BE',
  },

  pressedButton: {
    opacity: 0.8,
  },

  requestButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },

  note: {
    color: COLORS.secondary,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 12,
  },

  notFoundContainer: {
    padding: 24,
  },

  notFound: {
    color: COLORS.navy,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 15,
  },

  backText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});
