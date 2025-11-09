import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.navBar}>
        <Text style={styles.navTitle}>Yumchi</Text>
        <View style={styles.navIcons}>
          <Text>Search</Text>
          <Text>Profile</Text>
        </View>
      </View>

      <View style={styles.dailyQuestBanner}>
        <Text style={styles.bannerText}>Today’s Quest – Cook Japan Night 🇯🇵🍱</Text>
      </View>

      <View style={styles.carouselContainer}>
        <Text style={styles.sectionTitle}>Personalized Recipes</Text>
        {/* Placeholder for carousel */}
      </View>

      <View style={styles.categoryTabs}>
        <Text style={styles.tab}>Quick</Text>
        <Text style={styles.tab}>Traditional</Text>
        <Text style={styles.tab}>Global</Text>
        <Text style={styles.tab}>Vegan</Text>
      </View>

      <View style={styles.featuredSofreh}>
        <Text style={styles.sectionTitle}>This Week on the Sofreh</Text>
        {/* Placeholder for featured content */}
      </View>

      <View style={styles.globalExplorer}>
        <Text style={styles.sectionTitle}>Global Explorer</Text>
        {/* Placeholder for global content */}
      </View>

      <View style={styles.communityHighlights}>
        <Text style={styles.sectionTitle}>Community Highlights</Text>
        {/* Placeholder for community content */}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E8D3',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#F5E8D3',
  },
  navTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E85C3A',
  },
  navIcons: {
    flexDirection: 'row',
  },
  dailyQuestBanner: {
    backgroundColor: '#F9C440',
    padding: 20,
    margin: 15,
    borderRadius: 10,
  },
  bannerText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  carouselContainer: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#8C3A2B',
  },
  categoryTabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
  },
  tab: {
    padding: 10,
    backgroundColor: '#59C3A4',
    color: '#fff',
    borderRadius: 20,
  },
  featuredSofreh: {
    padding: 15,
  },
  globalExplorer: {
    padding: 15,
  },
  communityHighlights: {
    padding: 15,
  },
});

export default HomeScreen;
