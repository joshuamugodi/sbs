import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { db } from '../firebaseConfig';
import { collection, getDocs, query, where } from 'firebase/firestore';

const MarketplaceScreen = () => {
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState('food');

  const categories = ['food', 'transport', 'accommodation', 'mobile money services', 'clothes', 'shoes', 'printing', 'bags', 'cosmetics'];

  useEffect(() => {
    const fetchProducts = async () => {
      if (!db) {
        setProducts([]);
        setFilteredProducts([]);
        return;
      }
      const q = query(collection(db, 'marketplace'), where('category', '==', category));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProducts(data);
      setFilteredProducts(data);
    };
    fetchProducts();
  }, [category]);

  const handleSearch = (text) => {
    setSearch(text);
    const filtered = products.filter(product => product.name.toLowerCase().includes(text.toLowerCase()));
    setFilteredProducts(filtered);
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.title}>{item.name}</Text>
      <Text>Price: ZMW {item.price}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search products..."
        value={search}
        onChangeText={handleSearch}
      />
      <View style={styles.categoryContainer}>
        {categories.map(cat => (
          <TouchableOpacity key={cat} onPress={() => setCategory(cat)} style={styles.categoryButton}>
            <Text style={category === cat ? styles.activeCategory : styles.categoryText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {filteredProducts.length === 0 ? (
        <Text style={styles.empty}>Namu ize bakamba, we are yet to provide services under this category</Text>
      ) : (
        <FlatList
          data={filteredProducts}
          renderItem={renderItem}
          keyExtractor={item => item.id}
        />
      )}
      <TouchableOpacity style={styles.suggestionButton}>
        <Text style={styles.suggestionText}>Suggest a product</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  search: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  categoryButton: {
    padding: 5,
    margin: 2,
  },
  categoryText: {
    fontSize: 14,
  },
  activeCategory: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'blue',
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
  suggestionButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    marginTop: 20,
    borderRadius: 5,
  },
  suggestionText: {
    color: 'white',
    textAlign: 'center',
  },
});

export default MarketplaceScreen;