import {View, Text, Button, Alert, Modal, Image, TextInput, Pressable} from "react-native";
import {colours, styles} from "@/app/components/styleSheet";
import Map from "@/app/components/mapComponent" ;
import * as CRUD from "@/app/CRUD/fireBaseLayer";
import * as Location from "expo-location";
import {MarkerData, Observation} from "@/app/CRUD/referenceObjects";
import {useContext, useState} from "react";
import * as ImagePicker from "expo-image-picker";
import {useMarkers, useSpecies} from "@/app/CRUD/collections";
import Context from "@/app/essentials/contextProvider";
import {SpeciesFlatListGrid} from "@/app/components/speciesFlatListGrid";

export default function FrontPage() {
    const {userId} = useContext(Context)
    const {userEmail} = useContext(Context)
    const species = useSpecies()
    const markers = useMarkers()
    let [modalVisible, setModalVisible] = useState(false)
    const [tempDesc, setTempDesc] = useState("")
    const [tempPhoto, setTempPhoto] = useState<string | null>(null)
    const [tempTitle, setTempTitle] = useState("")
    const [showSpeciesPickerModal, setSpeciesPickerModal] = useState(false)

    async function showPhotoRequestModal() {
        setModalVisible(true)
    }

    const [tempSpeciesTitle, setTempSpeciesTitle] = useState("Pick a Species")

    async function addMarker() {
        const id = String(Date.now())
        closeObservationModal()
        const newObservation: Observation = {
            id,
            title: tempTitle,
            creatorId: userId,
            creatorEmail: userEmail,
            description: tempDesc,
            photo: await CRUD.uploadImage(tempPhoto, `${id}.jpg`),
            speciesId: tempSpeciesTitle,
            uploadDate: Date.now()
        }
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
                }).catch(() => alert("another error"))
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
        setSpeciesPickerModal(false)
    }

    return (
        <View style={styles.container}>
            <Map markers={markers} style={styles.fullMap}/>
            <Pressable style={styles.stretchButton} onPress={showPhotoRequestModal}>
                <Text style={styles.buttonText}>Record Observation</Text>
            </Pressable>
            <Modal transparent={true} visible={modalVisible} onRequestClose={() => closePhotoRequestModal()}
                   animationType="fade"
            >
                <Pressable style={styles.backdrop} onPress={closePhotoRequestModal}>
                    <Pressable style={styles.smallModal2} onPress={() => {
                    }}>
                        <Text style={styles.bigText}>Upload a Picture</Text>
                        <View style={styles.bigButtonContainer}>
                            <Button title={"Camera"} color={colours.button} onPress={picFromCamera}/>
                            <Button title={"Gallery"} color={colours.button} onPress={getGalleryImage}/>
                        </View>
                    </Pressable>
                </Pressable>
            </Modal>
            <Modal visible={tempPhoto !== null}
                   transparent={true}
                   onRequestClose={() => closeObservationModal()}
                   animationType="fade"
            >
                <Pressable style={styles.backdrop} onPress={closeObservationModal} >
                    <Pressable style={styles.smallModal2}>
                        {tempPhoto && < Image source={{uri: tempPhoto}} style={styles.littleImage}/>}
                        <TextInput value={tempTitle} style={styles.textInput}
                                   placeholder={"Write a title to remember"}
                                   onChangeText={contents => setTempTitle(contents)}></TextInput>
                        <TextInput value={tempDesc} style={styles.textInput}
                                   multiline
                                   placeholder={"Write a note here for the people to see"}
                                   onChangeText={contents => setTempDesc(contents)}></TextInput>

                        <Button color={colours.button} onPress={() => setSpeciesPickerModal(true)} title={"Species: " + tempSpeciesTitle}></Button>
                        {(tempDesc.length > 0 && tempTitle.length > 0 && tempSpeciesTitle) &&
                            <Button title={"save observation"} onPress={addMarker}></Button>}

                </Pressable>
                </Pressable>
            </Modal>

            <Modal visible={showSpeciesPickerModal} onRequestClose={() => setSpeciesPickerModal(false)}
                   animationType="fade"
            >
                <View style={styles.birdOverview}>
                   <SpeciesFlatListGrid function={setChosenSpecies} species={species} topper={"Pick a Species"}/>
                </View>

            </Modal>
        </View>

    )
}
