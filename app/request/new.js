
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

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  useLocalSearchParams,
  useRouter,
} from 'expo-router';

import { useRequests } from '@/context/RequestsContext';
import { useItems } from '@/context/ItemsContext';
import { currentUser } from '@/data/users';

const COLORS = {
  primary: '#25A995',
  navy: '#17324D',
  background: '#F4F7FA',
  secondary: '#667788',
  white: '#FFFFFF',
  border: '#E7EDF2',
  red: '#DC5555',
};

function isValidFutureDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);

  const selectedDate = new Date(year, month - 1, day);

  const isRealDate =
    selectedDate.getFullYear() === year &&
    selectedDate.getMonth() === month - 1 &&
    selectedDate.getDate() === day;

  if (!isRealDate) {
    return false;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return selectedDate > today;
}

export default function RequestFormScreen() {
  const { itemId } = useLocalSearchParams();
  const router = useRouter();

  const { addRequest } = useRequests();

  const selectedId = Array.isArray(itemId)
    ? itemId[0]
    : itemId;
  const { items } = useItems();
  const item = items.find(
    (currentItem) => currentItem.id === selectedId
  );

  const [returnDate, setReturnDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    setError('');

    if (submitted) {
      return;
    }

    if (!returnDate.trim()) {
      setError('Please enter your requested return date.');
      return;
    }

    if (!isValidFutureDate(returnDate.trim())) {
      setError(
        'Enter a real future date in YYYY-MM-DD format.'
      );
      return;
    }

    if (!item) {
      setError('Item not found.');
      return;
    }

    if (item.status !== 'Available') {
      setError('This item is currently unavailable.');
      return;
    }

    if (item.ownerId === currentUser.id) {
      setError('You cannot request to borrow your own item.');
      return;
    }

    // Create one request shared by both participants.
    addRequest({
      itemId: item.id,
      ownerId: item.ownerId,
      borrowerId: currentUser.id,
      returnDate: returnDate.trim(),
      message: message.trim(),
    });

    setSubmitted(true);
  }

  if (!item) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Item not found</Text>

          <Pressable onPress={() => router.back()}>
            <Text style={styles.backText}>Go Back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const isOwnItem = item.ownerId === currentUser.id;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          {/* Header */}
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>
              ‹ Back to item details
            </Text>
          </Pressable>

          <Text style={styles.brand}>BORROWNEST</Text>

          <Text style={styles.title}>
            Request to Borrow
          </Text>

          <Text style={styles.subtitle}>
            Tell the owner when you plan to return this item.
          </Text>

          {/* Selected item */}
          <Text style={styles.sectionTitle}>
            Selected Item
          </Text>

          <View style={styles.itemCard}>
            <Image
              source={{ uri: item.image }}
              style={styles.itemImage}
              resizeMode="cover"
            />

            <View style={styles.itemInfo}>
              <Text style={styles.itemCategory}>
                {item.category}
              </Text>

              <Text style={styles.itemName}>
                {item.name}
              </Text>

              <Text style={styles.owner}>
                Owner: {item.owner}
              </Text>

              <Text style={styles.location}>
                {item.community}, Lahore
              </Text>
            </View>
          </View>

          {/* Return date */}
          <View style={styles.formSection}>
            <Text style={styles.label}>
              Requested Return Date *
            </Text>

            <TextInput
              value={returnDate}
              onChangeText={(value) => {
                setReturnDate(value);
                setError('');
              }}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#94A3B0"
              style={styles.input}
            />

            <Text style={styles.hint}>
              Enter the date by which you plan to return the item.
            </Text>
          </View>

          {/* Optional message */}
          <View style={styles.formSection}>
            <Text style={styles.label}>
              Message to Owner
            </Text>

            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Tell the owner why you need this item..."
              placeholderTextColor="#94A3B0"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              style={styles.textArea}
            />
          </View>

          {/* Error */}
          {error !== '' && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Success */}
          {submitted && (
            <View style={styles.successBox}>
              <Text style={styles.successTitle}>
                Request submitted successfully!
              </Text>

              <Text style={styles.successText}>
                Your request is now Pending. You can find it
                under Outgoing Requests.
              </Text>

              <Pressable
                onPress={() =>
                  router.replace('/(tabs)/requests?tab=outgoing')
                }
                style={styles.viewRequestsButton}
              >
                <Text style={styles.viewRequestsText}>
                  View My Requests
                </Text>
              </Pressable>
            </View>
          )}

          {/* Submit */}
          <Pressable
            onPress={handleSubmit}
            disabled={submitted || isOwnItem}
            style={[
              styles.submitButton,
              (submitted || isOwnItem) && styles.disabledButton,
            ]}
          >
            <Text style={styles.submitText}>
              {isOwnItem
                ? 'Your Own Listing'
                : submitted
                  ? 'Request Submitted'
                  : 'Submit Request'}
            </Text>
          </Pressable>

          <Text style={styles.footerNote}>
            The physical handover will be arranged directly
            between the borrower and owner.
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

  content: {
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
    padding: 22,
    paddingBottom: 40,
  },

  backButton: {
    marginBottom: 25,
  },

  backText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '700',
  },

  brand: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.navy,
    marginTop: 12,
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.secondary,
    marginTop: 8,
    marginBottom: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 14,
  },

  itemCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  itemImage: {
    width: 115,
    minHeight: 125,
    backgroundColor: '#E7EDF2',
  },

  itemInfo: {
    flex: 1,
    justifyContent: 'center',
    padding: 12,
  },

  itemCategory: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: '700',
  },

  itemName: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 5,
  },

  owner: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 8,
  },

  location: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 4,
  },

  formSection: {
    marginTop: 27,
  },

  label: {
    fontSize: 15,
    color: COLORS.navy,
    fontWeight: '700',
    marginBottom: 10,
  },

  input: {
    height: 52,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    color: COLORS.navy,
    fontSize: 14,
    outlineStyle: 'none',
  },

  hint: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 8,
    lineHeight: 18,
  },

  textArea: {
    minHeight: 115,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 14,
    color: COLORS.navy,
    fontSize: 14,
    outlineStyle: 'none',
  },

  errorBox: {
    backgroundColor: '#FDECEC',
    borderRadius: 10,
    padding: 13,
    marginTop: 20,
  },

  errorText: {
    color: COLORS.red,
    fontSize: 13,
  },

  successBox: {
    backgroundColor: '#E5F8F1',
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
  },

  successTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#17845F',
  },

  successText: {
    fontSize: 13,
    color: '#376C58',
    marginTop: 7,
    lineHeight: 20,
  },

  viewRequestsButton: {
    backgroundColor: COLORS.white,
    padding: 11,
    borderRadius: 9,
    alignSelf: 'flex-start',
    marginTop: 14,
  },

  viewRequestsText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '800',
  },

  submitButton: {
    height: 54,
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },

  disabledButton: {
    backgroundColor: '#AAB5BE',
  },

  submitText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '800',
  },

  footerNote: {
    color: COLORS.secondary,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 15,
  },
});
