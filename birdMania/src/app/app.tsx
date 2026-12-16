import {NavigationContainer} from "@react-navigation/native";
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import NoteBook from "../appRefecence/noteBook";
import NoteDetailPage from "../appRefecence/noteDetailPage";


const Stack = createNativeStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="NoteBook">
                <Stack.Screen
                    name="NoteBook"
                    component={NoteBook}/>
                <Stack.Screen
                    name="NoteDetailPage"
                    component={NoteDetailPage}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
}