import {Button, FlatList, Image, Pressable, Text, TextInput, View} from "react-native";
import {useEffect, useState} from "react";
import {collection} from "firebase/firestore";
import {database} from "@/app/firebaseInit";
import {useCollection} from "react-firebase-hooks/firestore"
import {addDocument, updateDocument, deleteDocument} from "@/appRefecence/fireCRUD";

export default function NoteBook({navigation, route}: any) {
    const [text, setText] = useState("")
    const [values] = useCollection(collection(database, "Notes"))
    const DBNotes = values?.docs.map((doc) => ({...doc.data(), id: doc.id}));


    async function noteButton() {
        if (text != "") {
            await addDocument({contents: text, likes: 0}, "Notes")
            setText("")
        }
    }

    function toDetails(item: { key: number, contents: string }) {
        navigation.navigate("NoteDetailPage", {message: item})
    }

    async function deleteNote(subject: any) {
        await deleteDocument(subject, "Notes")
    }

    function trimString(input: String) {
        return input.substring(0, 25)
    }

    return (
        <View>
            <FlatList
                data={DBNotes}
                keyExtractor={item => item.id}
                renderItem={({item}: any) =>
                    <View>
                        <Pressable onPress={() => toDetails(item)}>
                            <Text>{trimString(item.contents)}</Text>
                            <Text>{typeof item.likes === "number" ? item.likes : 0} likes</Text>
                            {item.img && <Image source={{uri: item.img}} style={{width: 100, height: 100}}/>}
                        </Pressable>
                        <Button title={"delete"} onPress={() => deleteNote(item)}/>
                    </View>
                }
            />
            <TextInput
                value={text}
                onChangeText={text => setText(text)}
                placeholder={"write a message"}
            />
            <Button title="add note" onPress={noteButton}></Button>
        </View>)
}