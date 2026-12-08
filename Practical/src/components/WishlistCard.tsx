import { View, Text, StyleSheet, Image, TouchableOpacity, TouchableHighlight } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useDispatch } from 'react-redux'
import { AppDispatch } from '../store/store'
import {  addToCart } from '../store/CartSlice'
import { removeFromWishlist, wishlist } from '../store/WishlistSlice'

type Prop={
    data:wishlist
}

const WishlistCard = ({data}:Prop) => {
    const dispatch=useDispatch<AppDispatch>();
  return (
    <View style={styles.card}>
        <View style={styles.imageBox}>
            <Image source={{uri:data.thumbnail}} style={styles.image} />
        </View>

        <View style={styles.body}>
            <View style={styles.topRow}>
                <Text style={styles.title} numberOfLines={2}>{data.title}</Text>
                <TouchableOpacity onPress={()=>dispatch(removeFromWishlist(data))} hitSlop={10}>
                    <Ionicons name="heart" size={16} color="red" />
                </TouchableOpacity>
            </View>
            <View style={styles.bottomRow}>
                <Text style={styles.each}>${data.price.toFixed(2)}</Text>
                <Ionicons name="star" color="#daa520"/>
                <Text style={styles.rating}>{data.rating}</Text>
            </View>
            <TouchableHighlight 
            onPress={()=>dispatch(addToCart(data))} 
            style={styles.cartBtn}
            underlayColor="#eef0fb"
            >
                <Text style={styles.addText}>Add to Cart</Text>
            </TouchableHighlight>
        </View>
    </View>
  )
}

const styles=StyleSheet.create({
    card:{
        flexDirection:"row",
        marginHorizontal:16,
        marginVertical:6,
        padding:12,
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#e8e8ee',
        borderRadius: 14,
    },
    imageBox:{
        width:64,
        height:64,
        borderRadius:10,
        backgroundColor:"#eef0fb",
        justifyContent:"center",
        alignItems:"center",
        marginRight:12,
    },
    image:{
        width:52,
        height:52,
        resizeMode:"contain",
    },
    body:{
        flex:1,
    },
    topRow:{
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"flex-start",
    },
    title:{
        flex:1,
        fontWeight:"700",
        fontSize:14,
        color:"#111",
        marginRight:8
    },
    each:{
        fontWeight:"600",
        fontSize:15,
        color:"#111",
        marginRight:5,
    },
    bottomRow:{
        flexDirection:"row",
        // justifyContent:"space-between",
        alignItems:"center",
        marginTop:8,
    },
    rating:{
        fontSize:12,
        color:"#666",
        marginLeft: 3,
    },
    cartBtn:{
        marginTop:10,
        height:36,
        borderWidth:1.5,
        borderColor:"#2f3bd6",
        borderRadius:10,
        backgroundColor:"#fff",
        justifyContent:"center",
        alignItems:"center",
    },
    addText:{
        color:"#2f3bd6",
        fontWeight:"600",
        fontSize:14,
    }
})

export default WishlistCard