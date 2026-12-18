import {useCollection} from "react-firebase-hooks/firestore";
import {collection} from "firebase/firestore";
import {database} from "@/app/essentials/firebaseInit";


function useSpecies(){
    const [speciesDB] = useCollection(collection(database, "Species"))
    return speciesDB?.docs.map(d => ({...d.data(), id: d.id})) ?? []
}

function useAdmin(){
    const [speciesDB] = useCollection(collection(database, "Admins"))
    return speciesDB?.docs.map(d => ({...d.data(), id: d.id})) ?? []
}

function useMarkers()
{
    const [markerDB] = useCollection(collection(database, "Markers"))
    return markerDB?.docs.map(d => ({...d.data(), id: d.id})) ?? []
}

function userMarkers(userId: string | null) {
    const [userMarkerdb] = useCollection(userId ? collection(database, userId) : null)
    return userMarkerdb?.docs.map(d => ({...d.data(), id: d.id})) ?? []
}

export {useSpecies, useMarkers, userMarkers, useAdmin}