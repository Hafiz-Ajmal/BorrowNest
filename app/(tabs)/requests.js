
import { useEffect, useState } from 'react';

import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useRequests } from '@/context/RequestsContext';

import { useItems } from '@/context/ItemsContext';
import { currentUser, users } from '@/data/users';

const COLORS = {
  primary: '#25A995',
  navy: '#17324D',
  background: '#F4F7FA',
  secondary: '#667788',
  white: '#FFFFFF',
  border: '#E7EDF2',
};

const statusFilters = [
  'All',
  'Pending',
  'Approved',
  'Rejected',
];

// Displays the appropriate status badge.
function StatusBadge({ status }) {
  const badgeStyles = {
    Pending: styles.pendingBadge,
    Approved: styles.approvedBadge,
    Rejected: styles.rejectedBadge,
  };

  const textStyles = {
    Pending: styles.pendingText,
    Approved: styles.approvedText,
    Rejected: styles.rejectedText,
  };

  return (
    <View style={[styles.statusBadge, badgeStyles[status]]}>
      <Text style={[styles.statusText, textStyles[status]]}>
        {status}
      </Text>
    </View>
  );
}

// Displays one borrowing request.
function RequestCard({
  request,
  isIncoming,
  onApprove,
  onReject,
  onViewItem,
  onRemove,
}) {
  const { items } = useItems();
  const item = items.find(
    (currentItem) => currentItem.id === request.itemId
  );

  if (!item) {
    return null;
  }

  // Find the person on the opposite side of this request.
  const otherUserId = isIncoming
    ? request.borrowerId
    : request.ownerId;
  
  const otherUser = users.find(
    (user) => user.id === otherUserId
  );

  return (
    <View style={styles.requestCard}>

      {/* Item information */}
      <View style={styles.cardTop}>
        <Image
          source={{ uri: item.image }}
          style={styles.itemImage}
          resizeMode="cover"
        />

        <View style={styles.itemInfo}>
          <Text style={styles.category}>
            {item.category}
          </Text>

          <Text style={styles.itemName}>
            {item.name}
          </Text>

          <Text style={styles.partyName}>
            {isIncoming ? 'Requested by ' : 'Requested from '}
            {otherUser?.name || 'Unknown user'}
          </Text>
        </View>

        <StatusBadge status={request.status} />
      </View>

      {/* Request information */}
      <View style={styles.detailsBox}>
        <Text style={styles.detailLabel}>
          Requested return date
        </Text>

        <Text style={styles.detailValue}>
          {request.returnDate}
        </Text>

        <Text style={styles.messageLabel}>
          Message
        </Text>

        <Text style={styles.message}>
          {request.message || 'No message provided.'}
        </Text>
      </View>

      {/* Actions */}
      <View style={styles.cardActions}>

        <Pressable
          onPress={onViewItem}
          style={styles.viewButton}
        >
          <Text style={styles.viewButtonText}>
            View Item
          </Text>
        </Pressable>

        {/* Only the owner can approve or reject pending requests. */}
        {isIncoming && request.status === 'Pending' && (
          <>
            <Pressable
              onPress={onApprove}
              style={styles.approveButton}
            >
              <Text style={styles.actionText}>
                Approve
              </Text>
            </Pressable>

            <Pressable
              onPress={onReject}
              style={styles.rejectButton}
            >
              <Text style={styles.rejectText}>
                Reject
              </Text>
            </Pressable>
          </>
        )}

        <Pressable
          onPress={onRemove}
          style={styles.removeButton}
        >
          <Text style={styles.removeText}>
            Remove
          </Text>
        </Pressable>

      </View>

    </View>
  );
}

