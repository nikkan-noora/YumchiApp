import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';

const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://via.placeholder.com/100' }}
          style={styles.avatar}
        />
        <Text style={styles.userName}>JulesCooks</Text>
        <Text style={styles.userLevel}>Level 5: Global Sofreh Explorer</Text>
        <View style={styles.xpBarContainer}>
          <View style={styles.xpBar} />
        </View>
        <Text style={styles.xpText}>550 / 1000 XP</Text>
      </View>

      <View style={styles.streakContainer}>
        <Text style={styles.streakNumber}>🔥 7-Day Streak!</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Badges</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.badge}><Text>🍲</Text></View>
          <View style={styles.badge}><Text>🇯🇵</Text></View>
          <View style={styles.badge}><Text>🔥</Text></View>
          <View style={styles.badge}><Text>🌿</Text></View>
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <Text style={styles.activityItem}>- Cooked Ghormeh Sabzi (+50 XP)</Text>
        <Text style={styles.activityItem}>- Shared a post (+10 XP)</Text>
        <Text style={styles.activityItem}>- Liked a post (+2 XP)</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Saved Recipes</Text>
        {/* Placeholder for saved recipes */}
      </View>

      <TouchableOpacity style={styles.settingsButton}>
        <Text style={styles.settingsText}>Settings</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E8D3',
  },
  header: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10,
    color: '#8C3A2B',
  },
  userLevel: {
    fontSize: 16,
    color: '#59C3A4',
    marginTop: 5,
  },
  xpBarContainer: {
    height: 15,
    width: '80%',
    backgroundColor: '#e0e0e0',
    borderRadius: 10,
    marginTop: 15,
  },
  xpBar: {
    height: '100%',
    width: '55%',
    backgroundColor: '#F79444',
    borderRadius: 10,
  },
  xpText: {
    marginTop: 5,
    color: '#8C3A2B',
  },
  streakContainer: {
    backgroundColor: '#E85C3A',
    padding: 15,
    alignItems: 'center',
  },
  streakNumber: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },
  section: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#8C3A2B',
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#F9C440',
  },
  activityItem: {
    fontSize: 16,
    color: '#8C3A2B',
    marginBottom: 5,
  },
  settingsButton: {
    margin: 20,
    padding: 15,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  settingsText: {
    color: '#8C3A2B',
    fontWeight: 'bold',
  }
});

export default ProfileScreen;
