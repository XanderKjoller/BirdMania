import {Alert, Button, Image, Modal, Pressable, Text, TextInput, View} from "react-native";
import {colours, styles} from "@/app/components/styleSheet";
import {useState} from "react";
import {Species} from "../CRUD/referenceObjects";
import {uploadImage} from "@/app/CRUD/firebaseLayer";
import * as ImagePicker from "expo-image-picker";
import * as CRUD from "@/app/CRUD/firebaseLayer";
import {useSpecies} from "@/app/CRUD/collections"
import {SpeciesFlatListGrid} from "@/app/components/speciesFlatListGrid";


export function CreateRemovePage({navigation}: any) {
    const species = useSpecies()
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
        const photo = await uploadImage(tempImage, String(Date.now()) + ".jpg")
        const newSpecies: Species = {title, description, photo}

        await CRUD.addDocument(newSpecies, "Species")
        Alert.alert("Saved Species")
        closeAllModal()
    }


    function toBirdEditor(bird: any) {
        closeAllModal()
        navigation.navigate("BirdEditor", {transferredBird: bird})
    }

    return (
        <View style={styles.birdEditor}>
            <Button color={colours.button} title={"open bird builder"} onPress={() => setCreateBirdModalVisible(true)}/>
            <Button color={colours.button} title={"open bird editor"} onPress={() => setEditBirdModalVisible(true)}/>

            <Modal visible={createBirdModalVisible}
                   onRequestClose={() => closeAllModal()}
            >
                <Pressable style={styles.backdrop}>
                    <Pressable style={styles.smallModal2}>
                        <Button color={colours.button} title={"find a bird photo"} onPress={getGalleryImage}></Button>
                        {tempImage && <Image style={styles.previewImage} source={{uri: tempImage}}/>}
                        <TextInput style={styles.textInput} placeholder={"name o de bird"} onChangeText={setTempTitle}
                                   value={tempTitle}/>
                        <TextInput style={styles.textInput} multiline placeholder={"A short description"}
                                   onChangeText={setTempDesc} value={tempDesc}/>
                        <Button color={colours.button} title={"save de bird"} onPress={addFromTemp}></Button>
                        <Button color={colours.betterRed} title={"exit"} onPress={closeAllModal}></Button>
                    </Pressable>
                </Pressable>
            </Modal>

            <Modal visible={editBirdModalVisible}
                   onRequestClose={() => closeAllModal()}
            > <View style={styles.birdOverview}>
                <SpeciesFlatListGrid function={toBirdEditor} species={species} topper={"Pick a bird to edit"}/>
                <Pressable style={styles.stretchButtonButRed} onPress={closeAllModal}>
                    <Text style={styles.buttonText}>
                        Go back
                    </Text>
                </Pressable>
            </View>
            </Modal>

        </View>
    )
}