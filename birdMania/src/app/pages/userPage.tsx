import {View, Text, Pressable} from "react-native";
import {styles} from "../components/styleSheet";
import * as authFunctions from "@/app/CRUD/authFunctions";
import {auth} from "@/app/essentials/firebaseInit";
import {LoginModule} from "@/app/components/login";
import {useContext, useState} from "react";
import Context from "@/app/essentials/contextProvider";
import {useMarkers, userMarkers} from "@/app/CRUD/collections";
import {MarkerData} from "@/app/CRUD/referenceObjects";
import Map from "@/app/components/mapComponent" ;


export default function UserPage() {
    const {userId} = useContext(Context)
    const markers = useMarkers()
    const currentUserMarkers = userMarkers(userId)
    const [isUserMap, setIsUserMap] = useState(true)


    function switchMarkers() {
        if(isUserMap)
        {
            return filterMarkersByUser()
        }else return (currentUserMarkers)

    }
    function filterMarkersByUser() {
        return (markers as MarkerData[]).filter(
            m => m.observation?.creatorId === userId
        )
    }




    return (
        <View style={styles.userPage}>
            {userId && <Text style={styles.smallertext}>{auth.currentUser?.email}'s Page</Text>}
            {!userId && <LoginModule/>}
            {userId &&
                <View style={{alignSelf: "stretch", flex: 1}}>
                <View style={styles.userCard}>
                    { isUserMap && <Text style={styles.smallertext}>Map of Your Uploads</Text>}
                    { !isUserMap && <Text style={styles.smallertext}>Map of Your Saved Sightings</Text>}
                    <Map markers={switchMarkers()} style={styles.userMap} showUserPos={false}/>
                    <Pressable style={styles.stretchButton} onPress={() => setIsUserMap(!isUserMap)}>
                        {isUserMap && <Text style={styles.buttonText}>Switch To Saved Observations</Text>}
                        {!isUserMap && <Text style={styles.buttonText}>Switch To Your Observations</Text>}
                    </Pressable>
                </View>
                    <Pressable style={styles.stretchButtonButRed} onPress={() => authFunctions.signOutOfApp()}>
                        <Text style={styles.buttonText}>Sign out</Text>
                    </Pressable>
                </View>

            }

        </View>)
}