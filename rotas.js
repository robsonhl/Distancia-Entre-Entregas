// Objetivo

// Criar uma função que agrupe entregas próximas:

// 🧠 Regras
// Duas entregas estão no mesmo grupo se a distância entre elas for ≤ 1 km
// Use lógica (não precisa API externa)
// Pode usar fórmula de distância (Haversine ou aproximação simples)
// 🔥 Desafios envolvidos

// Esse problema treina várias coisas importantes:

// Looping e comparação entre itens
// Estrutura de dados (arrays de arrays)
// Matemática básica (distância geográfica)
// Pensamento de agrupamento (quase um mini “cluster”)
// 💡 Dica (se travar)

// Você vai precisar de algo assim:

// Uma função calcularDistancia(lat1, lng1, lat2, lng2)
// Um controle de quais entregas já foram agrupadas
// Comparar cada entrega com as outras
// 🧩 Extra (se quiser subir o nível)
// Ordenar os grupos por proximidade do centro
// Limitar grupos a no máximo X entregas
// Gerar uma rota (tipo ordem ideal)



/* 

    Temos 4 rotas, se elas estiverem menos de 1km de distancia entre uma e outra vão pro mesmo grupo

*/

// Definições fixas





//ROTAS
const entregas = [
  { id: 1, lat: -27.5954, lng: -48.5480 },
  { id: 2, lat: -27.5960, lng: -48.5475 },
  { id: 3, lat: -27.6100, lng: -48.5500 },
  { id: 4, lat: -27.5952, lng: -48.5482 },
]; // 24 rotas possiveis



//FUNÇÃO PARA CALCULAR A DISTANCIA ENTRE AS ROTAS
function calcularDistancia(lat1, lng1, lat2, lng2){

    const toRad = dist => dist * ((Math.PI / 180));

    const lat1Rad = toRad(lat1); // transformar lat e long de decimal para radiano
    const lat2Rad = toRad(lat2);
    const lng1Rad = toRad(lng1);
    const lng2Rad = toRad(lng2);

    const quadradoSenoLatitude = Math.sin((lat2Rad - lat1Rad) / 2) ** 2
    const quadradoSenoLongitude = Math.sin((lng2Rad - lng1Rad) / 2) ** 2
    const cosenosLatitudes = Math.cos(lat1Rad) * Math.cos(lat2Rad)
    const calculo = 2 * 6371 * (Math.asin(Math.sqrt((quadradoSenoLatitude + cosenosLatitudes  * quadradoSenoLongitude))))
    
    return calculo.toFixed(2) + "km";
}






function agruparEntregas(entregas){

    for(i=0;i<entregas.length;i++){
        // console.log(entregas[i].lat);
        // console.log(entregas[i].lng);
        // entregas[0].lat <> entregas[1].lat
        
    }

}

agruparEntregas(entregas)



console.log(calcularDistancia(entregas[0].lat, entregas[0].lng, entregas[1].lat, entregas[1].lng)); // 1 e 2
console.log(calcularDistancia(entregas[1].lat,  entregas[1].lng, entregas[2].lat, entregas[2].lng)); // 2 e 3
console.log(calcularDistancia(entregas[2].lat,  entregas[2].lng, entregas[3].lat, entregas[3].lng)); // 3 e 4
console.log(calcularDistancia(entregas[0].lat,  entregas[0].lng, entregas[3].lat, entregas[3].lng)); // 1 e 4
console.log(calcularDistancia(entregas[0].lat,  entregas[0].lng, entregas[2].lat, entregas[2].lng)); // 1 e 3
console.log(calcularDistancia(entregas[1].lat,  entregas[1].lng, entregas[3].lat, entregas[3].lng)); // 2 e 4

