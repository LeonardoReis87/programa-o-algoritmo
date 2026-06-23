const listaNomes = ["Ana", "Pedro", "Beatriz", "João"];
const nomes = ["Ana", "Gabriel", "Beatriz", "Kaue"]
function nomeExiste() {
  for (let i = 0; i < listaNomes.length; i++) {
    for (let j = 0; j < nomes.length; j++){
          if (listaNomes[i] === nomes[j]) {
    console.log(listaNomes[i]);
    } else {
     console.log("nao existe");
     }
    }
 }
}nomeExiste()