import {styles} from "@/app/components/styleSheet";
import {FlatList, Image, Pressable, Text, View} from "react-native";


export function SpeciesFlatListGrid(dataProp: any) {
    const species = dataProp.species


    return (
        <View style={{flex: 1}}>
            <Text style={styles.bigText}>{dataProp.topper}</Text>
            <FlatList
                contentContainerStyle={styles.grid}
                columnWrapperStyle={{justifyContent: "flex-start"}}
                numColumns={3}
                data={species}
                keyExtractor={item => item.id}
                renderItem={({item}: any) =>
                    <Pressable onPress={() => dataProp.function(item)} style={styles.gridPiece}>

                        {item.photo && <Image source={{uri: item.photo}} style={{width: "100%", height: 100}}/>}
                        <Text>{item.title}</Text>
                    </Pressable>
                }
            />
        </View>)
}
