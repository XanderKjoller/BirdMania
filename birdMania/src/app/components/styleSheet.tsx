import {StyleSheet} from 'react-native'

const colours = {
    background: "#e9eae3",
    primary: "#d7dfc0",
    button: "#355e3b",
    betterRed: "#d42525"

}

const styles = StyleSheet.create({

    stretchButton: {
        alignSelf: "stretch",
        backgroundColor: colours.button,
        padding: 12,
        paddingTop: 9,
        alignItems: "center",
        marginTop: "auto",
    },
    stretchButtonButRed: {
        alignSelf: "stretch",
        backgroundColor: colours.betterRed,
        padding: 2,
        paddingTop: 2,
        alignItems: "center",
        marginTop: "auto",
        color: "white"
    },

    center: {
        alignItems: "center",
        justifyContent: "center"
    },

    birdEditor: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colours.background,
        gap: 10,
    },

    smallModal: {
        backgroundColor: colours.primary,
        borderRadius: 12,
        padding: 12,
        marginVertical:30,
        marginTop: 0,
        alignItems: "center",
        outlineWidth:2,
        outlineColor: "black",
        width: "90%",
        maxHeight: "70%",
        minHeight:"50%",
        paddingVertical: 20
    },
    smallModal2: {
        backgroundColor: colours.primary,
        borderRadius: 12,
        padding: 40,
        paddingBottom: 30,
        alignItems: "center",
        justifyContent: 'center',
        width: "90%",
        gap: 20,
        outlineWidth:2,
        outlineColor: "black"
    },
    smallModal3: {
        backgroundColor: colours.primary,
        borderRadius: 12,
        padding: 40,
        paddingBottom: 30,
        alignItems: "center",
        justifyContent: "space-between",
        width: "90%",
        gap: 20,
        minHeight: "60%",
        maxHeight: "70%",
    },
    littleImage: {
        width: 250,
        height: 250,
    },

    grid:{
        paddingHorizontal: 8,
    },

    gridPiece: {
        backgroundColor: colours.primary,
        padding: 10,
        margin: "1%",
        borderRadius: 12,
        width: "31%",
    },

    bigButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        backgroundColor: colours.background,
        gap: 6,
        height: 40,
    },

    userPage: {
        flex: 1,
        backgroundColor: colours.background,
        alignItems: "center",
        paddingTop: 40,
        gap: 16
    },
    loginPage: {
        flex: 1,
        backgroundColor: colours.background,
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 40,
        gap: 16
    },


    userCard: {
        alignSelf: "stretch",
        backgroundColor: colours.primary,
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 12,
        gap: 12,
        alignItems: "center"
    },


    userMap: {
        alignSelf: "stretch",
        height: 300,
        borderRadius: 12,
        overflow: "hidden"
    },

    bigText: {
        fontSize: 33,
        paddingVertical: 20,
        paddingTop: 5
    },

    smallertext:{
        fontSize: 25,
        paddingVertical: 20,
        paddingTop: 10
    },

    backdrop: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0)"
    },

    buttonText: {
        color: "white",
        fontSize: 18,
    },

    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-end',
        backgroundColor: colours.background,
    },
    container2: {
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        backgroundColor: colours.background
    },

    tabNav: {
        backgroundColor: colours.primary
    },

    button: {
        height: 20
    },

    fullScreenView: {
        backgroundColor: colours.background,
        borderRadius: 12,
        padding: 12,
        alignItems: "center",
    },

    title: {
        fontSize: 20,
    },

    fullMap: {
        flex: 1,
        alignSelf: "stretch",
    },

    littleMap: {
        height: "80%",
        width: "190%",
        margin:20,
    },

    textInput: {
        fontSize: 18,
        minHeight: 40,
        width: 300,
        margin: 5,
        backgroundColor: "white",
        outlineColor: "black",
        outlineWidth: 1,
        outlineStyle: 'solid',
    },

    previewImage: {
        height: 200,
        width: 200,
        borderRadius: 5,
    }
    ,
    birdOverview: {
        flex: 1,
        alignItems: "center",
        backgroundColor: colours.background,
        paddingTop: 40
    }

})


export {styles, colours}