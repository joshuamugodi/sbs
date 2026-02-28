import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { db, storage } from '../firebaseConfig';
import { collection, addDoc, updateDoc, doc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const AdminPanel = () => {
  const [category, setCategory] = useState('education');
  const [data, setData] = useState({});

  const handleUpload = async () => {
    if (category === 'education') {
      await addDoc(collection(db, 'education'), data);
    } else if (category === 'construction') {
      // Handle image upload
      const imageRef = ref(storage, `construction/${data.name}`);
      // Assume data.image is a file, upload
      // For simplicity, assume URL
      await addDoc(collection(db, 'construction'), data);
    }
    // Add for other categories
    alert('Uploaded successfully');
  };

  const handlePriceUpdate = async () => {
    // Update prices in Firestore
    const priceDoc = doc(db, 'prices', 'solutions');
    await updateDoc(priceDoc, { amount: data.price });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Admin Panel</Text>
      <TextInput
        style={styles.input}
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
      />
      <TextInput
        style={styles.input}
        placeholder="Data (JSON)"
        value={JSON.stringify(data)}
        onChangeText={(text) => setData(JSON.parse(text))}
        multiline
      />
      <Button title="Upload Content" onPress={handleUpload} />
      <TextInput
        style={styles.input}
        placeholder="New Price"
        onChangeText={(text) => setData({ ...data, price: text })}
      />
      <Button title="Update Price" onPress={handlePriceUpdate} />
    </ScrollView>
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
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
  },
});

export default AdminPanel;