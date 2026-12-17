import {Alert, Button, FlatList, Image, Modal, Pressable, Text, TextInput, View} from "react-native";
import {styles} from "@/app/components/styleSheet";
import {useCollection} from "react-firebase-hooks/firestore";
import {collection} from "firebase/firestore";
import {database} from "@/app/essentials/firebaseInit";
import Map from "@/app/components/mapModule";
import {useState} from "react";
import {Species} from "../CRUD/referenceObjects";
import {uploadImage} from "@/app/CRUD/fireCRUD";
import * as ImagePicker from "expo-image-picker";
import * as CRUD from "@/app/CRUD/fireCRUD";


export function CreateRemovePage({navigation, route}: any) {

    const [speciesDB] = useCollection(collection(database, "Species"))
    const species = speciesDB?.docs.map(d => ({...d.data(), id: d.id})) ?? []
    const [markerDB] = useCollection(collection(database, "Markers"))
    const markers = markerDB?.docs.map(d => ({...d.data(), id: d.id})) ?? []
    const [createBirdModalVisible, setCreateBirdModalVisible] = useState(false)
    const [editBirdModalVisible, setEditBirdModalVisible] = useState(false)
    const [tempTitle, setTempTitle] = useState("")
    const [tempDesc, setTempDesc] = useState("")
    const [tempImage, setTempImage] = useState<string | null>()


    function closeAllModal() {
        setEditBirdModalVisible(false)
        setCreateBirdModalVisible(false)
        setTempTitle("")
        setTempDesc("")
        setTempImage(null)
    }

    async function getGalleryImage() {
        let result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true, quality: 0.3,
        });
        setTempImage(result.canceled ? null : result.assets[0].uri)
    }

    async function addFromTemp() {
        const title = tempTitle
        const description = tempDesc
        const photo = await uploadImage(tempImage, String(Date.now) + ".jpg")
        const newSpecies: Species = {title, description, photo}

        await CRUD.addDocument(newSpecies, "Species")
        Alert.alert("Saved Species")
        closeAllModal()
    }


    function toBirdEditor(bird: any) {
        navigation.navigate("BirdEditor", {transferredBird: bird})
    }

    return (
        <View style={styles.container}>
            <Button title={"open bird builder"} onPress={() => setCreateBirdModalVisible(true)}/>
            <Button title={"open bird editor"} onPress={() => setEditBirdModalVisible(true)}/>

            <Modal visible={createBirdModalVisible}
                   onRequestClose={() => closeAllModal()}
            >
                <View style={styles.fullScreenView}>
                    <View style={{marginTop: 12}}>
                        <Button title={"find a bird photo"} onPress={getGalleryImage}></Button>
                        {tempImage && <Image style={styles.previewImage} source={{uri: tempImage}}/>}
                        <TextInput placeholder={"name o de bird"} onChangeText={setTempTitle}/>
                        <TextInput placeholder={"A short description"} onChangeText={setTempDesc}/>
                        <Button title={"save de bird"} onPress={addFromTemp}></Button>
                    </View>
                </View>
            </Modal>

            <Modal visible={editBirdModalVisible}
                   onRequestClose={() => closeAllModal()}
            > <View style={styles.container}>
                <FlatList
                    data={species}
                    keyExtractor={item => item.id}
                    renderItem={({item}: any) =>
                        <View>
                            <Pressable onPress={() => toBirdEditor(item)}>

                                {item.photo && <Image source={{uri: item.photo}} style={{width: 100, height: 100}}/>}
                                <Text>{item.title}</Text>
                            </Pressable>
                        </View>
                    }
                />
            </View>
            </Modal>

        </View>
    )
}