// client.js
import http from "http";
import { LinkedList } from "./linked-list/linked-list.js";

const options = {
  hostname: "localhost",
  port: 3000,
  path: "/",
  method: "GET",
};

const req = http.request(options, (res) => {
  console.log("Conectado ao servidor.");
  /* 4) Crie uma lista encadeada vazia aqui */
  const listaEncadeada = new LinkedList();

  res.on("data", (chunk) => {
    /* 5) Utilize o método add para guardar cada chunk na lista encadeada */
    listaEncadeada.add(chunk.toString());
    console.log(`Dado recebido: ${chunk}\n`);
  });

  /* 10) Utilize o método getAt para mostrar o que existe nos índices 3 e 20 */
  /* 11) Utilize o método getSize para mostrar o tamanho da lista encadeada */
  /* 12) Utilize o método search para mostrar o primeiro índice da cor "verde" */
  /* 13) Utilize o método search para mostrar o último índice da cor "verde" */
  /* 14) Utilize o método removeAt para remover o elemento de índice 2 */
  /* 15) Utilize o método pop para remove o último elemento mostre o que foi removido */
  /* 16) Utilize o método toArray para mostrar a lista encadeada como um vetor */

  res.on("end", () => {
    // 10) getAt nos indices 3 e 20
    console.log("[10] Índice 3:", listaEncadeada.getAt(3));
    console.log("[10] Índice 20:", listaEncadeada.getAt(20));
    // 11) getSize
    console.log("[11] Tamanho:", listaEncadeada.getSize());
    // 12) search primeiro indice da cor verde
    console.log(
      "[12] Primeiro índice 'verde':",
      listaEncadeada.search("verde")
    );
    // 13) search último índice da cor 'verde'
    console.log(
      "[13] Último índice 'verde':",
      listaEncadeada.searchLast("verde")
    );
    // 14) removeAt índice 2
    console.log("[14] Removido índice 2:", listaEncadeada.removeAt(2));
    // 15) pop último elemento
    console.log("[15] Removido último elemento:", listaEncadeada.pop());
    // 16) toArray
    console.log("[16] Lista como vetor:", listaEncadeada.toArray());
    console.log("\nTransmissão finalizada.\n");
  });
});

req.on("error", (e) => {
  console.error(`Problema com a requisição: ${e.message}`);
});

req.end();
