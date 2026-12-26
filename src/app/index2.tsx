import { Text, View , StyleSheet} from 'react-native'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'

const App = () => {
  return (
    <SafeAreaProvider style={{backgroundColor:'brown'}}>
      <SafeAreaView style={{backgroundColor:'pink'}}>
        <View>
          <Text style={style.mainHeading}>Hello Anil sidhu</Text>
          <Text>Hello Code step by step</Text>

        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default App;


const style = StyleSheet.create({
    mainHeading : { 
                     fontSize:28,
                     color:'red'

    }
})