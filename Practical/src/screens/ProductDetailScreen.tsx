import { View, Text, Image, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { StackParamList } from '../navigations/RootNavigation'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import Screen from '../components/Screen'
import { useDispatch, useSelector } from 'react-redux'
import { AppDispatch, RootState } from '../store/store'
import { fetchProductById } from '../store/ProductSlice'
import Ionicons from '@react-native-vector-icons/ionicons'

type Props=NativeStackScreenProps<StackParamList,'ProductDetail'>
const ProductDetailScreen = ({route}:Props) => {
  const{productId}=route.params;
  const dispatch=useDispatch<AppDispatch>();
  useEffect(()=>{
    dispatch(fetchProductById(productId));
  },[dispatch,productId]);

  const product=useSelector((state:RootState)=>state.product.product.find(p=>p.id===productId));
  const status=useSelector((state:RootState)=>state.product.status);
  console.log(product);
  return (
    <Screen>
      <Image source={{ uri: product?.thumbnail }} style={styles.image} />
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
  }
})

export default ProductDetailScreen