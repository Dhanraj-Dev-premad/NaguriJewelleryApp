import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {


  return (
    <View style={styles.mainContainer}>
      <Image
        source={require('../assets/image/SplashImages/Element.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create(
    {
        mainContainer:{
            flex:1,
            backgroundColor:'black'

        },
        logoImage:{

        }
    })