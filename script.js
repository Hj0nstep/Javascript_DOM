// Parte 1

console.log(document.getElementById('titulo-pagina').textContent);

console.log(document.getElementsByClassName('subtitulo')[0].textContent);

console.log(document.getElementById('modulo-1'));

console.log(document.getElementsByClassName('tarefa'));

console.log(document.getElementsByTagName('li').length);


// Parte 2

console.log(document.querySelector('#modulo-1 .tarefa'));

console.log(document.querySelector('#modulo-2 .importante'));

console.log(document.querySelector('#modulo-2 .importante .tag'));

const titulosModulos = document.querySelectorAll('.titulo-modulo');
titulosModulos.forEach(titulo => console.log(titulo.textContent));

// Parte 3

const tarefaImportante = document.querySelector('.importante');
console.log("innerText:", tarefaImportante.innerText);
console.log("textContent:", tarefaImportante.textContent);
console.log("innerHTML:", tarefaImportante.innerHTML);


const tarefasM1 = document.querySelectorAll('#modulo-1 .tarefa');
console.log("Total de tarefas no Módulo 1:", tarefasM1.length);
tarefasM1.forEach(tarefa => console.log(tarefa.textContent));


const tarefasM2 = document.querySelectorAll('#modulo-2 .tarefa');
console.log("Total de tarefas no Módulo 2:", tarefasM2.length);
tarefasM2.forEach(tarefa => console.log(tarefa.textContent));



