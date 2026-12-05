
import { useMemo } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { currentUser, users } from '@/data/users';
import { useItems } from '@/context/ItemsContext';
import { useRequests } from '@/context/RequestsContext';

const COLORS = {
  primary: '#25A995',
  navy: '#17324D',
  background: '#F4F7FA',
  secondary: '#667788',
  white: '#FFFFFF',
  border: '#E7EDF2',
};

// Reusable statistic card.
function StatCard({ number, label }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statNumber}>{number}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

// Reusable request status badge.
function StatusBadge({ status }) {
  const statusStyles = {
    Pending: {
      backgroundColor: '#FFF3D9',
      color: '#A66C13',
    },
    Approved: {
      backgroundColor: '#E5F8F1',
      color: '#17845F',
    },
    Rejected: {
      backgroundColor: '#FDECEC',
      color: '#DC5555',
    },
  };

  const style = statusStyles[status] || statusStyles.Pending;

  return (
    <View
      style={[
        styles.statusBadge,
        { backgroundColor: style.backgroundColor },
      ]}
    >
      <Text style={{ color: style.color, fontSize: 11, fontWeight: '700' }}>
        {status}
      </Text>
    </View>
  );
}

// One recent request row.
function RecentRequest({ request, isIncoming, item, person, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.requestCard}>
      <View style={styles.requestInfo}>
        <Text style={styles.requestItemName}>
          {item?.name || 'Item no longer available'}
        </Text>

        <Text style={styles.requestDescription}>
          {isIncoming ? 'Borrow request from ' : 'Borrow request to '}
          {person}
        </Text>

        <Text style={styles.requestDirection}>
          {isIncoming ? 'Incoming request' : 'Outgoing request'}
        </Text>
      </View>

      <StatusBadge status={request.status} />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const router = useRouter();

  const { items } = useItems();
  const { requests } = useRequests();

  // Current user's listings.
  const myItems = items.filter(
    (item) => item.ownerId === currentUser.id
  );

  // Requests where current user is the owner.
  const incomingRequests = requests.filter(
    (request) => request.ownerId === currentUser.id
  );

  // Requests where current user is the borrower.
  const outgoingRequests = requests.filter(
    (request) => request.borrowerId === currentUser.id
  );

  // All requests involving the current user.
  const recentRequests = useMemo(() => {
    return requests
      .filter(
        (request) =>
          request.ownerId === currentUser.id ||
          request.borrowerId === currentUser.id
      )
      .slice(0, 3);
  }, [requests]);

  // Generate initials from the user's name.
  const initials = currentUser.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>

          {/* Page heading */}
          <View style={styles.header}>
            <Text style={styles.brand}>BORROWNEST</Text>
            <Text style={styles.title}>My Profile</Text>
            <Text style={styles.subtitle}>
              Your community account and activity.
            </Text>
          </View>

          {/* User information */}
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}><Image
                source={require('../../assets/images/profile.jpg')}
                style={styles.avatarImage}
              /></Text>
            </View>

            <View style={styles.userInfo}>
              <Text style={styles.userName}>
                {currentUser.name}
              </Text>

              <Text style={styles.userRole}>
                Community Member
              </Text>

              <Text style={styles.userId}>
                Member ID: {currentUser.id}
              </Text>
            </View>
          </View>

          {/* Activity overview */}
          <Text style={styles.sectionTitle}>
            Your Activity
          </Text>

          <View style={styles.statsContainer}>
            <StatCard
              number={myItems.length}
              label="My Listings"
            />

            <StatCard
              number={incomingRequests.length}
              label="Incoming"
            />

            <StatCard
              number={outgoingRequests.length}
              label="Outgoing"
            />
          </View>

          {/* My Listings shortcut */}
          <Text style={styles.sectionTitle}>
            Manage Your Account
          </Text>

          <Pressable
            onPress={() => router.push('/(tabs)/my-items')}
            style={styles.menuCard}
          >
            <View style={styles.menuIcon}>
              <Text style={styles.menuIconText}>▣</Text>
            </View>

            <View style={styles.menuInfo}>
              <Text style={styles.menuTitle}>My Items</Text>
              <Text style={styles.menuDescription}>
                Manage your shared listings
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>

          {/* Requests shortcut */}
          <Pressable
            onPress={() => router.push('/(tabs)/requests')}
            style={styles.menuCard}
          >
            <View style={styles.menuIcon}>
              <Text style={styles.menuIconText}>↔</Text>
            </View>

            <View style={styles.menuInfo}>
              <Text style={styles.menuTitle}>My Requests</Text>
              <Text style={styles.menuDescription}>
                View borrowing and lending requests
              </Text>
            </View>

            <Text style={styles.arrow}>›</Text>
          </Pressable>

          {/* Recent activity */}
          <View style={styles.recentHeader}>
            <Text style={styles.sectionTitle}>
              Recent Requests
            </Text>

            {recentRequests.length > 0 && (
              <Pressable
                onPress={() => router.push('/(tabs)/requests')}
              >
                <Text style={styles.seeAll}>See All</Text>
              </Pressable>
            )}
          </View>

          {recentRequests.length > 0 ? (

            recentRequests.map((request) => {
              const isIncoming =
                request.ownerId === currentUser.id;

              const otherUserId = isIncoming
                ? request.borrowerId
                : request.ownerId;

              const person = users.find(
                (user) => user.id === otherUserId
              )?.name || 'Community Member';

              const item = items.find(
                (item) => item.id === request.itemId
              );

              return (
                <RecentRequest
                  key={request.id}
                  request={request}
                  isIncoming={isIncoming}
                  item={item}
                  person={person}
                  onPress={() => {
                    router.push('/(tabs)/requests');
                  }}
                />
              );
            })

          ) : (

            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>
                No activity yet
              </Text>

              <Text style={styles.emptyDescription}>
                Your borrowing and lending requests will appear here.
              </Text>
            </View>

          )}

          {/* Footer */}
          <Text style={styles.footer}>
            BorrowNest · Share more, own less.
          </Text>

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
    marginBottom: 22,
  },

  brand: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },

  title: {
    color: COLORS.navy,
    fontSize: 29,
    fontWeight: '800',
    marginTop: 12,
  },

  subtitle: {
    color: COLORS.secondary,
    fontSize: 14,
    marginTop: 7,
  },

  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 27,
  },

  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#DDF4EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: COLORS.primary,
    fontSize: 23,
    fontWeight: '800',
  },

  userInfo: {
    flex: 1,
  },

  userName: {
    color: COLORS.navy,
    fontSize: 19,
    fontWeight: '800',
  },

  userRole: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 5,
  },

  userId: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 6,
  },

  sectionTitle: {
    color: COLORS.navy,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 14,
  },

  statsContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 28,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 17,
    paddingHorizontal: 8,
  },

  statNumber: {
    color: COLORS.primary,
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
  },

  statLabel: {
    color: COLORS.secondary,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 5,
  },

  menuCard: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  menuIcon: {
    width: 43,
    height: 43,
    backgroundColor: '#E5F8F1',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuIconText: {
    color: COLORS.primary,
    fontSize: 22,
    fontWeight: '700',
  },

  menuInfo: {
    flex: 1,
    marginLeft: 13,
  },

  menuTitle: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
  },

  menuDescription: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 5,
  },

  arrow: {
    fontSize: 25,
    color: COLORS.secondary,
    marginLeft: 8,
  },

  recentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },

  seeAll: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '700',
  },

  requestCard: {
    backgroundColor: COLORS.white,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },

  requestInfo: {
    flex: 1,
  },

  requestItemName: {
    color: COLORS.navy,
    fontSize: 14,
    fontWeight: '800',
  },

  requestDescription: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 5,
  },

  requestDirection: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 5,
  },

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 8,
  },

  emptyState: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  emptyTitle: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '800',
  },

  emptyDescription: {
    color: COLORS.secondary,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 19,
  },

  footer: {
    textAlign: 'center',
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 30,
  },
  avatarImage: {
    width: 68,
    height: 68,
    borderRadius: 34,
  },
});
