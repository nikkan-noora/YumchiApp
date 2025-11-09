import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const CookModeScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBar} />
      </View>

      <View style={styles.stepCard}>
        <Text style={styles.stepNumber}>Step 1</Text>
        <Text style={styles.stepInstruction}>
          Chop the onions and sauté them in a large pot with oil until golden brown.
        </Text>
      </View>

      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>10:00</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton}>
          <Text style={styles.controlButtonText}>Repeat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.controlButton, styles.nextButton]}>
          <Text style={styles.nextButtonText}>Next Step</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton}>
          <Text style={styles.controlButtonText}>Voice</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.exitButton}>
        <Text style={styles.exitButtonText}>Exit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E8D3',
    padding: 20,
    justifyContent: 'space-between',
  },
  progressBarContainer: {
    height: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 5,
  },
  progressBar: {
    height: '100%',
    width: '25%', // Example progress
    backgroundColor: '#F9C440',
    borderRadius: 5,
  },
  stepCard: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  stepNumber: {
    fontSize: 18,
    color: '#59C3A4',
    fontWeight: 'bold',
  },
  stepInstruction: {
    fontSize: 22,
    textAlign: 'center',
    marginTop: 15,
    color: '#8C3A2B',
    lineHeight: 30,
  },
  timerContainer: {
    alignItems: 'center',
  },
  timerText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#E85C3A',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  controlButton: {
    padding: 15,
  },
  controlButtonText: {
    fontSize: 16,
    color: '#8C3A2B',
  },
  nextButton: {
    backgroundColor: '#E85C3A',
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  exitButton: {
    alignSelf: 'center',
  },
  exitButtonText: {
    color: '#aaa',
  },
});

export default CookModeScreen;
