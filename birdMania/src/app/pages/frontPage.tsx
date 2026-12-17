import {View, Text, Button, Alert, Modal, Image, TextInput, FlatList, Pressable} from "react-native";
import {styles} from "@/app/components/styleSheet";
import Map from "@/app/components/mapModule" ;
import * as CRUD from "@/app/CRUD/fireCRUD";
import * as Location from "expo-location";
import {MarkerData, Observation} from "@/app/CRUD/referenceObjects";
import {useState} from "react";
import * as ImagePicker from "expo-image-picker";
import {useCollection} from "react-firebase-hooks/firestore";
import {collection} from "firebase/firestore";
import {database} from "@/app/essentials/firebaseInit";


export default function FrontPage() {
    const [speciesDB] = useCollection(collection(database, "Species"))
    const species = speciesDB?.docs.map(d => ({...d.data(), id: d.id})) ?? []
    const [markerDB] = useCollection(collection(database, "Markers"))
    const markers = markerDB?.docs.map(d => ({...d.data(), id: d.id})) ?? []

    let [modalVisible, setModalVisible] = useState(false)
    const [modalMarkers, setModalMarkers] = useState<MarkerData[]>([])
    const [observationText, setObservationText] = useState()
    const [tempDesc, setTempDesc] = useState("")
    const [tempPhoto, setTempPhoto] = useState<string | null>(null)
    const [tempTitle, setTempTitle] = useState("")
    const user = null
    const speciesId = null
    const [showSpeciesPickerModal, setSpeciesPickerModal] = useState(false)
    async function showPhotoRequestModal() {
        setModalVisible(true)
    }
    const [tempSpeciesTitle, setTempSpeciesTitle] = useState("Pick a Species")

    async function addMarker() {
        const id = String(Date.now())
        const title = tempTitle
        const photo = await CRUD.uploadImage(tempPhoto, `${id}.jpg`)
        const reviews: boolean[] = [];
        const description = tempDesc;
        const speciesId = tempSpeciesTitle;
        const newObservation: Observation = {id, title, user, description, photo, speciesId, reviews}
        const observationLocation = await Location.getCurrentPositionAsync()
        const newMarker: MarkerData = {
            id,
            latitude: observationLocation.coords.latitude,
            longitude: observationLocation.coords.longitude,
            observation: newObservation
        };
        await CRUD.addDocument(newMarker, "Markers")
        Alert.alert("Saved Observation")
        closeObservationModal()


    }

    async function picFromCamera() {
        const result = await ImagePicker.requestCameraPermissionsAsync()
        if (!result.granted) {
            alert("nawr")
        } else {
            ImagePicker.launchCameraAsync({
                quality: 0.5
            })
                .then((response) => {
                    if (!response.canceled) {
                        setTempPhoto(response.assets[0].uri)
                    }
                }).catch((error) => alert("another error"))
        }
        closePhotoRequestModal()
    }

    async function getGalleryImage() {
        let result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true, quality: 0.3,
        });
        closePhotoRequestModal()
        setTempPhoto(result.canceled ? null : result.assets[0].uri)
    }


    function closePhotoRequestModal() {
        setModalVisible(false)
    }

    function closeObservationModal() {
        setTempPhoto(null)
        setTempDesc("")
        setTempTitle("")
    }

    function setChosenSpecies(item: any) {
        setTempSpeciesTitle(item.title)
        console.log(item.title)
        setSpeciesPickerModal(false)
    }

    return (
        <View style={styles.container}>
            <Map markers={markers} style={styles.map}/>
            <Button onPress={showPhotoRequestModal} title={"Record Observation"}/>
            <Modal visible={modalVisible} onRequestClose={() => closePhotoRequestModal()}
            >
                <View style={styles.fullScreenView}>
                    <Text style={styles.textInput}>Before anything else, we want a picture of what you saw</Text>
                    <Button title={"Camera"} onPress={picFromCamera}/>
                    <Button title={"Gallery"} onPress={getGalleryImage}/>
                </View>
            </Modal>
            <Modal visible={tempPhoto !== null}
                   onRequestClose={() => closeObservationModal()}
            >
                <View style={styles.fullScreenView}>
                    <View style={{marginTop: 12}}>
                        {tempPhoto && < Image source={{uri: tempPhoto}}/>}
                        <Text>You're going to make an observation at your current position</Text>
                        {tempPhoto && <Map markers={modalMarkers} style={styles.littleMap}/>}
                        <TextInput value={tempTitle} style={styles.textInput}
                                   placeholder={"Write a title here for the people to remember"}
                                   onChangeText={contents => setTempTitle(contents)}></TextInput>
                        <TextInput value={tempDesc} style={styles.textInput}
                                   placeholder={"Write a note here for the people to see"}
                                   onChangeText={contents => setTempDesc(contents)}></TextInput>

                        <Button onPress={() => setSpeciesPickerModal(true)} title={tempSpeciesTitle}></Button>
                        {(tempDesc.length > 0 && tempTitle.length) &&
                            <Button title={"save observation"} onPress={addMarker}></Button>}
                    </View>

                </View>
            </Modal>

            <Modal visible={showSpeciesPickerModal} onRequestClose={() => setSpeciesPickerModal(false)}>
                <View style={styles.fullScreenView}>
                    <FlatList
                        data={species}
                        keyExtractor={item => item.id}
                        renderItem={({item}: any) =>
                            <View>
                                <Pressable onPress={() => setChosenSpecies(item)} >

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
