import {Button, Text, TextInput, View, Image, Alert, Modal} from "react-native";
import {useEffect, useState} from "react";
import {deleteDocument, updateDocument} from "@/appRefecence/fireCRUD";
import * as ImagePicker from "expo-image-picker";
import {getDownloadURL, ref, uploadBytes} from "firebase/storage";
import {storage} from "@/app/firebaseInit";
import {increment} from "firebase/firestore";
import MapView, {LatLng, Marker} from 'react-native-maps';
import * as Location from 'expo-location';

export default function NoteDetailPage({navigation, route}: any) {

    type MarkerData = { id: string, latitude: number, longitude: number, photo: String | null }
    const [message, setMessage] = useState(route.params?.message)
    const [tempImg, setTempImg] = useState<string | null>(null)
    const [temp, setTemp] = useState(message.contents)

    let mapView: any = null
    const [markers, setMarkers] = useState<MarkerData[]>(
        message.markers ?? [])
    const [region, setRegion] = useState({
        latitude: 55,
        longitude: 12,
        latitudeDelta: 20,
        longitudeDelta: 20,
    })

    const [modalVisible, setModalVisible] = useState(false)
    const [modalPhoto, setModalPhoto] = useState<string | null>(null)
    const [currentMarker, setCurrentMarker] = useState<MarkerData | null>(null)

    useEffect(() => {

        async function getPermission() {
            let {status} = await Location.requestForegroundPermissionsAsync()
            if (status !== 'granted') {
                Alert.alert("please grant location")
                return
            }
            let currentLocation = await Location.getCurrentPositionAsync({})
            mapView.animateToRegion({
                latitude: currentLocation.coords.latitude,
                longitude: currentLocation.coords.longitude,
                latitudeDelta: 10, // "zoom" level
                longitudeDelta: 10,
            })
        }

        getPermission()
    }, [])

    async function addMarker(coordinate: LatLng) {
        const {latitude, longitude} = coordinate
        const id = String(Date.now())
        const uri = await getGalleryImage()
        const photo = uri ? await uploadImage(uri, `${message.id}_${id}.jpg`) : null
        if (photo !== null) {
            setMarkers(prev => [...prev, {id, latitude, longitude, photo}])
        await save()
            }
    }

    async function addMarkerFromNativeEvent(data: any) {
        let coords = data.nativeEvent.coordinate
        await addMarker(coords)
    }


    async function markerAtUserPos() {
        let currentLocation = await Location.getCurrentPositionAsync()
        await addMarker({
            latitude: currentLocation.coords.latitude,
            longitude: currentLocation.coords.longitude,
        })
    }


    async function uploadImage(uri: any, path: string) {
        let imgURL: string | null = null

        const blob = await uriToBlob(uri)
        console.log("blob size:", blob.size)
        const storageRef = ref(storage, path)
        await uploadBytes(storageRef, blob, {contentType: "image/jpeg"})
        imgURL = await getDownloadURL(storageRef)
        return (imgURL)
    }

    async function addImageToNote() {
        const uri = await getGalleryImage()
        if (uri) setTempImg(uri)
    }


    async function save() {
        let imgURL: string | null = null
        if (tempImg) {
            imgURL = tempImg.startsWith("http")
                ? tempImg
                : await uploadImage(tempImg, message.id + ".jpg")
        }


        await updateDocument(message, "Notes", {contents: temp, img: imgURL, markers})
        alert("saved")

    }


    function uriToBlob(uri: string): Promise<Blob> {
        return new Promise((resolve, reject) => {
            const xhr = new XMLHttpRequest()
            xhr.onload = () => resolve(xhr.response)
            xhr.onerror = () => reject(new Error("Could not read image"))
            xhr.responseType = "blob"
            xhr.open("GET", uri, true)
            xhr.send(null)
        })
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
                        setTempImg(response.assets[0].uri)
                    }
                }).catch((error) => alert("another error"))
        }
    }

    async function getGalleryImage(): Promise<string | null> {
        let result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true, quality: 0.3,
        });
        return result.canceled ? null : result.assets[0].uri
    }

    async function createLike() {
        setMessage({...message, likes: (message.likes ?? 0) + 1})
        await updateDocument(message, "Notes", {likes: increment(1)})
    }

    function deleteImg() {
        setTempImg(null)
    }


    function showPictureModal(marker: any) {
        setModalPhoto(marker.photo)
        setModalVisible(true)
        setCurrentMarker(marker)
    }

    async function deleteMarker() {
        if (!currentMarker) return
        const newMarkers = markers.filter((m) => m.id !== currentMarker.id)
        setMarkers(newMarkers)
        await updateDocument(message, "Notes", {markers: newMarkers})
        setModalPhoto(null)
    }


    return (
        <View>
            <TextInput value={temp} onChangeText={contents => setTemp(contents)}></TextInput>
            <MapView
                style={{width: 300, height: 300}}
                ref={(map) => {
                    mapView = map

                }}
                provider="google"
                initialRegion={region}
                onLongPress={addMarkerFromNativeEvent}
            >
                {markers.map(m => (
                    <Marker key={m.id} identifier={m.id}
                            coordinate={{latitude: m.latitude, longitude: m.longitude}}
                            onPress={() => showPictureModal(m)}/>

                ))}
            </MapView>
            <Button title={"marker på din position"} onPress={markerAtUserPos}/>
            <Button title={"tilføj billede"} onPress={addImageToNote}/>
            <Button title={"tag billede"} onPress={picFromCamera}/>
            <Button title={"slet billede"} onPress={deleteImg}/>
            <Button title={"like"} onPress={createLike}/>
            <Text>{message.likes} likes</Text>
            <Button title={"gem note"} onPress={save}/>
            <Modal
                visible={modalPhoto !== null}
                transparent
                animationType="fade"
                onRequestClose={() => setModalPhoto(null)}
            >
                <View style={{
                    flex: 1,
                    backgroundColor: "rgba(0,0,0,0.7)",
                    justifyContent: "center",
                    alignItems: "center",
                }}>
                    <View style={{
                        backgroundColor: "white",
                        borderRadius: 12,
                        padding: 12,
                        alignItems: "center",
                    }}>
                        {modalPhoto && (
                            <Image
                                source={{uri: modalPhoto}}
                                style={{width: 280, height: 280, borderRadius: 8}}
                                resizeMode="cover"
                            />
                        )}
                        <View style={{marginTop: 12}}>
                            <Button title="luk" onPress={() => setModalPhoto(null)}/>
                            <Button title="slet" onPress={deleteMarker}/>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}