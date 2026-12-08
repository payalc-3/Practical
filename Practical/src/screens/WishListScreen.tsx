import {  FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useLayoutEffect } from 'react'
import WishlistCard from '../components/WishlistCard'
import { useSelector } from 'react-redux'
import { RootState } from '../store/store'
import Screen from '../components/Screen'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { ShopParamList } from '../navigations/ShopStack'
import Ionicons from '@react-native-vector-icons/ionicons'

type Props=NativeStackScreenProps<ShopParamList,"Wishlist">;
const WishListScreen = ({navigation}:Props) => {
  const {wishlist}=useSelector((state:RootState)=>state.wishlist);

  useLayoutEffect(()=>{
    navigation.setOptions({
      title:"Wishlist",
      headerBackTitle:"",
      headerShadowVisible: false,
      headerTitleStyle:{fontWeight:"700",fontSize:18},
      headerRight:()=>(
        <Text style={styles.savedText}>{wishlist.length} saved</Text>
      ),
    });
  },[navigation,wishlist.length]);

  const EmptyState=()=>(
    <View style={styles.emptyWrap}>
      <View style={styles.emptyIcon}>
        <Ionicons name="heart-outline" size={36} color="#2f3bd6" />
      </View>
      <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
      <Text style={styles.emptySub}>
        Tap the heart on any product to save it here for later.
      </Text>
      <TouchableOpacity
      style={styles.shopBtn}
      onPress={()=>navigation.popTo("ShopHome")}
      >
        <Text style={styles.shopBtnText}>Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );
  console.log(wishlist);
  return (
    <Screen>
      <FlatList 
      data={wishlist}
      keyExtractor={(item)=>item.id.toString()}
      renderItem={({item})=><WishlistCard data={item} />} 
      contentContainerStyle={wishlist.length===0 ? styles.emptyContainer:styles.listContent}
      ListEmptyComponent={EmptyState}
      showsVerticalScrollIndicator={false}
      />
    </Screen>
  )
}

const styles=StyleSheet.create({
  savedText:{
    fontSize:13,
    color:"#888",
  },
  listContent:{
    paddingVertical:8,
  },
  emptyContainer:{
    flexGrow:1,
  },
  emptyWrap:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    paddingHorizontal:32,
  },
  emptyIcon:{
    width:80,
    height:80,
    borderRadius:40,
    backgroundColor:"#eef0fb",
    justifyContent:"center",
    alignItems:"center",
    marginBottom:16,
  },
  emptyTitle:{
    fontSize:17,
    fontWeight:"700",
    color:"#111",
    marginBottom:6,
  },
  emptySub:{
    fontSize:13,
    color:"#777",
    textAlign:"center",
    marginBottom:20,
  },
  shopBtn:{
    backgroundColor:"#2f3bd6",
    paddingVertical:12,
    paddingHorizontal:28,
    borderRadius:10,
  },
  shopBtnText:{
    color:"#fff",
    fontWeight:"600",
    fontSize:14,
  }
})

export default WishListScreen