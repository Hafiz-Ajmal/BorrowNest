
import { useRouter } from 'expo-router';
import { useState } from 'react';

import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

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

const categories = [
  'All',
  'Electronics',
  'Sports',
  'Tools',
  'Books',
  'Furniture',
];

function ItemCard({ item, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.itemCard,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.itemImage}
        resizeMode="cover"
      />

      <View style={styles.availableBadge}>
        <Text style={styles.availableText}>
          {item.status}
        </Text>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.categoryText}>
          {item.category}
        </Text>

        <Text style={styles.itemName}>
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

          <Text style={styles.locationText}>
            {item.community}, Lahore
          </Text>
        </View>

        <View style={styles.ownerRow}>
          <View style={styles.ownerAvatar}>
            <Text style={styles.ownerInitial}>
              {item.owner.charAt(0)}
            </Text>
          </View>

          <Text style={styles.ownerName}>
            {item.owner}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const router = useRouter();

  // Filter items by selected category and search query.
  const { items } = useItems();
  const filteredItems = items.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      item.category === selectedCategory;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.community.toLowerCase().includes(query) ||
      item.owner.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  // Initially show two items. View All displays the remaining items.
  const displayedItems = showAll
    ? filteredItems
    : filteredItems.slice(0, 2);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>

          {/* Header */}
          <View style={styles.header}>
            <View style={styles.brandContainer}>
              <View style={styles.logo}>
                <SymbolView
                  name={{
                    ios: 'shippingbox.fill',
                    android: 'inventory_2',
                    web: 'package',
                  }}
                  tintColor={COLORS.white}
                  size={22}
                />
              </View>

              <Text style={styles.brandName}>
                BorrowNest
              </Text>
            </View>

            <View style={styles.notificationButton}>
              <SymbolView
                name={{
                  ios: 'bell',
                  android: 'notifications',
                  web: 'notifications',
                }}
                tintColor={COLORS.navy}
                size={22}
              />
            </View>
          </View>

          {/* Welcome section */}
          <View style={styles.welcomeSection}>
            <Text style={styles.greeting}>
              Welcome back!
            </Text>

            <Text style={styles.heading}>
              Borrow what you need.
              {'\n'}
              Share what you have.
            </Text>

            <Text style={styles.subtitle}>
              Discover useful items from your community.
            </Text>
          </View>

          {/* Search */}
          <View style={styles.searchContainer}>
            <SymbolView
              name={{
                ios: 'magnifyingglass',
                android: 'search',
                web: 'search',
              }}
              tintColor={COLORS.secondary}
              size={21}
            />

            <TextInput
              placeholder="Search cameras, books, tools..."
              placeholderTextColor="#94A3B0"
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={(text) => {
                setSearchQuery(text);
                setShowAll(false);
              }}
            />

            <View style={styles.filterButton}>
              <SymbolView
                name={{
                  ios: 'slider.horizontal.3',
                  android: 'tune',
                  web: 'tune',
                }}
                tintColor={COLORS.white}
                size={19}
              />
            </View>
          </View>

          {/* Categories */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Categories
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              <View style={styles.categoryContainer}>
                {categories.map((category) => {
                  const isSelected =
                    selectedCategory === category;

                  return (
                    <Pressable
                      key={category}
                      onPress={() => {
                        setSelectedCategory(category);
                        setShowAll(false);
                      }}
                      style={[
                        styles.categoryChip,
                        isSelected && styles.activeCategory,
                      ]}
                    >
                      <Text
                        style={[
                          styles.categoryLabel,
                          isSelected && styles.activeCategoryLabel,
                        ]}
                      >
                        {category}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>
          </View>

          {/* Community */}
          <View style={styles.communityCard}>
            <View style={styles.communityIcon}>
              <SymbolView
                name={{
                  ios: 'mappin',
                  android: 'location_on',
                  web: 'location_on',
                }}
                tintColor={COLORS.secondary}
                size={14}
              />
            </View>

            <View style={styles.communityInfo}>
              <Text style={styles.communityLabel}>
                YOUR COMMUNITY
              </Text>

              <Text style={styles.communityName}>
                Lahore, Pakistan
              </Text>
            </View>

            <SymbolView
              name={{
                ios: 'chevron.down',
                android: 'keyboard_arrow_down',
                web: 'chevron-down',
              }}
              tintColor={COLORS.secondary}
              size={18}
            />
          </View>

          {/* Items */}
          <View style={styles.itemsSection}>

            {/* Items Header */}
            <View style={styles.itemsHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Available Items
                </Text>

                <Text style={styles.itemsSubtitle}>
                  Find something useful near you
                </Text>
              </View>

              {filteredItems.length > 2 && (
                <Pressable
                  onPress={() => setShowAll((previous) => !previous)}
                >
                  <Text style={styles.viewAll}>
                    {showAll ? 'Show less' : 'View all'}
                  </Text>
                </Pressable>
              )}
            </View>

            {/* Items Grid */}
            <View style={styles.itemsGrid}>
              {displayedItems.length > 0 ? (

                displayedItems.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    onPress={() => router.push(`/item/${item.id}`)}
                  />
                ))

              ) : (

                <View style={styles.emptyState}>
                  <Text style={styles.emptyTitle}>
                    No items found
                  </Text>

                  <Text style={styles.emptyDescription}>
                    Try another search or select a different category.
                  </Text>
                </View>

              )}
            </View>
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
    maxWidth: 960,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingBottom: 30,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
  },

  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  logo: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  brandName: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.navy,
  },

  notificationButton: {
    width: 42,
    height: 42,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },

  welcomeSection: {
    marginTop: 18,
    marginBottom: 24,
  },

  greeting: {
    fontSize: 15,
    color: COLORS.primary,
    fontWeight: '700',
    marginBottom: 9,
  },

  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 39,
  },

  subtitle: {
    color: COLORS.secondary,
    fontSize: 14,
    marginTop: 10,
  },

  searchContainer: {
    height: 56,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.navy,
    outlineStyle: 'none',
  },

  filterButton: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  section: {
    marginTop: 27,
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: 19,
    fontWeight: '800',
  },

  categoryContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },

  categoryChip: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeCategory: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryLabel: {
    color: COLORS.secondary,
    fontSize: 13,
    fontWeight: '600',
  },

  activeCategoryLabel: {
    color: COLORS.white,
  },

  communityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 15,
    marginTop: 25,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  communityIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#E8F7F3',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  communityInfo: {
    flex: 1,
  },

  communityLabel: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },

  communityName: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '700',
    marginTop: 4,
  },

  itemsSection: {
    marginTop: 30,
  },

  itemsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },

  itemsSubtitle: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 5,
  },

  viewAll: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 13,
  },

  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 15,
  },

  itemCard: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  itemImage: {
    width: '100%',
    height: 145,
    backgroundColor: '#E7EDF2',
  },

  availableBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#E5F8F1',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },

  availableText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#17845F',
  },

  cardContent: {
    padding: 12,
  },

  categoryText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '700',
  },

  itemName: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 5,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 10,
  },

  locationText: {
    color: COLORS.secondary,
    fontSize: 10,
    flexShrink: 1,
  },

  ownerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 10,
    marginTop: 12,
    gap: 7,
  },

  ownerAvatar: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: '#E8F7F3',
    justifyContent: 'center',
    alignItems: 'center',
  },

  ownerInitial: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 11,
  },

  ownerName: {
    fontSize: 11,
    color: COLORS.secondary,
    fontWeight: '600',
  },

  emptyState: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 40,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.navy,
  },

  emptyDescription: {
    fontSize: 13,
    color: COLORS.secondary,
    marginTop: 8,
    textAlign: 'center',
  },
});
