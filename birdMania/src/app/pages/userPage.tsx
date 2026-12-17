import {Button, TextInput, View, Text} from "react-native";
import {styles} from "../components/styleSheet";
import * as authFunctions from "@/app/CRUD/authFunctions";
import {auth} from  "@/app/essentials/firebaseInit";
import {LoginModule} from "@/app/components/login";
import {useContext} from "react";
import Context from "@/app/essentials/contextProvider";
import {useMarkers} from "@/app/CRUD/collections";
import {MarkerData, Observation} from "@/app/CRUD/referenceObjects";
import Map from "@/app/components/mapModule" ;


export default function UserPage() {
    const userId = useContext(Context)
    const markers = useMarkers()

    function filterMarkersByUser()
    {
        return (markers as MarkerData[]).filter(
            m=> m.observation?.creatorId === userId
        )
    }

    return (<View style={styles.container}>
        <Text>HIIII</Text>
        {!userId && <LoginModule/>}
        {userId &&
            <View>
                <Map markers={filterMarkersByUser()} style={styles.littleMap}/>
                <Text>{auth.currentUser.email}</Text>
                <Button title={"sign out"} onPress={() => authFunctions.signOutOfApp()}/>

            </View>
        }
    </View>)
}