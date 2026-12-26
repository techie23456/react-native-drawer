import { useEffect } from 'react'
import { Text, View , StyleSheet, useWindowDimensions} from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

const App = () => {

    const { width, height } = useWindowDimensions();
    console.warn("width.....",width)
     console.warn("height.....",useWindowDimensions())

     const getData=()=>{
        console.warn("hellooo....")
     }

     useEffect(()=>{
        getData()

     },[])

    return(
        <SafeAreaProvider>     
            <SafeAreaView style={{flex:1 }}>
             <View style={{ flex:1 , backgroundColor:'green'}}>
                 <View style={{marginTop: 100,marginLeft:100 ,padding:50, width:'100', height:'100', backgroundColor:'red'}}>
                <Text style={{margin:100}}>Width: {width}</Text>
                <Text>Height: {height}</Text>
                   {/* <Text style={{ flex:1, marginTop:100, backgroundColor : 'red', color:'yellow', width:'100%', height:50,textAlign:'center'}}>Hello xxxx####</Text> */}
                   </View>
             </View>
                
            </SafeAreaView>
             </SafeAreaProvider>  )}
   
export default App

