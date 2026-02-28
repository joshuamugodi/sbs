import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const HomeScreen = ({ navigation }) => {
  const categories = [
    'Education',
    'Construction',
    'Marketplace',
    'News',
    'Bible Prophecy',
    'Accommodation',
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Welcome to SBS</Text>
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          style={styles.categoryButton}
          onPress={() => navigation.navigate(category.replace(' ', ''))}
        >
          <Text style={styles.categoryText}>{category}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        style={styles.adminButton}
        onPress={() => navigation.navigate('Admin')}
      >
        <Text style={styles.adminText}>Admin Panel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 20,
  },
  categoryButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    marginBottom: 10,
    borderRadius: 5,
  },
  categoryText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
  },
  adminButton: {
    backgroundColor: '#FF0000',
    padding: 15,
    marginTop: 20,
    borderRadius: 5,
  },
  adminText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
  },
});

export default HomeScreen;