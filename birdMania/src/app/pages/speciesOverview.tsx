import {View, Text, Pressable, Image, Modal} from "react-native";
import {styles} from "@/app/components/styleSheet";
import {useCollection} from "react-firebase-hooks/firestore";
import {collection} from "firebase/firestore";
import {database} from "@/app/essentials/firebaseInit";
import {MarkerData, Species} from "../CRUD/referenceObjects";
import {useEffect, useState} from "react";
import Map from "@/app/components/mapModule" ;
import {SpeciesFlatListGrid} from "@/app/components/speciesFlatListGrid";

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
            <SpeciesFlatListGrid species={species} function={toDetails} topper={"Press for detailed View"} />

            <Modal visible={(selectedSpecies !== null)} onRequestClose={() => setSelectedSpecies(null)}
                   transparent
                   animationType="fade"
                   style={{flex: 1}}
            >
                <View style={styles.container}>
                    {photo ? <Image source={{uri: photo}} style={styles.previewImage}/> : null}
                    <Text style={styles.title} >{selectedSpecies?.title}</Text>
                    <Text style={{marginBottom: 20 }}>{selectedSpecies?.description}</Text>
                    <Text style={styles.title}>Here's a map of all {selectedSpecies?.title} sightings</Text>
                    <Map markers={findMarkersForSpecies()} style={styles.fullMap}/>
                </View>
                <Pressable style={styles.stretchButtonButRed} onPress={() =>setSelectedSpecies(null)} >
                    <Text style={styles.buttonText}>Go back</Text>
                </Pressable>
            </Modal>
        </View>
    )
}