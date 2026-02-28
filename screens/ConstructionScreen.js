import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, ScrollView, Linking } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

const ConstructionScreen = ({ navigation }) => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      if (!db) {
        setProjects([]);
        return;
      }
      const querySnapshot = await getDocs(collection(db, 'construction'));
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProjects(data);
    };
    fetchProjects();
  }, []);

  const contactEngineer = (phone) => {
    Linking.openURL(`whatsapp://send?phone=${phone}`);
  };

  const renderProject = ({ item }) => (
    <View style={styles.project}>
      <Text style={styles.projectTitle}>{item.name}</Text>
      <Text style={styles.price}>Price: ZMW {item.price}</Text>
      <ScrollView horizontal style={styles.imageScroll}>
        {(Array.isArray(item.images) ? item.images : []).map((image, index) => (
          <Image key={index} source={{ uri: image }} style={styles.image} />
        ))}
      </ScrollView>
      <TouchableOpacity style={styles.contactButton} onPress={() => contactEngineer(item.engineerPhone)}>
        <Text style={styles.contactText}>Contact the Engineer</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={projects}
      renderItem={renderProject}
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
  project: {
    marginBottom: 20,
  },
  projectTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 16,
    marginBottom: 10,
  },
  imageScroll: {
    marginBottom: 10,
  },
  image: {
    width: 200,
    height: 150,
    marginRight: 10,
  },
  contactButton: {
    backgroundColor: '#25D366',
    padding: 10,
    borderRadius: 5,
  },
  contactText: {
    color: 'white',
    textAlign: 'center',
  },
});

export default ConstructionScreen;