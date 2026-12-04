import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const Avatar = () => {
  return (
    <View style={styles.circle}>
      <Text style={styles.text}>PC</Text>
    </View>
  )
}

const styles=StyleSheet.create({
    circle:{
        flex:1,
        justifyContent:"center",
        alignItems:'center',
        height:50,
        width: 50,
        borderRadius:"100%",
        backgroundColor:"#00ffff",
    },
    text:{
        color:"#0000ff",
        fontWeight:"bold",
    }
})

export default Avatar