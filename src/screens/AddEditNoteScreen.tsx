import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Picker } from '@react-native-picker/picker';
import { useNotes } from '../context/NotesContext';
import CustomButton from '../components/CustomButton';
import type { Note, NoteCategory, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'AddEditNote'>;

export default function AddEditNoteScreen({ navigation, route }: Props): JSX.Element {
  const { addNote, updateNote } = useNotes();
  const editing = route.params?.note;

  const [title, setTitle] = useState(editing?.title ?? '');
  const [text, setText] = useState(editing?.text ?? '');
  const [category, setCategory] = useState<NoteCategory>(editing?.category ?? 'Work');

  useEffect(() => {
    if (editing) {
      navigation.setOptions({ title: 'Edit Note' });
    }
  }, [editing, navigation]);

  const onSave = async (): Promise<void> => {
    if (editing) {
      const updated: Note = { ...editing, title, text, category };
      await updateNote(updated);
    } else {
      await addNote({ title, text, category });
    }

    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{editing ? 'Edit Note' : 'Add Note'}</Text>
      <View style={styles.form}>
        <TextInput placeholder="Title (optional)" value={title} onChangeText={setTitle} style={styles.input} />

        <TextInput
          placeholder="Write your note..."
          value={text}
          onChangeText={setText}
          style={[styles.input, styles.textArea]}
          multiline
        />

        <View style={styles.categoryWrap}>
          <Text style={styles.categoryLabel}>Category</Text>
          <Picker selectedValue={category} onValueChange={(itemValue) => setCategory(itemValue as NoteCategory)}>
            <Picker.Item label="Work" value="Work" />
            <Picker.Item label="Study" value="Study" />
            <Picker.Item label="Personal" value="Personal" />
          </Picker>
        </View>

        <CustomButton title="Save" onPress={onSave} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb', padding: 16 },
  header: { fontSize: 22, fontWeight: '800', marginVertical: 8 },
  form: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  input: { borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 12, marginBottom: 12 },
  textArea: { height: 120 },
  categoryWrap: { marginBottom: 12 },
  categoryLabel: { marginBottom: 6 },
});
