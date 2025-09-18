import { LinkedList } from "./linked-list/linked-list.js";

const linkedList = new LinkedList();
linkedList.add(1);
linkedList.add(2);
linkedList.add(3);
linkedList.add(3);

linkedList.pop();
linkedList.print();

console.log(linkedList.getAt(0)); // mostra o valor do primeiro elemento
console.log(linkedList.getSize()); // mostra o tamanho da linkedList
console.log("Valor removido: ");

console.log(linkedList.removeAt(1));
console.log("Print para ver a lista depois da remocao: ");
linkedList.print();
console.log("-------------- ");
console.log(linkedList.search(3)); // mostra a posicao do valor 3 na lista (se a posicao nao existir retorna -1)
console.log(linkedList.searchLast(3)); // mostra a ultima posicao do valor 3 na lista (se a posicao nao existir retorna -1)
console.log(linkedList.toArray());
