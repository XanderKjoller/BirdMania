import {collection, addDoc, doc, deleteDoc, updateDoc, setDoc} from 'firebase/firestore'
import {database, storage} from '../essentials/firebaseInit'
import {deleteObject, getDownloadURL, ref, uploadBytes} from "firebase/storage";


//CRUD function library

async function deleteDocument(subject: any, path: string) {
    await deleteDoc(doc(database, path, subject.id))
}

async function deletePhoto(photo: string) {
    const storageRef = ref(storage, photo)
    deleteObject(storageRef).then(() => {
    }).catch(()=>
    {
        alert("photo deletion failed")
    })
}

async function addDocument(object: any, path: string) {
    await addDoc(collection(database, path), object)
}
async function setDocument(object: any, path: string) {
    await setDoc(doc(database, path, object.id), object)
}


async function updateDocument(oldSubject: any, path: string, subject: any) {
    await updateDoc(doc(database, path, oldSubject.id), subject)
}


async function uploadImage(uri: any, path: string) {
    let imgURL: string | null

    const blob = await uriToBlob(uri)
    const storageRef = ref(storage, path)
    await uploadBytes(storageRef, blob, {contentType: "image/jpeg"})
    imgURL = await getDownloadURL(storageRef)
    return (imgURL)
}

function uriToBlob(uri: string): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest()
        xhr.onload = () => resolve(xhr.response)
        xhr.onerror = () => reject(new Error("Could not read image"))
        xhr.responseType = "blob"
        xhr.open("GET", uri, true)
        xhr.send(null)
    })
}


export {updateDocument, addDocument, deleteDocument, uploadImage, deletePhoto, setDocument}