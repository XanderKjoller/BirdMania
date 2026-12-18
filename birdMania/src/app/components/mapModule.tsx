import {Alert, Button, Modal, Pressable, Text, View} from "react-native";
import {MarkerData, Observation} from "@/app/CRUD/referenceObjects";
import {useContext, useEffect, useRef, useState} from "react";
import * as Location from "expo-location";
import MapView, {Marker} from "react-native-maps";
import * as CRUD from "@/app/CRUD/firebaseLayer";
import {colours, styles} from "@/app/components/styleSheet";
import Context from "@/app/essentials/contextProvider";
import {useTapGesture, GestureDetector, GestureHandlerRootView} from "react-native-gesture-handler";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withSpring,
} from "react-native-reanimated";


export default function Map(dataProp: any) {
    const {userId} = useContext(Context)
    const markers = dataProp.markers
    const mapRef = useRef<MapView>(null)
    let showUserPos: boolean = true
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

    function timeSince(timestamp: number | undefined): string {
        if (!timestamp) return ""
        const seconds = Math.floor((Date.now() - timestamp) / 1000)

        if (seconds < 60) return "just now"
        const minutes = Math.floor(seconds / 60)
        if (minutes < 60) return `${minutes} min ago`
        const hours = Math.floor(minutes / 60)
        if (hours < 24) return `${hours} h ago`
        const days = Math.floor(hours / 24)
        if (days < 30) return `${days} d ago`
        const months = Math.floor(days / 30)
        if (months < 12) return `${months} mo ago`
        return `${Math.floor(months / 12)} y ago`
    }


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

    async function deleteCurrentMarker() {
        await CRUD.deleteDocument(currentMarker, "Markers")
        if (currentMarker?.observation?.photo) {
            await CRUD.deletePhoto(currentMarker?.observation?.photo)
        }
        setCurrentMarker(null)
        setModalPhoto(null)
    }

    async function saveToAccount() {

        if (userId) {
            await CRUD.setDocument(currentMarker, userId)
            alert("saved to your collection")
        } else Alert.alert("log in to save")
    }

    const photoScale = useSharedValue(1)
    const photoStyle = useAnimatedStyle(() => ({
        transform: [{scale: photoScale.value}]
    }))

    const doubleTap = useTapGesture({
        numberOfTaps: 2,
        runOnJS: true,
        onActivate: () => {
            if (userId) {
                photoScale.value = withSequence(withSpring(1.2), withSpring(1))
                saveToAccount()
            }
        }
    })
    return <View style={dataProp.style}>
        <MapView style={{flex: 1}} provider="google" ref={mapRef}
                 initialRegion={region}
        >
            {markers.map((m: any) => buildMarker(m)
            )}
            {(userMarker && showUserPos) &&
                <Marker key={userMarker.id}
                        pinColor={"purple"}
                        identifier={userMarker.id}
                        coordinate={{
                            latitude: userMarker.latitude,
                            longitude: userMarker.longitude
                        }}/>}
        </MapView>
        <Modal
            visible={modalPhoto !== null}
            transparent
            animationType="fade"
            onRequestClose={() => closeModal()}

        >
            <GestureHandlerRootView>
                <Pressable style={styles.backdrop} onPress={closeModal}>
                    <Pressable style={styles.smallModal} onPress={() => {}}>

                    {modalPhoto && (
                        <GestureDetector gesture={doubleTap}>
                            <Animated.Image

                                source={{uri: modalPhoto}}
                                style={[{width: 280, height: 280, borderRadius: 8}, photoStyle]}
                            />
                        </GestureDetector>
                    )}
                    <Text style={styles.title}>{currentObservation?.title}</Text>
                    <Text style={styles.title}>{currentObservation?.speciesId}</Text>
                    <Text>{currentObservation?.description}</Text>
                    <Text>{timeSince(currentObservation?.uploadDate)}</Text>
                    {currentObservation?.creatorEmail && <Text>{currentObservation.creatorEmail}</Text>}
                    {(currentObservation?.creatorId === userId && userId != null) &&
                        <Button color={colours.betterRed} title={"Delete observation"} onPress={deleteCurrentMarker}></Button>}
                    <View style={{marginTop: 12}}>
                        <Button title="luk" onPress={() => closeModal()}/>
                    </View>
                    </Pressable>
                </Pressable>
            </GestureHandlerRootView>
        </Modal>
    </View>
}
