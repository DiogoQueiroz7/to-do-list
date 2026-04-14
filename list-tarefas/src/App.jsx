import { useState } from 'react';

function ItemTarefa ({ tarefa, aoConcluir, aoExcluir}) { 
  return (
    <li style={{marginBottom: '10px', listStyle: 'none'}}> 
      <span style={{
        textDecoration: tarefa.concluida ? 'line-through' : 'none',
        marginRight: '10px',
        fontSize: '18px'
      }}>
        {tarefa.texto}
      </span>

      <button onClick={() => aoConcluir(tarefa.id)} style={{ marginRight: '5px' }}>
        {tarefa.concluida ? 'Desmarcar' : 'Concluir'}
      </button> 
      <button onClick={() => aoExcluir(tarefa.id)}>Excluir</button>

    </li>
  );
}
    
export default function App() {
  const [textoTarefa, setTextoTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);

  function addTarefas(e) {
    e.preventDefault();
    if (textoTarefa === '') return; 
    const novaTarefa = {
      id: Date.now(),
      texto: textoTarefa,
      concluida: false,
    };
    setTarefas([...tarefas, novaTarefa]); ///pra 'copiar' as antriores e adicinoar as novas
    setTextoTarefa('');
    }

  function concluirTarefa(id){
    const tarefasAtualizadas = tarefas.map((tarefa) => {
      if (tarefa.id === id) {
        return {...tarefa, concluida: !tarefa.concluida};
      }
      return tarefa;
    });
    setTarefas(tarefasAtualizadas);
    }
  
  function excluirTarefa(id) {
    const tarefasRestantes = tarefas.filter((tarefa) => tarefa.id !== id); ///filter para criar uma nova lista apenas com as tarefas que NÃO têm o ID clicado.
    setTarefas(tarefasRestantes);
  }
  
  return (
    <div style ={{padding: '20px'}}>
    <h1>Lista de Tarefas</h1>

    <form onSubmit={addTarefas}>
      <input
        type="text"
        placeholder="Digite O que precisa fazer..."
        value={textoTarefa}
        onChange={(e) => setTextoTarefa(e.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
    <ul style={{ marginTop: '20px' }}> 
      {tarefas.map((tarefa) => ( ///o map aqui vai estar servindo para percorrer a litsa e 'adicionar o <li> em todos os itenms, o react vai garantir que ue cada item temha uma chave unica
        <ItemTarefa 
          key={tarefa.id} 
          tarefa={tarefa} 
          aoConcluir={concluirTarefa} 
          aoExcluir={excluirTarefa} 
        />
      ))}
    </ul>
  </div>
  );
}