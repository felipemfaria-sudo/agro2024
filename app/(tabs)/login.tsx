import { View, Text, StyleSheet } from "react-native";

export default function loading(){
    return(
        <View style = {Style.container}>
            <Text>
                Só Alegriaf
            </Text>
        </View>
    )
}
const style = StyleSheet.create({
    container:{
        flex: 1,
    }
});