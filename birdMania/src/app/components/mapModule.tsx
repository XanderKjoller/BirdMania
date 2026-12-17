import {Alert, Button, Image, Modal, StyleSheet, Text, View} from "react-native";
import {MarkerData, Observation} from "@/app/CRUD/referenceObjects";
import {useContext, useEffect, useRef, useState} from "react";
import * as Location from "expo-location";
import MapView, {Marker} from "react-native-maps";
import * as CRUD from "@/app/CRUD/firebaseLayer";
import {styles} from "@/app/components/styleSheet";
import Context from "@/app/essentials/contextProvider";
import {string} from "@expo/env";

export default function Map(dataProp: any) {
    const userId = useContext(Context)
    const markers = dataProp.markers
    const mapRef = useRef<MapView>(null)
    let showUserPos  : boolean= true
    if (dataProp.showUserPos === false) showUserPos = false
    const [region, setRegion] = useState({
        latitude: 55,
        longitude: 12,
        latitudeDelta: 20,
        longitudeDelta: 20,
    })

    const [currentObservation, setCurrentObservation] = useState<Observation>()
    const [modalPhoto, setModalPhoto] = useState<string | null>(null)
    const [userMarker, setUserMarker] = useState<MarkerData>()
    const [currentMarker, setCurrentMarker] = useState<MarkerData | null>(null)

    useEffect(() => {

        async function runOnStart() {
            let {status} = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                Alert.alert("please grant location");
                return;
            }
            let currentLocation = await Location.getCurrentPositionAsync({});

            const newMarker: MarkerData = {
                id: "temporary",
                latitude: currentLocation.coords.latitude,
                longitude: currentLocation.coords.longitude,
                observation: null
            };

            setUserMarker(newMarker);

            mapRef.current?.animateToRegion({
                latitude: currentLocation.coords.latitude,
                longitude: currentLocation.coords.longitude,
                latitudeDelta: 10,
                longitudeDelta: 10,
            });


        }

        runOnStart();

    }, []);


    function showPictureModal(marker: any) {
        setCurrentObservation(marker.observation)
        setCurrentMarker(marker)
        setModalPhoto(marker.observation.photo)
    }

    function closeModal() {
        setModalPhoto(null)
    }


    function buildMarker(m: any) {
        let markerColour = "red"
        if (userId && m.observation.creatorId === userId) {
            markerColour = "orange"
        }

        return (
            <Marker key={m.id} identifier={m.id}
                    coordinate={{latitude: m.latitude, longitude: m.longitude}}
                    onPress={() => showPictureModal(m)}
                    pinColor={markerColour}
            />)

    }

    async function deleteCurrentMarker(){
        await CRUD.deleteDocument(currentMarker, "Markers")
        if (currentMarker?.observation?.photo) {
            await CRUD.deletePhoto(currentMarker?.observation?.photo)
        }
        setCurrentMarker(null)
        setModalPhoto(null)
    }
    return <View>
        <MapView style={dataProp.style} provider="google" ref={mapRef}
                 initialRegion={region}
        >
            {markers.map((m: any) => buildMarker(m)
            )}
            {(userMarker && showUserPos) && <Marker key={userMarker.id} pinColor={"purple"} identifier={userMarker.id}
                                   coordinate={{latitude: userMarker.latitude, longitude: userMarker.longitude}}/>}
        </MapView>
        <Modal
            visible={modalPhoto !== null}
            transparent
            animationType="fade"
            onRequestClose={() => closeModal()}
        >
            <View style={styles.fullScreenView}>

                {modalPhoto && (
                    <Image
                        source={{uri: modalPhoto}}
                        style={{width: 280, height: 280, borderRadius: 8}}
                        resizeMode="cover"
                    />
                )}
                <Text style={styles.title}>{currentObservation?.title}</Text>
                <Text style={styles.title}>{currentObservation?.speciesId}</Text>
                <Text>{currentObservation?.description}</Text>
                {currentObservation?.creatorId && <Text>{currentObservation.creatorId}</Text>}
                {(currentObservation?.creatorId === userId && userId != null)  && <Button color={"red"} title={"Delete observation"} onPress={deleteCurrentMarker}></Button>}
                <View style={{marginTop: 12}}>
                    <Button title="luk" onPress={() => closeModal()}/>
                </View>
            </View>
        </Modal>
    </View>
}
