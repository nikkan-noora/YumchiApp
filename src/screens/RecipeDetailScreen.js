import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';

const RecipeDetailScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: 'https://via.placeholder.com/400x200' }} // Placeholder
        style={styles.heroImage}
      />

      <View style={styles.header}>
        <Text style={styles.title}>Ghormeh Sabzi</Text>
        <Text style={styles.tag}>Persian | Hard | +50 XP</Text>
        <Text style={styles.culturalTagline}>"A modern Ghormeh Sabzi hack."</Text>
      </View>

      <TouchableOpacity style={styles.cookNowButton}>
        <Text style={styles.buttonText}>Cook Now</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.addToCartButton}>
        <Text style={styles.buttonTextSecondary}>Add All to Cart</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Ingredients</Text>
        {/* Placeholder for ingredients list */}
        <Text style={styles.bodyText}>- 1kg Lamb</Text>
        <Text style={styles.bodyText}>- 2 bunches Parsley</Text>
        <Text style={styles.bodyText}>- 1 bunch Cilantro</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Steps Preview</Text>
        {/* Placeholder for steps */}
        <Text style={styles.bodyText}>1. Chop herbs.</Text>
        <Text style={styles.bodyText}>2. Sauté meat.</Text>
        <Text style={styles.bodyText}>3. Simmer for 2 hours.</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cultural Bite</Text>
        <Text style={styles.bodyText}>This dish is a cornerstone of Persian cuisine...</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Community Highlights</Text>
        {/* Placeholder for community creations */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E8D3',
  },
  heroImage: {
    width: '100%',
    height: 200,
  },
  header: {
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8C3A2B',
  },
  tag: {
    color: '#59C3A4',
    marginTop: 5,
  },
  culturalTagline: {
    fontStyle: 'italic',
    marginTop: 5,
    color: '#8C3A2B',
  },
  cookNowButton: {
    backgroundColor: '#E85C3A',
    padding: 15,
    margin: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addToCartButton: {
    backgroundColor: '#fff',
    padding: 15,
    marginHorizontal: 15,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E85C3A',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  buttonTextSecondary: {
    color: '#E85C3A',
    fontWeight: 'bold',
    fontSize: 16,
  },
  section: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#8C3A2B',
  },
  bodyText: {
    fontSize: 16,
    color: '#8C3A2B',
    lineHeight: 24,
  }
});

export default RecipeDetailScreen;
