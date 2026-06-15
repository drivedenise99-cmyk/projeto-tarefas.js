// 📄 index.js

const { adicionarTarefa, concluirTarefa, listarTarefas } = require('./modules/tarefas');
const { tarefasPorPrioridade, gerarIdsTarefas, paginar } = require('./modules/geradores');

// 1. Populando o sistema
adicionarTarefa('Configurar banco de dados', 'alta');
adicionarTarefa('Criar rotas da API', 'alta');
adicionarTarefa('Escrever testes unitários', 'media');
adicionarTarefa('Atualizar documentação', 'baixa');
adicionarTarefa('Deploy no servidor', 'alta');
adicionarTarefa('Revisar pull requests', 'media');

// 2. Concluindo uma tarefa
concluirTarefa(1);

console.log('--- 3. Tarefas de Alta Prioridade ---');
// Buscamos a lista atual de todas as tarefas
const todasAsTarefas = listarTarefas();
// Criamos o iterador para tarefas de prioridade 'alta'
const geradorAlta = tarefasPorPrioridade(todasAsTarefas, 'alta');

for (const tarefa of geradorAlta) {
  console.log(`[ID: ${tarefa.id}] ${tarefa.titulo} (${tarefa.prioridade}) - Concluída: ${tarefa.concluida}`);
}

console.log('\n--- 4. Paginação das Tarefas (Primeiras 2 Páginas) ---');
// Definimos o tamanho da página como 3 itens
const paginasGerais = paginar(todasAsTarefas, 3);

// Imprimindo a Página 1
const pagina1 = paginasGerais.next();
console.log('Página 1:', pagina1.value);

// Imprimindo a Página 2
const pagina2 = paginasGerais.next();
console.log('Página 2:', pagina2.value);

console.log('\n--- 5. DESAFIO: Gerador de IDs Únicos ---');
const idGerador = gerarIdsTarefas('TASK');

// Gerando e imprimindo 5 IDs sequenciais
for (let i = 0; i < 5; i++) {
  console.log(idGerador.next().value);
}