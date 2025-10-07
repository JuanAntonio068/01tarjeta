import { Text, View, StyleSheet, Image } from "react-native";

const styleView = StyleSheet.create({
  container:{
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "center",
  borderWidth: 5,
  width: 600,
  height: 600,
  borderRadius: 10
  },
  text:{
 fontFamily: "Bold" 
  },
  image:{
 width: 300, 
 height: 300,
 borderRadius: 300

  }
});

export default function Index() {
  return (
    <View style={styleView.container}>
      <Image style={styleView.image} source={require("../assets/images/15596380566683.jpg")} />
      <Text style={styleView.text}>Juan Antonio</Text>
    </View>
  );
}
