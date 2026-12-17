import {Alert, Button, Image, Modal, StyleSheet, Text, View} from "react-native";
import {MarkerData, Observation} from "@/app/CRUD/referenceObjects";
import {useEffect, useRef, useState} from "react";
import * as Location from "expo-location";
import MapView, {LatLng, Marker} from "react-native-maps";
import * as CRUD from "@/app/CRUD/fireCRUD";
import {styles} from "@/app/components/styleSheet";

export default function Map(dataProp: any) {
    const markers = dataProp.markers

    const mapRef = useRef<MapView>(null)
    const [region, setRegion] = useState({
        latitude: 55,
        longitude: 12,
        latitudeDelta: 20,
        longitudeDelta: 20,
    })

    const [currentObservation, setCurrentObservation] = useState<Observation>()
    const [modalPhoto, setModalPhoto] = useState<string | null>(null)
    const [userMarker, setUserMarker] = useState<MarkerData>()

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
        setModalPhoto(marker.observation.photo)
    }

    function closeModal() {
        setModalPhoto(null)
    }


    return <View>
        <MapView style={dataProp.style} provider="google" ref={mapRef}
                 initialRegion={region}
        >
            {markers.map((m: any) => (
                <Marker key={m.id} identifier={m.id}
                        coordinate={{latitude: m.latitude, longitude: m.longitude}}
                        onPress={() => showPictureModal(m)}
                />

            ))}
            {userMarker && <Marker key={userMarker.id} pinColor={"purple"} identifier={userMarker.id}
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
                <Text>{currentObservation?.description}</Text>
                <View style={{marginTop: 12}}>
                    <Button title="luk" onPress={() => closeModal()}/>
                </View>
            </View>
        </Modal>
    </View>
}
