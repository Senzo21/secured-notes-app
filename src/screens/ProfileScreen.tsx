import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';

export default function ProfileScreen(): JSX.Element {
  const { user, logout, updateProfile } = useAuth();

  const [email, setEmail] = useState(user?.email ?? '');
  const [username, setUsername] = useState(user?.username ?? '');
  const [password, setPassword] = useState(user?.password ?? '');

  const onUpdate = async (): Promise<void> => {
    const result = await updateProfile({ email, username, password });
    if (!result.ok) {
      Alert.alert('Error', result.error ?? 'Failed to update profile');
      return;
    }

    Alert.alert('Success', 'Updated');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{username?.[0] ?? 'U'}</Text>
        </View>
        <Text style={styles.userName}>{username}</Text>
      </View>

      <View style={styles.form}>
        <TextInput value={username} onChangeText={setUsername} style={styles.input} />
        <TextInput value={email} onChangeText={setEmail} style={styles.input} />
        <TextInput value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />

        <CustomButton title="Update" onPress={onUpdate} />
        <TouchableOpacity onPress={logout} style={styles.logoutWrap}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb', padding: 16 },
  header: { alignItems: 'center', marginVertical: 12 },
  avatar: {
    backgroundColor: '#2f6fed',
    width: 84,
    height: 84,
    borderRadius: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700' },
  userName: { fontSize: 18, fontWeight: '700', marginTop: 8 },
  form: { marginTop: 12, backgroundColor: '#fff', padding: 16, borderRadius: 16 },
  input: { borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 12, marginBottom: 12 },
  logoutWrap: { marginTop: 12 },
  logoutText: { textAlign: 'center', color: '#ff5c5c' },
});
