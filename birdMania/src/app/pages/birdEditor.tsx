import {Button, TextInput, View, Image} from "react-native";
import {colours, styles} from "../components/styleSheet";
import {useState} from "react";
import {Species} from "@/app/CRUD/referenceObjects";
import {updateDocument, uploadImage, deleteDocument, deletePhoto} from "@/app/CRUD/firebaseLayer";
import * as ImagePicker from "expo-image-picker";


export function BirdEditorPage({navigation, route}: any) {
    const [currentBird, setCurrentBird] = useState<Species>(route.params?.transferredBird)
    const [tempTitle, setTempTitle] = useState(currentBird.title)
    const [tempDesc, setTempDesc] = useState(currentBird.description)
    const [tempImage, setTempImage] = useState<string | null>(currentBird.photo)

    async function saveBird() {

        const title = tempTitle
        const description = tempDesc
        let photo = tempImage
        if (tempImage && !tempImage.startsWith("http")) {
            photo = await uploadImage(tempImage, `${tempTitle}.jpg`)
        }
        const changedSpecies: Species = {title, photo, description}
        await updateDocument(currentBird, "Species", changedSpecies)
        alert("saved")
    }

    async function deleteBird() {
        await deleteDocument(currentBird, "Species")
        if (currentBird.photo) await deletePhoto(currentBird.photo)
        navigation.goBack()
    }

    async function getGalleryImage() {
        let result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true, quality: 0.3,
        });
        setTempImage(result.canceled ? null : result.assets[0].uri)
    }

    return (
                <View style={styles.birdEditor}>
                    {tempImage && <Image style={styles.previewImage} source={{uri: tempImage}}/>}
                    <Button title={"change photo"} onPress={getGalleryImage}></Button>
                    <TextInput value={tempTitle} style={styles.textInput}
                               onChangeText={contents => setTempTitle(contents)}></TextInput>
                    <TextInput value={tempDesc} style={styles.textInput}
                               multiline
                               onChangeText={contents => setTempDesc(contents)}></TextInput>
                    {(tempDesc.length > 0 && tempTitle.length) &&
                        <Button title={"Save bird"} onPress={saveBird}></Button>}
                    <Button color={colours.betterRed} title={"KILL BIRD"} onPress={deleteBird}/>
                </View>
    )
}