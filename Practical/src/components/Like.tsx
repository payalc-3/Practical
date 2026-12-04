import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { Ionicons } from '@react-native-vector-icons/ionicons';
const Like = () => {
  return (
    <View style={styles.container}>
      <Ionicons name="heart-outline" size={20} style={styles.heart} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#dcdcdc',
    height: 30,
    width: 30,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heart: {
    alignSelf: 'center',
  },
});

export default Like;
