
import { useEffect, useState } from "react";
import { View, Text } from "react-native";
import Cadastrar from "./App/cadastrar";

export default function Home() {

  const [cervejas,setCervejas] = useState([]);

  useEffect(() => {
    buscarCervejas();
}, []);

  async function buscarCervejas() {
      const res = await fetch("http://localhost:8080/beers");
      const data = await res.json();

      setCervejas(data);
    }

  return(
    <View>
      <Text>Cervejaria Artesal - Arte Rubra</Text>
      <Text>As melhores cervejas da região!</Text>

      <View>
        
        <Text>Gerenciamento de Cervejas</Text>

        {cervejas.map((c,index) => (
          <Text key={index}>
            {c.nome} - {c.quantidade}
          </Text>
        ))}

      </View>

      <View>
        <Cadastrar />
      </View>

    </View>
  )
}