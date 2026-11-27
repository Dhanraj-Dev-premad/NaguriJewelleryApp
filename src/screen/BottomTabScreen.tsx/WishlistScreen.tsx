
import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

const WishlistScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About</Text>
    </View>
  );
};

export default WishlistScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0D214B',
  },

});
