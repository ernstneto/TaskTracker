# Task Tracker CLI

Um gerenciador de tarefas simples para usar pelo terminal. Com ele, você pode
adicionar tarefas, consultar a lista, alterar descrições, atualizar o status e
remover tarefas.

## Requisitos

- [Node.js](https://nodejs.org/) instalado.

Confira a instalação com:

```bash
node --version
```

Não é necessário instalar dependências adicionais. Execute os comandos a seguir
no terminal, a partir da pasta do projeto.

## Como usar

A estrutura geral de um comando é:

```bash
node task-cli.js <comando> [argumentos]
```

### Comandos disponíveis

| Comando | O que faz |
| --- | --- |
| `add "descrição"` | Cria uma tarefa com status `todo`. |
| `list` | Mostra todas as tarefas. |
| `list <status>` | Mostra tarefas com o status informado: `todo`, `in-progress` ou `done`. |
| `update <id> "nova descrição"` | Altera a descrição de uma tarefa. |
| `delete <id>` | Remove uma tarefa. |
| `mark-in-progress <id>` | Marca uma tarefa como em andamento. |
| `mark-done <id>` | Marca uma tarefa como concluída. |

Use aspas em descrições com espaços para que o texto seja passado como um único
argumento.

## Demonstração

Este exemplo acompanha uma tarefa do início ao fim:

```bash
node task-cli.js add "Estudar Node.js"
```

Saída:

```text
✅ Tarefa adicionada (id: 1)
```

Consulte as tarefas:

```bash
node task-cli.js list
```

Saída:

```text
ID | Status        | Descrição
--------------------------------------------
1  | todo          | Estudar Node.js
```

Marque a tarefa como em andamento e, depois, como concluída:

```bash
node task-cli.js mark-in-progress 1
node task-cli.js mark-done 1
```

Para ver somente as tarefas concluídas:

```bash
node task-cli.js list done
```

Você também pode editar ou remover uma tarefa:

```bash
node task-cli.js update 1 "Estudar Node.js e criar um projeto"
node task-cli.js delete 1
```

Os números de ID são atribuídos automaticamente. Na sua execução, eles podem
ser diferentes dos IDs deste exemplo.

## Status das tarefas

- `todo`: tarefa pendente, status inicial de toda tarefa nova.
- `in-progress`: tarefa em andamento.
- `done`: tarefa concluída.

## Armazenamento

As tarefas são salvas no arquivo `tasks.json` na pasta atual do terminal. O
arquivo é criado quando a primeira tarefa é adicionada e mantém os dados entre
execuções do programa.

source: https://roadmap.sh/projects/task-tracker
