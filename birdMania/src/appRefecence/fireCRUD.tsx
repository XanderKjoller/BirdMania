import {collection, addDoc, doc, deleteDoc, updateDoc} from 'firebase/firestore'
import {database, storage} from '../app/firebaseInit'
import {getDownloadURL, ref} from "firebase/storage";
import {Alert} from "react-native";


async function deleteDocument(subject: any, path: string) {
    await deleteDoc(doc(database, path, subject.id))
}

async function addDocument(object: any, path: string){
    await addDoc(collection(database, path), object)
}


async function updateDocument(oldSubject: any, path : string, subject: any) {
    await updateDoc(doc(database, path, oldSubject.id), subject)
}

async function fetchImg( message : any) {
    await getDownloadURL(ref(storage, message.img)).then((url) => {
        return url
    }).catch((error) => {
        Alert.alert("Error: " + error)
    });

}

export {updateDocument, addDocument, deleteDocument, fetchImg}