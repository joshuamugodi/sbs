import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';

const NewsScreen = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      if (!db) {
        setNews([]);
        return;
      }
      const q = query(collection(db, 'news'), orderBy('timestamp', 'desc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNews(data);
    };
    fetchNews();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.content}>{item.content}</Text>
      {item.media && <Text>Media: {item.media}</Text>}
      <Text style={styles.reactions}>Reactions: {item.reactions || 0}</Text>
    </View>
  );

  return (
    <FlatList
      data={news}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      style={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  content: {
    fontSize: 16,
  },
  reactions: {
    fontSize: 12,
    color: '#666',
  },
});

export default NewsScreen;