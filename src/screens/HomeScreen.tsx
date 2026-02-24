import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNotes } from '../context/NotesContext';
import { useAuth } from '../context/AuthContext';
import NoteCard from '../components/NoteCard';
import CustomButton from '../components/CustomButton';
import type { Note, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props): JSX.Element {
  const { notes, deleteNote, searchNotes, sortNotes } = useNotes();
  const { user } = useAuth();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => searchNotes(query), [notes, query, searchNotes]);

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.welcome}>Home</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.username?.[0] ?? 'U'}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchWrap}>
        <TextInput placeholder="Search notes" value={query} onChangeText={setQuery} style={styles.search} />
        <View style={styles.sortRow}>
          <CustomButton title="Sort ?" onPress={() => sortNotes('asc')} style={styles.sortButton} />
          <CustomButton title="Sort ?" onPress={() => sortNotes('desc')} style={styles.sortButton} />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: Note }) => (
          <NoteCard
            note={item}
            onPress={(note) => navigation.navigate('NoteDetail', { note })}
            onEdit={(note) => navigation.navigate('AddEditNote', { note })}
            onDelete={deleteNote}
          />
        )}
        contentContainerStyle={styles.listContent}
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddEditNote')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb' },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 },
  welcome: { fontSize: 28, fontWeight: '800' },
  avatar: {
    backgroundColor: '#2f6fed',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700' },
  searchWrap: { paddingHorizontal: 16, marginBottom: 6 },
  search: { backgroundColor: '#fff', padding: 12, borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: '#eee' },
  sortRow: { flexDirection: 'row', marginBottom: 8 },
  sortButton: { paddingVertical: 8, paddingHorizontal: 12, marginRight: 8 },
  listContent: { padding: 16 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 30,
    backgroundColor: '#2f6fed',
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    elevation: 6,
  },
  fabText: { color: '#fff', fontSize: 28 },
});
