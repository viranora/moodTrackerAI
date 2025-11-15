import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { TextInput, Button, Card, Text, ActivityIndicator, useTheme, Appbar } from 'react-native-paper'; // Appbar eklendi
import { useEntries } from '../context/EntriesContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Entry } from '../types';

const getBackgroundColor = (sentiment?: Entry['sentiment']) => {
  switch (sentiment) {
    case 'pozitif':
      return '#FFF9C4';  
    case 'negatif':
      return '#E0E0E0'; 
    case 'nötr':
    default:
      return '#FFFFFF';
  }
};

const HomeScreen = () => {
  const [text, setText] = useState('');
  const { addEntry, loading, error, entries } = useEntries();
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  
  const handleAnalyze = () => {
    if (text.trim().length > 0) {
      addEntry(text);
      setText('');
    }
  };
  
  const latestEntry: Entry | undefined = entries[0];
  const backgroundColor = getBackgroundColor(latestEntry?.sentiment);

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
    >
      {/* YENİ: Profesyonel başlık */}
      <Appbar.Header style={{ backgroundColor: theme.colors.elevation.level2 }}>
        <Appbar.Content title="AI Günlük Asistanım" subtitle="Ana Sayfa" />
      </Appbar.Header>

      <ScrollView 
        style={[styles.container, { backgroundColor }]}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Card style={styles.inputCard}>
          <Card.Content>
            <TextInput
              label="Bugün nasıl hissediyorsun?"
              value={text}
              onChangeText={setText}
              multiline
              numberOfLines={4}
              mode="outlined"
              style={styles.textInput}
              disabled={loading}
            />
            <Button
              mode="contained"
              onPress={handleAnalyze}
              loading={loading}
              disabled={loading || text.trim().length === 0}
              style={styles.button}
              icon="robot"
            >
              {loading ? 'Analiz Ediliyor...' : 'Analiz Et'}
            </Button>
          </Card.Content>
        </Card>

        {error && <Text style={styles.errorText}>{error}</Text>}
        
        {loading && !latestEntry && <ActivityIndicator animating={true} size="large" style={{marginTop: 20}} />}

        {latestEntry && (
          <Card style={styles.resultCard}>
            <Card.Title title="Son Analiz" />
            <Card.Content>
              <Text style={styles.resultText}>
                <Text style={{fontWeight: 'bold'}}>Duygu: </Text> {latestEntry.sentiment}
              </Text>
              <Text style={styles.resultText}>
                <Text style={{fontWeight: 'bold'}}>Özet: </Text> {latestEntry.summary}
              </Text>
              <Text style={styles.resultText}>
                <Text style={{fontWeight: 'bold'}}>Öneri: </Text> {latestEntry.suggestion}
              </Text>
            </Card.Content>
          </Card>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  inputCard: {
    marginBottom: 16,
  },
  textInput: {
    marginBottom: 16,
  },
  button: {
    paddingVertical: 8,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginTop: 10,
  },
  resultCard: {
    marginTop: 16,
  },
  resultText: {
    fontSize: 16,
    marginBottom: 8,
  }
});

export default HomeScreen;