import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function Cadastrar(){

    const [nome,setNome] = useState('');
    const [quantidade,setQuantidade] = useState('');



    async function cadastro(){

        const dados = {
            nome,
            quantidade: Number(quantidade)
        };

        await fetch("http://localhost:8080/beers", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
        });
        console.log(dados);
        

        }
            



    return(
        
        <View>
            <Text>Tela de Cadastro</Text>

            <Text>Nome</Text>
            <TextInput 
            placeholder="Digite o nome da cerveja."
            value={nome}
            onChangeText={setNome}
            />

            <Text>Quantidade</Text>
            <TextInput 
            placeholder="Insira a quantidade a ser adicionada."
            value={quantidade}
            onChangeText={setQuantidade}
            keyboardType="numeric"
            />

            <TouchableOpacity onPress={cadastro}><Text>Cadastrar</Text></TouchableOpacity>
        </View>
    )
}