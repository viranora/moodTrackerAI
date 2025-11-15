import React from 'react';
import { View, FlatList, StyleSheet, ListRenderItem } from 'react-native';
import { Text, Appbar, Avatar, useTheme } from 'react-native-paper'; // Eklemeler
import { useEntries } from '../context/EntriesContext';
import EntryCard from '../components/EntryCard';
import { Entry } from '../types';

const HistoryScreen = () => {
  const { entries } = useEntries();
  const theme = useTheme();

  const renderEntry: ListRenderItem<Entry> = ({ item }) => (
    <EntryCard entry={item} />
  );

  return (
    <View style={styles.flex}>
      <Appbar.Header style={{ backgroundColor: theme.colors.elevation.level2 }}>
        <Appbar.Content title="AI Günlük Asistanım" subtitle="Geçmiş" />
      </Appbar.Header>
      
      <View style={styles.container}>
        {entries.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Avatar.Icon icon="history" size={80} style={{backgroundColor: theme.colors.surfaceDisabled}} />
            <Text variant="titleMedium" style={styles.emptyText}>Henüz bir analiz yok.</Text>
            <Text variant="bodySmall" style={styles.emptyText}>"Ana Sayfa" sekmesinden yeni bir analiz ekleyebilirsiniz.</Text>
          </View>
        ) : (
          <FlatList
            data={entries}
            keyExtractor={(item) => item.id}
            renderItem={renderEntry}
            contentContainerStyle={styles.list}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    marginTop: 16,
    textAlign: 'center',
  },
  list: {
    padding: 16,
  }
});

export default HistoryScreen;