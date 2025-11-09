import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';

const PostCard = ({ userName, userAvatar, postImage, caption }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <Image source={{ uri: userAvatar }} style={styles.avatar} />
      <Text style={styles.userName}>{userName}</Text>
    </View>
    <Image source={{ uri: postImage }} style={styles.postImage} />
    <View style={styles.cardFooter}>
      <Text style={styles.caption}>{caption}</Text>
      <View style={styles.actions}>
        <TouchableOpacity>
          <Text style={styles.actionText}>❤️ Like</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.actionText}>💬 Comment</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={styles.actionText}>🔄 Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  </View>
);

const CommunityFeedScreen = () => {
  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Flex Your Sofreh 🍲</Text>
        </View>

        <View style={styles.challengeBanner}>
          <Text style={styles.challengeText}>Join the #SofrehChallenge!</Text>
        </View>

        <PostCard
          userName="JulesCooks"
          userAvatar="https://via.placeholder.com/40"
          postImage="https://via.placeholder.com/400x300"
          caption="My first attempt at Tahdig! Crispy and delicious. 🔥"
        />
        <PostCard
          userName="FoodieFarah"
          userAvatar="https://via.placeholder.com/40"
          postImage="https://via.placeholder.com/400x300"
          caption="This Ghormeh Sabzi recipe is a game-changer. Thanks Yumchi!"
        />
      </ScrollView>
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E8D3',
  },
  header: {
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#8C3A2B',
  },
  challengeBanner: {
    backgroundColor: '#F9C440',
    padding: 15,
    margin: 15,
    borderRadius: 10,
  },
  challengeText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    margin: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  userName: {
    fontWeight: 'bold',
    color: '#8C3A2B',
  },
  postImage: {
    width: '100%',
    height: 300,
  },
  cardFooter: {
    padding: 15,
  },
  caption: {
    color: '#8C3A2B',
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  actionText: {
    color: '#59C3A4',
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    bottom: 25,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#59C3A4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },
  fabText: {
    fontSize: 30,
    color: 'white',
  },
});

export default CommunityFeedScreen;
