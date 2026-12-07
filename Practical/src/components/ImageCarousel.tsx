import { View, Text, FlatList, StyleSheet, useWindowDimensions, Image } from 'react-native'
import React, { useState } from 'react'

type Props={
    images:string[],
}

const ImageCarousel = ({images}:Props) => {
    const {width}=useWindowDimensions();
    const cardWidth=width-width*0.04*2;
    const styles=useDynamicStyle();
    const [activeIndex,setActiveIndex]=useState(0);

  const renderItem=({item}:{item:string})=>{
    return(
        <View style={styles.card}>
            <Image source={{uri:item}} style={styles.image} />
        </View>
    )
  }
  return (
    <View style={styles.container}>
        <FlatList data={images}
        keyExtractor={(item,index)=>item+index} 
        renderItem={renderItem} 
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event)=>{
        const scrolled=event.nativeEvent.contentOffset.x;
        const index=Math.round(scrolled/cardWidth)
        setActiveIndex(index)
    }}
        style={{flexGrow:0}}
        />
        <View style={styles.dotsRow}>
            {images.map((_,i)=>(
                <View key={i}
                style={[styles.dot,i===activeIndex&& styles.activeDot]} />
            ))}
        </View>
    </View>
  )
}

const useDynamicStyle=()=>{
    const {width}=useWindowDimensions();
    return StyleSheet.create({
    card:{
        width:width - (width * 0.04 * 2),
        height:200,
        backgroundColor:"#e8edff",
        borderRadius:12,
        justifyContent:"center",
        alignItems:"center",
    },
    container:{
        marginTop:3,
    },
    image:{
        resizeMode:'contain',
        width:'100%',
        height:170,
    },
    dotsRow:{
        position:"absolute",
        bottom:10,
        left:0,
        right:0,
        flexDirection:"row",
        justifyContent:"center",
        marginTop:8,
    },
    dot:{
        width:6,
        height:6,
        borderRadius:3,
        backgroundColor:"#c4c4c4",
        marginHorizontal:3,
    },
    activeDot:{
        width:16,
        backgroundColor:"#1e3a8a",
    }
})
}

export default ImageCarousel