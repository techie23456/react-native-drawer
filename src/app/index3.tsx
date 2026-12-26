import {useState} from 'react'
import { Button, Text, StyleSheet,View } from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

 const App = () => {

  //  const [name,setName]= useState("anil")
   const [count,setCount]=useState(0)
  //let count=0

  const handlePress=()=>{
     setCount(count+1)
 //   count=count+1

    console.log(">>>>>>>",count)
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen} >
        {/* <Text style={{fontSize:40}} >{name}</Text>
        <Button
        onPress={()=>setName("anil sidhu")}
        color={"orange"} title='update name'
        /> */}

        <Button onPress={handlePress} title="On Press" color="red"/>
        <View style={styles.container} >
          <Text style={styles.text} >{count}</Text>
        </View>
      </SafeAreaView>
       </SafeAreaProvider>)}


const styles=StyleSheet.create({
  text:{
    fontSize:200,
    textAlign:'center'
  },
  screen:{
    marginTop:50,
    flex:1
  },
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  }
})

export default App