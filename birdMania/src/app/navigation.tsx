import {NavigationContainer} from "@react-navigation/native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import FrontPage from "@/app/pages/frontPage";
import SpeciesOverview from "@/app/pages/speciesOverview";
import {CreateRemovePage} from "@/app/pages/superSecretDevPage";
import {BirdEditorPage} from "@/app/pages/birdEditor";
import UserPage from "@/app/pages/userPage";
import Context, {ContextProvider} from "@/app/essentials/contextProvider";
import {useContext} from "react";

const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator();

function Tabs() {
    const {adminStatus} = useContext(Context)
    console.log(adminStatus)
    return (<Tab.Navigator screenOptions={{
    }}   >
        <Tab.Screen name={"frontPage"} component={FrontPage} options={{ headerShown: false}}></Tab.Screen>
        <Tab.Screen name={"speciesPage"} component={SpeciesOverview} options={{headerShown: false}}></Tab.Screen>
        <Tab.Screen name={"userPage"} component={UserPage} options={{headerShown: false}}></Tab.Screen>
        { adminStatus && <Tab.Screen name={"devPage"} component={CreateRemovePage} options={{headerShown: false}}></Tab.Screen>}
    </Tab.Navigator>)
}

export default function Navigation() {
    return (
        <ContextProvider>
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Tabs">
                    <Stack.Screen name={"Tabs"} component={Tabs} options={{headerShown: false}}/>
                    <Stack.Screen name={"BirdEditor"} component={BirdEditorPage}/>
                </Stack.Navigator>
            </NavigationContainer>
        </ContextProvider>
    );
}