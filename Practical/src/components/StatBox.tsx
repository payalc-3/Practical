import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

type Props={
    value:string | number,
    label:string
}
const StatBox = ({value,label}:Props) => {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  )
}

const styles=StyleSheet.create({
    statBox:{
        flex:1,
        borderWidth:1,
        borderColor:"#e8e8ee",
        borderRadius:12,
        paddingVertical:12,
        alignItems:"center",
        justifyContent:"center",
    },
    statValue:{
        fontSize:18,
        fontWeight:"700",
        color:"#111"
    },
    statLabel:{
        fontSize:11,
        color:"#888",
        marginTop:2,
    }
})

export default StatBox