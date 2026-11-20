
import React, {useState} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';

import MaterialIcons from '@react-native-vector-icons/material-icons';

const HomeScreen = () => {
  const [search, setSearch] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#0D214B"
        barStyle="light-content"
      />

      
      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          Search Medication
        </Text>

       
        <View style={styles.searchContainer}>

          <TextInput
            style={styles.searchInput}
            placeholder="Type Medication Name To Search"
            placeholderTextColor="#777777"
            value={search}
            onChangeText={setSearch}
          />

          <TouchableOpacity
            style={styles.searchButton}
            activeOpacity={0.8}
            onPress={() => console.log('Search:', search)}>

            <MaterialIcons
              name="search"
              size={24}
              color="#FFFFFF"
            />

          </TouchableOpacity>

        </View>
      </View>

     
      <View style={styles.content} />

    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // HEADER
  header: {
    height: 120,
    backgroundColor: '#0D214B',
    paddingHorizontal: 15,
    paddingTop: 10,
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
  },

  // SEARCH BAR
  searchContainer: {
    width: '100%',
    height: 36,
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 4,
  },

  searchInput: {
    flex: 1,
    height: '100%',
    fontSize: 9,
    color: '#222222',
    paddingVertical: 0,
  },

  searchButton: {
    width: 29,
    height: 29,
    backgroundColor: '#102B63',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // EMPTY CONTENT
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

});
