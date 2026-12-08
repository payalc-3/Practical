import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

type Props={
  initials:string,
  size?:number,
}
const Avatar = ({initials,size=64}:Props) => {
  return (
    <View style={[styles.circle,{width:size,height:size,borderRadius:size/2}]}>
      <Text style={[styles.text,{fontSize:size*0.34}]}>{initials.toUpperCase()}</Text>
    </View>
  )
}

const styles=StyleSheet.create({
    circle:{
        justifyContent:"center",
        alignItems:'center',
        backgroundColor:"#e3e6fb",
    },
    text:{
        color:"#2f3bd6",
        fontWeight:"700",
    }
})

export default Avatar