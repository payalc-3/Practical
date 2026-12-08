import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native'
import React from 'react'

type Props={
    categories:string[],
    selected:string,
    onSelect:(category:string)=>void,
}
const CategoryChips = ({categories,selected,onSelect}:Props) => {
  return (
    <FlatList
    horizontal
    data={['all',...categories]}
    keyExtractor={item=>item}
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.row}
    renderItem={({item})=>{
        const active=item===selected;
        return(
            <Pressable 
            onPress={()=>onSelect(item)}
            style={[styles.chip, active && styles.chipActive]}>
                <Text style={[styles.text,active && styles.textActive]}>
                    {item==="all" ? "All" : item.replace(/-/g," ")}
                </Text>
            </Pressable>
        )
    }}
    />
  )
}

const styles=StyleSheet.create({
    row:{
        gap:8,
        paddingVertical:12,
    },
    chip:{
        paddingHorizontal:16,
        height:34,
        borderRadius:17,
        justifyContent:"center",
        borderWidth:1,
        borderColor:"#e3e3ea",
        backgroundColor:"#fff",
    },
    chipActive:{
        backgroundColor:"#2447d6",
        borderColor:"#2447d6",
    },
    text:{
        fontSize:13,
        color:"#222",
    },
    textActive:{
        color:"#fff",
        fontWeight:"600"
    }
})

export default CategoryChips