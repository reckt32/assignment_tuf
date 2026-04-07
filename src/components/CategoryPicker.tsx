import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { useCategoryStore } from '../store/useCategoryStore';
import { Category } from '../types';
import { fontSize, spacing, borderRadius } from '../constants/typography';

interface CategoryPickerProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function CategoryPicker({ selectedId, onSelect }: CategoryPickerProps) {
  const colors = useThemeStore((s) => s.colors);
  const { categories, addCategory } = useCategoryStore();
  const [showModal, setShowModal] = React.useState(false);
  const [newName, setNewName] = React.useState('');

  const handleAddCustom = async () => {
    if (!newName.trim()) return;
    const hue = Math.floor(Math.random() * 360);
    await addCategory(newName.trim(), 'tag', `hsl(${hue}, 60%, 55%)`);
    setNewName('');
    setShowModal(false);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
        {categories.map((cat) => {
          const isSelected = cat.id === selectedId;
          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => onSelect(cat.id)}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected ? cat.color + '30' : colors.inputBg,
                  borderColor: isSelected ? cat.color : colors.border,
                },
              ]}
            >
              <MaterialCommunityIcons name={cat.icon as any} size={16} color={cat.color} />
              <Text style={[styles.chipText, { color: isSelected ? cat.color : colors.textSecondary }]}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          );
        })}
        <TouchableOpacity
          onPress={() => setShowModal(true)}
          style={[styles.chip, { backgroundColor: colors.inputBg, borderColor: colors.border, borderStyle: 'dashed' }]}
        >
          <MaterialCommunityIcons name="plus" size={16} color={colors.accent} />
          <Text style={[styles.chipText, { color: colors.accent }]}>Add</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>New Category</Text>
            <TextInput
              value={newName}
              onChangeText={setNewName}
              placeholder="Category name"
              placeholderTextColor={colors.textMuted}
              style={[styles.modalInput, { color: colors.text, backgroundColor: colors.inputBg, borderColor: colors.border }]}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Text style={{ color: colors.textMuted, fontSize: fontSize.lg }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleAddCustom}>
                <Text style={{ color: colors.accent, fontSize: fontSize.lg, fontWeight: '600' }}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: spacing.lg },
  label: { fontSize: fontSize.md, marginBottom: spacing.sm },
  scroll: { flexGrow: 0 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    marginRight: spacing.sm,
  },
  chipText: { fontSize: fontSize.sm, marginLeft: spacing.xs },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
  },
  modalTitle: { fontSize: fontSize.xl, fontWeight: '600', marginBottom: spacing.lg },
  modalInput: {
    borderWidth: 1,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSize.lg,
    marginBottom: spacing.lg,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
