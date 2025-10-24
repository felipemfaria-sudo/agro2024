import { SafeAreaView, StyleSheet, Text, View, FlatList } from "react-native";

import { useState, useCallback } from "react";

import { useFocusEffect } from "@react-navigation/native";

import { supabase } from "../../src/supabaseClient";

export default function consultarusuario(){

    type usuario = {
        id: number;
        usuario: string;
        senha: string;
    }

    const[usuario, setusuario] = useState<usuario[]>([]);
    const[carregar, setCarregar] = useState(true);

    const carregarusuario = async () =>{
        setCarregar(true);
        const { data, error } = await supabase
            .from("usuario")
            .select("*")
            .order("id", { ascending: false });

        if(error){
            console.error("Erro ao consultar dados: ", error.message);
        }else{
            setusuario(data || []);
        }
        
        setCarregar(false);
    };

    useFocusEffect(useCallback(()=>{carregarusuario();},[]));

    const gerarItem = ({ item }:{ item: usuario})=>(
        <View>
            <Text>{ item.usuario }</Text>
            <Text>{ item.senha }</Text>
        </View>
    );

    return(
        <SafeAreaView style={styles.container}>
            {
                carregar ? (
                    <Text>Carregando dados...</Text>
                ) : usuario.length === 0 ? (
                    <Text>Nenhum usuario encontrado</Text>
                ) : (
                    <FlatList
                        data={usuario}
                        renderItem={gerarItem}
                    />
                )
            }
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding: 25,
        backgroundColor: "#fff",
    }
})