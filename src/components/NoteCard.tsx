import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onPress?: (note: Note) => void;
  onEdit?: (note: Note) => void;
  onDelete?: (id: string) => void;
}

const badgeStyleByCategory = {
  Work: { backgroundColor: '#ffd6d6' },
  Study: { backgroundColor: '#d6e4ff' },
  Personal: { backgroundColor: '#d6ffd8' },
} as const;

export default function NoteCard({ note, onPress, onEdit, onDelete }: NoteCardProps): JSX.Element {
  return (
    <TouchableOpacity onPress={() => onPress?.(note)} style={styles.card}>
      <View style={styles.row}>
        <View style={[styles.badge, badgeStyleByCategory[note.category]]}>
          <Text style={styles.badgeText}>{note.category}</Text>
        </View>
        <Text style={styles.time}>{new Date(note.createdAt).toLocaleDateString()}</Text>
      </View>

      <Text style={styles.title}>{note.title || 'Untitled'}</Text>
      <Text style={styles.text} numberOfLines={3}>
        {note.text}
      </Text>

      <View style={styles.actions}>
        <Text style={styles.action} onPress={() => onEdit?.(note)}>
          Edit
        </Text>
        <Text style={[styles.action, { color: '#ff5c5c' }]} onPress={() => onDelete?.(note.id)}>
          Delete
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 8 },
  badgeText: { fontSize: 12, fontWeight: '700' },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  text: { fontSize: 14, color: '#444' },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8 },
  action: { marginLeft: 16, color: '#2f6fed', fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  time: { fontSize: 12, color: '#888' },
});
