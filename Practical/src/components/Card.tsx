import { View, Text, StyleSheet, Image, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import { products } from '../store/ProductSlice'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { addToCart } from '../store/CartSlice'

type Prop={
    data:products
}

const Card = ({data}:Prop) => {
  const dispatch=useDispatch<AppDispatch>();
//   const {cart}=useSelector((state:RootState)=>{state.cart})
  return (
    <View style={styles.container}>
        <Image source={{uri:data.thumbnail}} style={styles.image} />
      <Text style={styles.title}>{data.title}</Text>
      <Text style={styles.category}>{data?.category}</Text>
      <View style={styles.add}>
        <View>
            <Text style={styles.price}>${data.price}</Text>
            <View style={styles.rating}>
                <Ionicons name="star" color="#daa520" />
                <Text style={{fontSize:10}}>{data.rating}</Text>
             </View>
        </View>
        <TouchableOpacity style={styles.circle} onPress={()=>{dispatch(addToCart(data))}}>
            <Ionicons name="add" color="white" size={25} />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles=StyleSheet.create({
    container:{
        // width: '48%',
        // padding:"10",
        // margin:10,
        // backgroundColor: '#fff',
        // borderWidth: 1,
        // borderColor: '#e8e8ee',
        // borderRadius: 14,
        // overflow: 'hidden',
    },
    image:{
        resizeMode:'contain',
        height:110,
        width:'100%'
    },
    title:{
        fontWeight:"bold",
    },
    price:{
        fontSize:15,
        fontWeight:"bold"
    },
    category:{
        fontSize:10,
    },
    rating:{
        flexDirection:"row"
    },
    add:{
        flexDirection:"row",
        justifyContent:'space-between',
    },
    circle:{
        backgroundColor:"#000080",
        height:30,
        width:30,
        borderRadius:100,
        justifyContent:'center',
        alignItems:'center'
    }
})

export default Card