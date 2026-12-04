import { View, useWindowDimensions, StyleSheet } from 'react-native'
import React from 'react'

const Screen = ({children}:{children:React.ReactNode}) => {
    const styles=useDynamicStyles();
  return (
    <View style={styles.screen}>
        {children}
    </View>
  )
}
const useDynamicStyles = () =>{
    const {width}= useWindowDimensions();
    return StyleSheet.create({
        screen:{
            flex:1,
            backgroundColor:'#fff',
            paddingHorizontal:width*0.04,
        },
})
}
export default Screen