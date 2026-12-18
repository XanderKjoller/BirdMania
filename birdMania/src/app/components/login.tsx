import {Button, Text, TextInput, View} from "react-native";
import {styles} from "@/app/components/styleSheet";
import {useState} from "react";
import * as auth from "@/app/CRUD/authFunctions";


export function LoginModule(){
    const [enteredEmail, setEnteredEmail] = useState("")
    const [enteredPassword, setEnteredPassword] = useState("")

    return (
        <View style={styles.loginPage}>
            <Text>Login</Text>
            <TextInput
                style={styles.textInput}
                placeholder={"email"}
                onChangeText={newText => setEnteredEmail(newText)}
                value={enteredEmail}
                autoCapitalize={"none"}
            />
            <TextInput
                style={styles.textInput}
                secureTextEntry
                placeholder={"passord"}
                onChangeText={newText => setEnteredPassword(newText)}
                value={enteredPassword}
            />
            <Button
                title='Log in'
                onPress={() => auth.login(enteredEmail, enteredPassword)}
            />
            <Button
                title='Signup'
                onPress={() => auth.signUp(enteredEmail, enteredPassword)}
            />
        </View>

    )
}