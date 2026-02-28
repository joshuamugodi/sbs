import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

const AccommodationScreen = () => {
  const [accommodations, setAccommodations] = useState([]);

  useEffect(() => {
    const fetchAccommodations = async () => {
      if (!db) {
        setAccommodations([]);
        return;
      }
      const querySnapshot = await getDocs(collection(db, 'accommodation'));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAccommodations(data);
    };
    fetchAccommodations();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.name}</Text>
      <Text>Price: ZMW {item.price}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Accommodation</Text>
      {accommodations.length === 0 ? (
        <Text style={styles.empty}>No accommodations available</Text>
      ) : (
        <FlatList
          data={accommodations}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    marginBottom: 20,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  title: {
    fontSize: 18,
  },
  empty: {
    textAlign: 'center',
    fontSize: 16,
    marginTop: 20,
  },
});

export default AccommodationScreen;