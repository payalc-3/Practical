import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import Avatar from '../components/Avatar'

const ProfileScreen = () => {
  return (
    <View style={styles.screen}>
        <Text style={styles.heading}>Profile</Text>
        <View style={styles.container}>
            <Avatar />
            <Text style={styles.name}>Payal Chandak</Text>
            <Text style={styles.email}>@payal</Text>
        </View>
    </View>
  )
}

const styles=StyleSheet.create({
    screen:{
        flex:1,
        backgroundColor:'#fff',
    },
    heading:{
        fontSize:20,
        fontWeight:"bold",
    },
    container:{
        margin:10,
        backgroundColor:"#dcdcdc",
        justifyContent:"center",
        alignItems:"center",
        height:150,
        width:400,
        borderRadius:20,
        padding:10,
    },
    name:{
        color:"black",
        fontWeight:"bold",
        fontSize:20,
    },
    email:{
        color:"#808080",
        fontSize:10,
    }
})

export default ProfileScreen