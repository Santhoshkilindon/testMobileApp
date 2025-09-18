import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

function CalculatorScreen() {
  const [result, setResult] = useState('');
  const [current, setCurrent] = useState('');

  const handlePress = (value: string) => {
    if (value === '=') {
      try {
        setResult(eval(current).toString());
      } catch {
        setResult('Error');
      }
    } else if (value === 'C') {
      setResult('');
      setCurrent('');
    } else {
      setCurrent(current + value);
    }
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
    ['C'],
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Calculator</Text>
      </View>

      <View style={styles.display}>
        <Text style={styles.displayText}>{current || '0'}</Text>
        <Text style={styles.resultText}>{result}</Text>
      </View>

      <View style={styles.buttons}>
        {buttons.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((btn) => (
              <TouchableOpacity
                key={btn}
                style={styles.button}
                onPress={() => handlePress(btn)}
              >
                <Text style={styles.buttonText}>{btn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222',
    padding: 16,
  },
  header: {
    paddingVertical: 15,
    marginTop: 20,
    alignItems: 'center',
    backgroundColor: '#333',
    borderRadius: 8,
  },
  headerText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  display: {
    flex: 2,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingBottom: 20,
  },
  displayText: {
    fontSize: 40,
    color: '#fff',
  },
  resultText: {
    fontSize: 24,
    color: '#aaa',
  },
  buttons: {
    flex: 3,
    justifyContent: 'space-around',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  button: {
    backgroundColor: '#333',
    padding: 20,
    margin: 5,
    borderRadius: 10,
    minWidth: 70,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 24,
    color: '#fff',
  },
});

export default CalculatorScreen;
