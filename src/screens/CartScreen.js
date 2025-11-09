import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const CartItem = ({ name, quantity, price }) => (
  <View style={styles.itemContainer}>
    <View>
      <Text style={styles.itemName}>{name}</Text>
      <Text style={styles.itemQuantity}>Quantity: {quantity}</Text>
    </View>
    <Text style={styles.itemPrice}>${price.toFixed(2)}</Text>
  </View>
);

const CartScreen = () => {
  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Your Sofreh Basket 🧺</Text>
        </View>

        <View style={styles.recipeSource}>
          <Text style={styles.recipeSourceText}>From: Ghormeh Sabzi</Text>
        </View>

        <View style={styles.section}>
          <CartItem name="Lamb" quantity="1kg" price={15.00} />
          <CartItem name="Parsley" quantity="2 bunches" price={3.00} />
          <CartItem name="Dried Limes" quantity="1 pack" price={4.50} />
        </View>

        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Subtotal</Text>
            <Text style={styles.summaryText}>$22.50</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>Delivery Fee</Text>
            <Text style={styles.summaryText}>$5.00</Text>
          </View>
          <View style={styles.summaryRowTotal}>
            <Text style={styles.summaryTotalText}>Total</Text>
            <Text style={styles.summaryTotalText}>$27.50</Text>
          </View>
        </View>

        <View style={styles.xpReward}>
          <Text style={styles.xpRewardText}>Earn +20 XP for completing your sofreh! 🏆</Text>
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.checkoutButton}>
        <Text style={styles.checkoutButtonText}>Checkout</Text>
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
    padding: 20,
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
  recipeSource: {
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  recipeSourceText: {
    fontStyle: 'italic',
    color: '#8C3A2B',
  },
  section: {
    padding: 20,
  },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8C3A2B',
  },
  itemQuantity: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 5,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#8C3A2B',
  },
  summaryContainer: {
    padding: 20,
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 10,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8C3A2B',
    marginBottom: 15,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 16,
    color: '#8C3A2B',
  },
  summaryRowTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  summaryTotalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8C3A2B',
  },
  xpReward: {
    alignItems: 'center',
    padding: 15,
  },
  xpRewardText: {
    color: '#F79444',
    fontWeight: 'bold',
  },
  checkoutButton: {
    backgroundColor: '#E85C3A',
    padding: 20,
    margin: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CartScreen;
