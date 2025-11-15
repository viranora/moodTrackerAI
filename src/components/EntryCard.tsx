import React from 'react';
import { Card, Text, Avatar } from 'react-native-paper';
import { StyleSheet } from 'react-native';
import { Entry } from '../types';

const getSentimentStyle = (sentiment: Entry['sentiment']) => {
  switch (sentiment) {
    case 'pozitif':
      return { icon: 'emoticon-happy-outline', color: '#4CAF50' };  
    case 'negatif':
      return { icon: 'emoticon-sad-outline', color: '#F44336' };  
    case 'nötr':
    default:
      return { icon: 'emoticon-neutral-outline', color: '#607D8B' }; 
  }
};

interface EntryCardProps {
  entry: Entry;
}

const EntryCard: React.FC<EntryCardProps> = ({ entry }) => {
  
  const formattedDate = new Date(entry.date).toLocaleString('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const { icon, color } = getSentimentStyle(entry.sentiment);

  return (
    <Card style={styles.card}>
      <Card.Title
        title={entry.text}
        subtitle={formattedDate}
        titleNumberOfLines={2}
        
        left={(props) => 
          <Avatar.Icon 
            {...props} 
            icon={icon} 
            color={color}  
            style={{backgroundColor: `${color}20`}}  
          />
        }
      />
      <Card.Content>
        <Text style={styles.text}>
          <Text style={{fontWeight: 'bold'}}>Özet: </Text> {entry.summary}
        </Text>
        <Text style={styles.text}>
          <Text style={{fontWeight: 'bold'}}>Öneri: </Text> {entry.suggestion}
        </Text>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  text: {
    fontSize: 14,
    marginTop: 4,
  }
});

export default EntryCard;