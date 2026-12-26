import {ScrollView,View,Text,Image,StyleSheet} from 'react-native'

export default function App(){

  const images = [
  require('../../assets/images/icon.png'),
  require('../../assets/images/icon.png'),
  require('../../assets/images/icon.png'),
  require('../../assets/images/icon.png'),
  require('../../assets/images/icon.png'),
  require('../../assets/images/icon.png'),
];
  return(
    <View style={{paddingTop:50 , backgroundColor:'green'}}>
    <Text>hello You tube</Text>
    <Image
      source={require('../../assets/images/icon.png')}
      style={{ width: 100, height: 100 }}
    />

  <ScrollView>
  {images.map((img, i) => (
    <Image key={i} source={img} style={{ width: '50%', height: 250, marginBottom: 12 }} />
  ))}
</ScrollView>
      <Text>Some text below the image</Text>
    
     <Text>hello</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  content: { padding: 16 },
  banner: { width: '100%', height: 500, resizeMode: 'cover' },
});