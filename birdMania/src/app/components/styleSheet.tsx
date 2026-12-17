import {StyleSheet} from 'react-native'


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#eee'
    },

    button: {
        height: 20
    },

    fullScreenView:{
        backgroundColor: "white",
        borderRadius: 12,
        padding: 12,
        alignItems: "center",
    },

    title:{
        fontSize : 20,
    },

    map: {
        height: 100,
        width: 1000,
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#eee'
    },

    littleMap: {
        height: 300,
        width: 300
    },

    textInput: {
        fontSize: 18,
        height: 60,
        width: "40%"
    },

    previewImage:{
        height: 200,
        width: 200
    }
    ,
    birdOverview:{
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#eee',
        paddingTop: 200
    }

})


export {styles}