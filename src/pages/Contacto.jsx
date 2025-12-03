import React from "react";
import { View, Text } from "react-native";

function Contacto() {
    console.log("Se pudo maricón");
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text style={{ fontSize: 18, color: "black" }}>Pantalla de Cuenta</Text>
        </View>
    );
}

export default Contacto;