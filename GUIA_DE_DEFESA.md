# SIGAE WEB — Guia rápido para a defesa

Este guia ajuda cada integrante a explicar a implementação com as próprias palavras. Não é necessário decorar; é importante conseguir relacionar a estrutura com a operação do sistema.

## 1. Explicação de 1 minuto

“O SIGAE WEB é uma simulação acadêmica do fluxo de uma UPA. Primeiro, a recepção registra a chegada; depois, a triagem classifica o risco; então o sistema organiza a fila por prioridade e chama o paciente para um consultório, atribuindo o médico disponível com menor quantidade de consultas concluídas. Usamos uma Hash Table para busca por ID, uma Lista Duplamente Encadeada para manter a ordem de chegada e dois Heaps Binários para selecionar o paciente prioritário e o médico elegível. A aplicação foi feita com HTML, CSS e JavaScript, e os dados ficam salvos no navegador.”

## 2. Perguntas que podem aparecer

**Por que usar Hash Table para pacientes e médicos?**

Porque a consulta principal é pelo identificador. A tabela hash permite busca, inserção e remoção em O(1) médio, embora possa chegar a O(n) no pior caso se houver muitas colisões.

**Como a Hash Table trata colisões?**

Usa encadeamento separado: cada posição da tabela guarda uma lista de entradas. Quando o fator de carga passa de 0,75, a capacidade dobra e os elementos são redistribuídos.

**Por que a lista é duplamente encadeada?**

Porque precisamos preservar a ordem cronológica e também remover um nó específico sem deslocar os outros elementos. Com o índice auxiliar por ID, localizamos o nó em O(1) médio; a alteração dos ponteiros é O(1).

**Por que um Heap Binário para a fila de pacientes?**

Porque a operação mais importante é obter repetidamente o paciente de maior prioridade. A raiz é consultada em O(1), enquanto inserção e remoção custam O(log n).

**Como o sistema desempata pacientes?**

Primeiro pelo menor número de risco; depois pelo horário de chegada mais antigo; por último, pelo menor ID.

**Como o sistema escolhe o médico?**

Entre os disponíveis, escolhe quem tem menos consultas concluídas. Se empatar, escolhe quem está há mais tempo sem receber paciente; persistindo o empate, o menor ID.

**Por que existem dois heaps?**

Porque são problemas de prioridade diferentes: um ordena pacientes por risco e chegada; o outro ordena médicos por carga e última atribuição. Misturar os critérios tornaria a lógica incorreta.

**O que acontece se não houver médico disponível?**

O sistema verifica a disponibilidade antes de remover o paciente do heap. Assim, a pessoa permanece aguardando.

**Por que cancelamento não aumenta o contador?**

Porque o contador representa consultas concluídas. O cancelamento fica no histórico, mas não é contabilizado como atendimento concluído.

**Os dados são compartilhados entre computadores?**

Não nesta versão. O armazenamento é local no navegador (`localStorage`), apropriado para uma demonstração individual. Não há servidor multiusuário ou banco central.

**Como o fluxo UPA funciona na prática?**

A recepção cria um registro com estado `AGUARDANDO_TRIAGEM`. A triagem define o risco e só então o paciente entra no heap `AGUARDANDO`. Quando há médico livre, o sistema reserva o médico e o consultório e mostra a chamada no painel. A equipe confirma a entrada do paciente no consultório; nesse momento começa o cronômetro da consulta. A consulta pode ser concluída ou cancelada. Se a chamada for desfeita antes da entrada, o paciente retorna à fila e o consultório é liberado.

**O sistema define tempo máximo de espera por cor?**

Não. O enunciado define a ordem de prioridade, mas não determina prazos em minutos. O sistema não inventa tempos clínicos; chama o próximo paciente prioritário assim que existe consultório disponível.

## 3. Demonstração sugerida

1. Cadastre três médicos fictícios, cada um associado a um consultório diferente.
2. Na Recepção, registre três pacientes fictícios sem atribuir risco.
3. Na Triagem, classifique primeiro como risco 5, depois risco 2 e por último risco 1.
4. Mostre que a chamada envia risco 1 primeiro, mesmo tendo chegado depois, e exibe o consultório atribuído.
5. Confirme a entrada no consultório e mostre o início do cronômetro.
6. Desfaça uma chamada antes da entrada e demonstre o retorno à fila.
7. Ocupe os três consultórios e mostre os atendimentos simultâneos.
8. Tente encaminhar outro paciente sem médico disponível e mostre que permanece aguardando.
9. Conclua uma consulta e confira o contador do médico; cancele outra e mostre que o contador não aumenta.
10. Consulte o histórico, filtre por médico/situação/data e mostre a duração.
11. Execute `npm test` e apresente o resultado.

## 4. Cuidados na apresentação

- Use somente nomes e registros fictícios.
- Não apresente o SIGAE como sistema real de saúde.
- Não afirme que os dados sincronizam entre computadores.
- Cada integrante deve explicar pelo menos uma parte do código e saber descrever o fluxo completo.
- A equipe ainda deve ser formada por 3 ou 4 estudantes, conforme o enunciado.


### Como funciona a distribuição automática

Quando um paciente entra na fila ou um médico fica livre, o sistema executa `dispatchAvailable()`. O método chama `callNext()` em repetição enquanto existirem pacientes e médicos disponíveis. O heap seleciona primeiro o menor nível numérico de risco (1 é mais urgente), depois a chegada mais antiga e, por último, o menor ID. Se não houver médico disponível, o paciente permanece aguardando; ao liberar um médico, a fila é processada automaticamente. O cronômetro mostra o tempo decorrido de espera, sem simular prazos clínicos não definidos no enunciado.
