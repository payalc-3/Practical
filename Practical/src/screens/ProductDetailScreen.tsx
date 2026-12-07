import { View, Text, Image, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native'
import React, { useEffect, useLayoutEffect } from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import Screen from '../components/Screen'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchProductById } from '../store/ProductSlice'
import Ionicons from '@react-native-vector-icons/ionicons'
import { ShopParamList } from '../navigations/ShopStack'
import { addToCart } from '../store/CartSlice'
import ImageCarousel from '../components/ImageCarousel'
import { addToWishlist, removeFromWishlist } from '../store/WishlistSlice'

type Props=NativeStackScreenProps<ShopParamList,'ProductDetail'>
const ProductDetailScreen = ({route,navigation}:Props) => {
  const{productId}=route.params;
  const dispatch=useDispatch<AppDispatch>();
  useEffect(()=>{
    dispatch(fetchProductById(productId));
  },[dispatch,productId]);

  const product=useSelector((state:RootState)=>state.product.product.find(p=>p.id===productId));
  const status=useSelector((state:RootState)=>state.product.status);

  const isWishlisted=useSelector((state:RootState)=>
  state.wishlist.wishlist.some(item=>item.id===productId));

  useLayoutEffect(()=>{
    if(!product)return;
    navigation.setOptions({
      title:product.title,
      headerTitleStyle:{fontWeight:'700'},
      headerRight:()=>(
        <TouchableOpacity 
        onPress={()=>{
          if(isWishlisted){
            dispatch(removeFromWishlist(product));
          } else{
            dispatch(addToWishlist(product));
          }
        }}
        hitSlop={{top:10,bottom:10,left:10,right:10}}
        >
          <Ionicons 
          name={isWishlisted?'heart':'heart-outline'}
          size={24}
          color={isWishlisted?"red":"black"}
          />
        </TouchableOpacity>
      )
    });
  },[navigation,product,isWishlisted,dispatch]);
  if(!product){
    return<Screen><Text>Loading....</Text></Screen>
  }
  console.log(product);
  return (
    <Screen>
      <ImageCarousel images={product?.images ?? []} />
      <View style={styles.row}>
        <View style={styles.textView}>
          <Text style={styles.text}>beauty</Text>
        </View>
        <View style={styles.rating}>
            <Ionicons name="star" color="#daa520" />
            <Text style={{ fontSize: 10 }}> {product?.rating} rating</Text>
        </View>
      </View>
      <Text style={styles.title}>{product?.title}</Text>
      <Text style={styles.title}>${product?.price}</Text>
      <Text style={styles.description}>{product?.description}</Text>
      <TouchableOpacity onPress={()=>{
          dispatch(addToCart(product));
      }} style={styles.add}>
        <Text style={styles.addText} >Add to Cart</Text>
      </TouchableOpacity>
    </Screen>
  );
}

const styles=StyleSheet.create({
  image:{
    resizeMode:"contain",
    height:200,
    width:"100%",
    backgroundColor:"#c0d6f2"
  },
  row:{
    flexDirection:"row",
    marginTop:10,
    marginBottom:10
  },
  textView:{
    backgroundColor:"#dcdcdc",
    width:"15%",
    borderRadius:50,
    alignItems:"center"
  },
  text:{
    fontWeight:"500"
  },
  rating:{
    flexDirection:"row",
    alignItems:"center",
    marginLeft:6
  },
  title:{
    fontWeight:"900",
    fontSize:30
  },
  description:{
    marginTop:5,
    fontSize:12
  },
  add:{
    backgroundColor:"#000080",
    height:40,
    position:"absolute",
    bottom:10,
    right:10,
    left:15,
    width:"100%",
    borderRadius:10,
    justifyContent:"center",
    alignItems:"center",
  },
  addText:{
    color:"white",
  }
})

export default ProductDetailScreen