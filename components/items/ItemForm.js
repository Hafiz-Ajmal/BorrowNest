
import { useState } from 'react';

import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

const COLORS = {
  primary: '#25A995',
  navy: '#17324D',
  secondary: '#667788',
  white: '#FFFFFF',
  border: '#E7EDF2',
};

function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
}) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94A3B0"
        style={[
          styles.input,
          multiline && styles.textArea,
        ]}
        multiline={multiline}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={keyboardType !== 'url'}
      />
    </View>
  );
}

export default function ItemForm({
  initialValues = {},
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState(initialValues.name || '');
  const [category, setCategory] = useState(initialValues.category || '');
  const [community, setCommunity] = useState(initialValues.community || '');
  const [description, setDescription] = useState(
    initialValues.description || ''
  );
  const [image, setImage] = useState(initialValues.image || '');

  const [error, setError] = useState('');

  function handleSubmit() {
    const values = {
      name: name.trim(),
      category: category.trim(),
      community: community.trim(),
      description: description.trim(),
      image: image.trim(),
    };

    if (
      !values.name ||
      !values.category ||
      !values.community ||
      !values.description ||
      !values.image
    ) {
      setError('Please complete all fields.');
      return;
    }

    if (!/^https?:\/\/\S+$/i.test(values.image)) {
      setError('Please enter a valid HTTP or HTTPS image URL.');
      return;
    }

    setError('');
    onSubmit(values);
  }

  return (
    <View style={styles.form}>
      <FormField
        label="Item Name"
        value={name}
        onChangeText={setName}
        placeholder="e.g. Canon DSLR Camera"
      />

      <FormField
        label="Category"
        value={category}
        onChangeText={setCategory}
        placeholder="e.g. Electronics"
      />

      <FormField
        label="Community / Area"
        value={community}
        onChangeText={setCommunity}
        placeholder="e.g. Anarkali"
      />

      <FormField
        label="Description"
        value={description}
        onChangeText={setDescription}
        placeholder="Describe your item and its condition..."
        multiline
      />

      <FormField
        label="Image URL"
        value={image}
        onChangeText={setImage}
        placeholder="https://example.com/item-image.jpg"
        keyboardType="url"
        autoCapitalize="none"
      />

      <Text style={styles.helperText}>
        Use a publicly accessible HTTP or HTTPS image URL.
      </Text>

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : null}

      <Pressable
        onPress={handleSubmit}
        style={styles.submitButton}
      >
        <Text style={styles.submitButtonText}>
          {submitLabel}
        </Text>
      </Pressable>

      <Pressable
        onPress={onCancel}
        style={styles.cancelButton}
      >
        <Text style={styles.cancelButtonText}>
          Cancel
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    padding: 18,
  },

  fieldGroup: {
    marginBottom: 18,
  },

  label: {
    color: COLORS.navy,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },

  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    minHeight: 48,
    paddingHorizontal: 13,
    paddingVertical: 12,
    color: COLORS.navy,
    fontSize: 14,
  },

  textArea: {
    height: 115,
    textAlignVertical: 'top',
  },

  helperText: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: -10,
    marginBottom: 15,
  },

  errorText: {
    color: '#DC5555',
    fontSize: 13,
    marginBottom: 14,
    fontWeight: '600',
  },

  submitButton: {
    backgroundColor: COLORS.primary,
    minHeight: 49,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  submitButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '800',
  },

  cancelButton: {
    minHeight: 45,
    marginTop: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelButtonText: {
    color: COLORS.secondary,
    fontSize: 13,
    fontWeight: '700',
  },
});
