import {View, Text, FlatList, Pressable, Image, Alert, Modal} from "react-native";
import {styles} from "@/app/components/styleSheet";
import {useCollection} from "react-firebase-hooks/firestore";
import {collection} from "firebase/firestore";
import {database} from "@/app/essentials/firebaseInit";
import {MarkerData, Species} from "../CRUD/referenceObjects";
import {useEffect, useState} from "react";
import Map from "@/app/components/mapModule" ;

export default function SpeciesOverview() {
    const [speciesDB] = useCollection(collection(database, "Species"))
    const species = speciesDB?.docs.map(d => ({...d.data(), id: d.id})) ?? []
    const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null)
    const [photo, setPhoto] = useState<string | null>(null)

    const [markerDB] = useCollection(collection(database, "Markers"))
    const markers = markerDB?.docs.map(d => ({...d.data(), id: d.id})) ?? []

    function toDetails(species: Species)
    {
        setSelectedSpecies(species)
        setPhoto(species.photo)
    }

    useEffect(() => {
        console.log(markers)
    }, []);

    function findMarkersForSpecies()
    {
        return (markers as MarkerData[]).filter(
            m=> m.observation?.speciesId === selectedSpecies?.title
        )
    }

    return (
        <View style={styles.birdOverview}>
            <Text>this is the species page</Text>
            <FlatList
                data={species}
                keyExtractor={item => item.id}
                renderItem={({item}: any) =>
                    <View>
                        <Pressable onPress={() => toDetails(item)}>

                            {item.photo && <Image source={{uri: item.photo}} style={{width: 100, height: 100}}/>}
                            <Text>{item.title}</Text>
                        </Pressable>
                    </View>
                }
            />

            <Modal visible={(selectedSpecies !== null)} onRequestClose={() => setSelectedSpecies(null)}>
                <View style={styles.fullScreenView}>
                    <Text style={styles.title} >{selectedSpecies?.title}</Text>
                    {photo ? <Image source={{uri: photo}} style={styles.previewImage}/> : null}
                    <Text>{selectedSpecies?.description}</Text>
                    <Map markers={findMarkersForSpecies()} style={styles.littleMap}/>
                </View>

            </Modal>
        </View>
    )
}