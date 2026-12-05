
import { useState } from 'react';

import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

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

const filters = ['All', 'Available', 'Borrowed'];

// Reusable status badge.
function StatusBadge({ status }) {
  const isAvailable = status === 'Available';

  return (
    <View
      style={[
        styles.statusBadge,
        isAvailable
          ? styles.availableBadge
          : styles.borrowedBadge,
      ]}
    >
      <Text
        style={[
          styles.statusText,
          isAvailable
            ? styles.availableText
            : styles.borrowedText,
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

// One listing card.
function MyItemCard({
  item,
  onView,
  onEdit,
  onDelete,
  onCancelDelete,
  isConfirmingDelete,
}) {
  return (
    <View style={styles.itemCard}>

      {/* Item image */}
      <Image
        source={{ uri: item.image }}
        style={styles.itemImage}
        resizeMode="cover"
      />

      <View style={styles.cardContent}>

        {/* Category and status */}
        <View style={styles.cardTop}>
          <Text style={styles.category}>
            {item.category}
          </Text>

          <StatusBadge status={item.status} />
        </View>

        {/* Item name */}
        <Text style={styles.itemName}>
          {item.name}
        </Text>

        {/* Community */}
        <Text style={styles.community}>
          {item.community}, Lahore
        </Text>

        {/* Owner */}
        <Text style={styles.owner}>
          Listed by {item.owner}
        </Text>

        {/* Actions */}
        {!isConfirmingDelete ? (

          <View style={styles.actions}>

            <Pressable
              onPress={onView}
              style={styles.viewButton}
            >
              <Text style={styles.viewText}>
                View
              </Text>
            </Pressable>

            <Pressable
              onPress={onEdit}
              style={styles.editButton}
            >
              <Text style={styles.editText}>
                Edit
              </Text>
            </Pressable>

            <Pressable
              onPress={onDelete}
              style={styles.deleteButton}
            >
              <Text style={styles.deleteText}>
                Delete
              </Text>
            </Pressable>

          </View>

        ) : (

          <View style={styles.confirmBox}>
            <Text style={styles.confirmText}>
              Remove this listing?
            </Text>

            <View style={styles.confirmActions}>
              <Pressable
                onPress={onCancelDelete}
                style={styles.cancelButton}
              >
                <Text style={styles.cancelText}>
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                onPress={onDelete}
                style={styles.confirmDeleteButton}
              >
                <Text style={styles.confirmDeleteText}>
                  Confirm Remove
                </Text>
              </Pressable>
            </View>
          </View>

        )}

      </View>
    </View>
  );
}

export default function MyItemsScreen() {
  const router = useRouter();

  const { items, deleteItem } = useItems();

  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  // Only show items belonging to the logged-in user.
  const myItems = items.filter(
    (item) => item.ownerId === currentUser.id
  );

  // Statistics.
  const totalCount = myItems.length;

  const availableCount = myItems.filter(
    (item) => item.status === 'Available'
  ).length;

  const borrowedCount = myItems.filter(
    (item) => item.status === 'Borrowed'
  ).length;

  // Search and status filtering.
  const filteredItems = myItems.filter((item) => {
    const matchesFilter =
      selectedFilter === 'All' ||
      item.status === selectedFilter;

    const query = searchQuery.trim().toLowerCase();

    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.community.toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  function handleDelete(itemId) {
    deleteItem(itemId);
    setPendingDeleteId(null);
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.container}>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.brand}>
              BORROWNEST
            </Text>

            <Text style={styles.title}>
              My Items
            </Text>

            <Text style={styles.subtitle}>
              Manage the items you share with your community.
            </Text>
          </View>

          {/* Statistics */}
          <View style={styles.statsContainer}>

            <View style={styles.statCard}>
              <Text style={styles.totalNumber}>
                {totalCount}
              </Text>

              <Text style={styles.statLabel}>
                Total Listings
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.availableNumber}>
                {availableCount}
              </Text>

              <Text style={styles.statLabel}>
                Available
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.borrowedNumber}>
                {borrowedCount}
              </Text>

              <Text style={styles.statLabel}>
                Borrowed
              </Text>
            </View>

          </View>

          {/* Add Item */}
          <Pressable
            onPress={() => router.push('/my-items/add')}
            style={styles.addButton}
          >
            <Text style={styles.addButtonText}>
              + Add New Item
            </Text>
          </Pressable>

          {/* Search */}
          <View style={styles.searchContainer}>
            <Text style={styles.searchIcon}>⌕</Text>

            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search your listings..."
              placeholderTextColor="#94A3B0"
              style={styles.searchInput}
            />
          </View>

          {/* Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            <View style={styles.filtersContainer}>
              {filters.map((filter) => {
                const isSelected = selectedFilter === filter;

                return (
                  <Pressable
                    key={filter}
                    onPress={() => setSelectedFilter(filter)}
                    style={[
                      styles.filterChip,
                      isSelected && styles.activeFilter,
                    ]}
                  >
                    <Text
                      style={[
                        styles.filterText,
                        isSelected && styles.activeFilterText,
                      ]}
                    >
                      {filter}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>

          {/* Listings */}
          <View style={styles.listingsSection}>

            <Text style={styles.sectionTitle}>
              Your Listings ({filteredItems.length})
            </Text>

            {filteredItems.length > 0 ? (

              filteredItems.map((item) => (
                <MyItemCard
                  key={item.id}
                  item={item}
                  isConfirmingDelete={pendingDeleteId === item.id}

                  onView={() =>
                    router.push(`/item/${item.id}`)
                  }

                  onEdit={() =>
                    router.push({
                      pathname: '/my-items/edit/[id]',
                      params: { id: String(item.id) },
                    })
                  }

                  onDelete={() => {
                    if (pendingDeleteId === item.id) {
                      handleDelete(item.id);
                    } else {
                      setPendingDeleteId(item.id);
                    }
                  }}

                  onCancelDelete={() =>
                    setPendingDeleteId(null)
                  }
                />
              ))

            ) : (

              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>
                  No items found
                </Text>

                <Text style={styles.emptyDescription}>
                  Try another search or change the selected filter.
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
    maxWidth: 960,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingBottom: 35,
  },

  header: {
    marginTop: 24,
    marginBottom: 23,
  },

  brand: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 2,
  },

  title: {
    fontSize: 29,
    fontWeight: '800',
    color: COLORS.navy,
    marginTop: 12,
  },

  subtitle: {
    color: COLORS.secondary,
    fontSize: 14,
    marginTop: 7,
    lineHeight: 21,
  },

  statsContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  totalNumber: {
    color: COLORS.navy,
    fontSize: 25,
    fontWeight: '800',
  },

  availableNumber: {
    color: COLORS.primary,
    fontSize: 25,
    fontWeight: '800',
  },

  borrowedNumber: {
    color: '#C18A36',
    fontSize: 25,
    fontWeight: '800',
  },

  statLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 5,
  },

  addButton: {
    height: 52,
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  addButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },

  searchContainer: {
    height: 52,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    marginBottom: 17,
  },

  searchIcon: {
    color: COLORS.secondary,
    fontSize: 23,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.navy,
    outlineStyle: 'none',
  },

  filtersContainer: {
    flexDirection: 'row',
    gap: 10,
  },

  filterChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  activeFilter: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.secondary,
  },

  activeFilterText: {
    color: COLORS.white,
  },

  listingsSection: {
    marginTop: 25,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 16,
  },

  itemCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
    marginBottom: 18,
  },

  itemImage: {
    width: '100%',
    height: 190,
    backgroundColor: '#E7EDF2',
  },

  cardContent: {
    padding: 15,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  category: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },

  availableBadge: {
    backgroundColor: '#E5F8F1',
  },

  borrowedBadge: {
    backgroundColor: '#FFF3D9',
  },

  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },

  availableText: {
    color: '#17845F',
  },

  borrowedText: {
    color: '#A66C13',
  },

  itemName: {
    color: COLORS.navy,
    fontSize: 17,
    fontWeight: '800',
    marginTop: 10,
  },

  community: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 7,
  },

  owner: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 5,
  },

  actions: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 17,
  },

  viewButton: {
    flex: 1,
    backgroundColor: '#EAF0F7',
    borderRadius: 9,
    paddingVertical: 11,
    alignItems: 'center',
  },

  viewText: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '700',
  },

  editButton: {
    flex: 1,
    backgroundColor: '#E5F8F1',
    borderRadius: 9,
    paddingVertical: 11,
    alignItems: 'center',
  },

  editText: {
    color: '#17845F',
    fontSize: 12,
    fontWeight: '700',
  },

  deleteButton: {
    flex: 1,
    backgroundColor: '#FDECEC',
    borderRadius: 9,
    paddingVertical: 11,
    alignItems: 'center',
  },

  deleteText: {
    color: '#DC5555',
    fontSize: 12,
    fontWeight: '700',
  },

  confirmBox: {
    backgroundColor: '#FDECEC',
    padding: 13,
    borderRadius: 10,
    marginTop: 15,
  },

  confirmText: {
    color: '#DC5555',
    fontSize: 13,
    fontWeight: '700',
  },

  confirmActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },

  cancelButton: {
    flex: 1,
    padding: 10,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    alignItems: 'center',
  },

  cancelText: {
    color: COLORS.navy,
    fontSize: 12,
    fontWeight: '700',
  },

  confirmDeleteButton: {
    flex: 1,
    padding: 10,
    backgroundColor: '#DC5555',
    borderRadius: 8,
    alignItems: 'center',
  },

  confirmDeleteText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 45,
  },

  emptyTitle: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
  },

  emptyDescription: {
    color: COLORS.secondary,
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
});
