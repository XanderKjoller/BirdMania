import {styles} from "@/app/components/styleSheet";
import {FlatList, Image, Pressable, Text, TextInput, View} from "react-native";
import {useState} from "react";
import {Species} from "@/app/CRUD/referenceObjects";


export function SpeciesFlatListGrid(dataProp: any) {
    const species = dataProp.species
    const [searchTerm, setSearchTerm] = useState<string>("")

    function filterBySearch() {
        return (species as Species[]).filter(
            m => (m.title.includes(searchTerm))
        )
    }


    return (
        <View style={{flex: 1}}>
            <Text style={styles.bigText}>{dataProp.topper}</Text>
            <TextInput placeholder={"Search for something "} onChangeText={setSearchTerm} style={styles.textInput}></TextInput>
            <FlatList
                contentContainerStyle={styles.grid}
                columnWrapperStyle={{justifyContent: "flex-start"}}
                numColumns={3}
                data={filterBySearch()}
                keyExtractor={item => item.title}
                renderItem={({item}: any) =>
                    <Pressable onPress={() => dataProp.function(item)} style={styles.gridPiece}>

                        {item.photo && <Image source={{uri: item.photo}} style={{width: "100%", height: 100}}/>}
                        <Text>{item.title}</Text>
                    </Pressable>
                }
            />
        </View>)
}