export default function RequestsScreen() {
  const router = useRouter();

  const { tab } = useLocalSearchParams();

  const {
    requests,
    updateRequestStatus,
    removeRequest,
  } = useRequests();

  const [activeTab, setActiveTab] = useState(
    tab === 'outgoing' ? 'outgoing' : 'incoming'
  );

  const [selectedStatus, setSelectedStatus] = useState('All');

  // Handle navigation from the Request Form.
  const requestedTab = Array.isArray(tab) ? tab[0] : tab;

  useEffect(() => {
    if (requestedTab === 'incoming' || requestedTab === 'outgoing') {
      setActiveTab(requestedTab);
      setSelectedStatus('All');
    }
  }, [requestedTab]);

  // Calculate counts for the currently signed-in user.
  const incomingCount = requests.filter(
    (request) => request.ownerId === currentUser.id
  ).length;

  const outgoingCount = requests.filter(
    (request) => request.borrowerId === currentUser.id
  ).length;

  // Filter requests using the user's identity and selected status.
  const filteredRequests = requests.filter((request) => {
    const matchesDirection =
      activeTab === 'incoming'
        ? request.ownerId === currentUser.id
        : request.borrowerId === currentUser.id;

    const matchesStatus =
      selectedStatus === 'All' ||
      request.status === selectedStatus;

    return matchesDirection && matchesStatus;
  });

  function changeTab(tabName) {
    setActiveTab(tabName);
    setSelectedStatus('All');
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
              My Requests
            </Text>

            <Text style={styles.subtitle}>
              Manage your incoming and outgoing requests.
            </Text>
          </View>

          {/* Statistics */}
          <View style={styles.statsContainer}>

            <View style={styles.statCard}>
              <Text style={styles.incomingNumber}>
                {incomingCount}
              </Text>

              <Text style={styles.statLabel}>
                Incoming Requests
              </Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.outgoingNumber}>
                {outgoingCount}
              </Text>

              <Text style={styles.statLabel}>
                Outgoing Requests
              </Text>
            </View>

          </View>

          {/* Incoming / Outgoing tabs */}
          <View style={styles.tabsContainer}>

            <Pressable
              onPress={() => changeTab('incoming')}
              style={[
                styles.tab,
                activeTab === 'incoming' && styles.activeTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'incoming' && styles.activeTabText,
                ]}
              >
                Incoming ({incomingCount})
              </Text>
            </Pressable>

            <Pressable
              onPress={() => changeTab('outgoing')}
              style={[
                styles.tab,
                activeTab === 'outgoing' && styles.activeTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'outgoing' && styles.activeTabText,
                ]}
              >
                Outgoing ({outgoingCount})
              </Text>
            </Pressable>

          </View>

          {/* Status filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
          >
            <View style={styles.filtersContainer}>
              {statusFilters.map((status) => {
                const isSelected = selectedStatus === status;

                return (
                  <Pressable
                    key={status}
                    onPress={() => setSelectedStatus(status)}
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
                      {status}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>

          {/* Request list */}
          <View style={styles.requestsSection}>

            <Text style={styles.sectionTitle}>
              {activeTab === 'incoming'
                ? 'Requests received'
                : 'Requests sent'}
            </Text>

            {filteredRequests.length > 0 ? (

              filteredRequests.map((request) => (
                <RequestCard
                  key={request.id}
                  request={request}
                  isIncoming={activeTab === 'incoming'}

                  onApprove={() =>
                    updateRequestStatus(request.id, 'Approved')
                  }

                  onReject={() =>
                    updateRequestStatus(request.id, 'Rejected')
                  }

                  onRemove={() =>
                    removeRequest(request.id)
                  }

                  onViewItem={() =>
                    router.push(`/item/${request.itemId}`)
                  }
                />
              ))

            ) : (

              <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>
                  No requests found
                </Text>

                <Text style={styles.emptyDescription}>
                  There are no requests matching this selection.
                </Text>
              </View>

            )}

          </View>

          <View style={styles.footerNote}>
            <Text style={styles.footerText}>
              Requests are currently stored in temporary app state.
              They are not saved to a database.
            </Text>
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
    marginBottom: 25,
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
  },

  statsContainer: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 25,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 18,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  incomingNumber: {
    color: COLORS.primary,
    fontSize: 27,
    fontWeight: '800',
  },

  outgoingNumber: {
    color: COLORS.navy,
    fontSize: 27,
    fontWeight: '800',
  },

  statLabel: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 5,
  },

  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#E9EEF2',
    padding: 5,
    borderRadius: 13,
    marginBottom: 18,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 13,
    borderRadius: 10,
  },

  activeTab: {
    backgroundColor: COLORS.primary,
  },

  tabText: {
    color: COLORS.secondary,
    fontSize: 13,
    fontWeight: '700',
  },

  activeTabText: {
    color: COLORS.white,
  },

  filtersContainer: {
    flexDirection: 'row',
    gap: 9,
    paddingBottom: 8,
  },

  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 22,
  },

  activeFilter: {
    backgroundColor: COLORS.navy,
    borderColor: COLORS.navy,
  },

  filterText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: '600',
  },

  activeFilterText: {
    color: COLORS.white,
  },

  requestsSection: {
    marginTop: 22,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 16,
  },

  requestCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 15,
    marginBottom: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  itemImage: {
    width: 82,
    height: 85,
    borderRadius: 11,
    backgroundColor: '#E7EDF2',
  },

  itemInfo: {
    flex: 1,
  },

  category: {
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

  partyName: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 7,
  },

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },

  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },

  pendingBadge: {
    backgroundColor: '#FFF3D9',
  },

  pendingText: {
    color: '#A66C13',
  },

  approvedBadge: {
    backgroundColor: '#E5F8F1',
  },

  approvedText: {
    color: '#17845F',
  },

  rejectedBadge: {
    backgroundColor: '#FDECEC',
  },

  rejectedText: {
    color: '#DC5555',
  },

  detailsBox: {
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 11,
    marginTop: 15,
  },

  detailLabel: {
    color: COLORS.secondary,
    fontSize: 11,
  },

  detailValue: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 5,
  },

  messageLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 13,
  },

  message: {
    color: COLORS.navy,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 5,
  },

  cardActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 15,
  },

  viewButton: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    backgroundColor: '#EAF0F7',
    borderRadius: 9,
  },

  viewButtonText: {
    color: COLORS.navy,
    fontSize: 11,
    fontWeight: '700',
  },

  approveButton: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    backgroundColor: COLORS.primary,
    borderRadius: 9,
  },

  actionText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },

  rejectButton: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    backgroundColor: '#FDECEC',
    borderRadius: 9,
  },

  rejectText: {
    color: '#DC5555',
    fontSize: 11,
    fontWeight: '700',
  },

  removeButton: {
    paddingHorizontal: 13,
    paddingVertical: 10,
    backgroundColor: '#FDECEC',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#F5CDCD',
  },

  removeText: {
    color: '#DC5555',
    fontSize: 11,
    fontWeight: '700',
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 45,
  },

  emptyTitle: {
    color: COLORS.navy,
    fontSize: 17,
    fontWeight: '800',
  },

  emptyDescription: {
    color: COLORS.secondary,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },

  footerNote: {
    marginTop: 20,
    padding: 13,
    backgroundColor: '#EAF0F7',
    borderRadius: 11,
  },

  footerText: {
    color: COLORS.secondary,
    fontSize: 11,
    lineHeight: 18,
    textAlign: 'center',
  },
});
