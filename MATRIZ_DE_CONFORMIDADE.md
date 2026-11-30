# SIGAE WEB — Matriz de conformidade com o enunciado

Legenda: **Implementado e testado** = há código e teste automatizado correspondente; **Implementado, validação manual pendente** = existe na aplicação, mas precisa ser demonstrado no navegador da equipe.

| Exigência do enunciado | Situação nesta versão | Evidência / observação |
|---|---|---|
| Escolher e justificar estrutura para busca por identificador | Implementado e testado | Hash Table com encadeamento separado e redimensionamento |
| Escolher estrutura para ordem de chegada | Implementado e testado | Lista duplamente encadeada com head/tail e índice auxiliar por ID |
| Escolher estrutura para prioridade de pacientes | Implementado e testado | Heap binário com risco, chegada e ID |
| Escolher estrutura para distribuição de médicos | Implementado e testado | Heap binário com carga, última atribuição e ID |
| Justificar alternativas descartadas | Implementado | Relatório compara array, fila FIFO, ABB, AVL, Rubro-Negra e varredura linear |
| Recepção: ID automático, nome e horário de chegada | Implementado e testado | `registerAtReception`; status inicial `AGUARDANDO_TRIAGEM` |
| Triagem separada com cinco níveis de risco | Implementado e testado | `triagePatient`; paciente só entra no heap após triagem |
| Cinco níveis de risco | Implementado | Formulário e etiquetas com as cinco classificações do enunciado |
| Risco prevalece sobre chegada; desempates por chegada e ID | Implementado e testado | Comparador `comparePatients` e testes de prioridade |
| Estados mínimos e reclassificação sem duplicação | Implementado e testado | Estados aguardando, em atendimento, concluído e cancelado |
| Cadastro/listagem/consulta de médicos com ID, nome, registro fictício e situação | Implementado e testado | Tela de médicos e validação de registro duplicado |
| Contador de consultas concluídas e última atribuição | Implementado e testado | Dados do médico e resumo por médico |
| Menor carga, desempate por tempo sem atribuição e ID | Implementado e testado | `compareDoctors` e testes de desempate |
| Médico ocupado não pode receber atendimento simultâneo | Implementado e testado | Vínculo por `activeConsultationId` e testes simultâneos |
| Somente conclusão incrementa contador | Implementado e testado | Teste de conclusão versus cancelamento |
| Sem médico disponível, paciente continua na fila | Implementado e testado | Verificação antes de remover os elementos dos heaps |
| Painel com totais por situação e disponibilidade médica | Implementado, validação manual pendente | Indicadores para aguardando, ativos, concluídos, cancelados e médicos disponíveis/ocupados/indisponíveis |
| Recepção, triagem e reclassificação | Implementado e testado; validação visual pendente | Telas separadas e testes do fluxo recepção → triagem → fila |
| Gestão de médicos | Implementado, validação manual pendente | Cadastro, consulta e alteração de disponibilidade |
| Chamada prioritária com médico e consultório atribuídos automaticamente | Implementado e testado; validação visual pendente | `dispatchAvailable`/`callNext`; painel de chamadas exibe paciente, protocolo, médico e consultório |
| Confirmação de entrada no consultório e início do cronômetro | Implementado e testado | `confirmRoomEntry`; cronômetro inicia na entrada confirmada |
| Desfazimento de chamada antes do início da consulta | Implementado e testado | `undoCall`; paciente retorna ao heap e consultório é liberado |
| Painel operacional de consultórios | Implementado, validação manual pendente | Cards de consultório livre/ocupado com paciente e médico |
| Exibição do tempo decorrido na fila | Implementado, validação manual pendente | Relógio de espera atualizado a cada segundo |
| Atendimentos simultâneos, chamada, entrada, conclusão e cancelamento | Implementado e testado | Testes com até três médicos, consultórios diferentes e início após confirmação de entrada |
| Histórico, busca por ID, lista por chegada e quantidade por médico | Implementado, validação manual pendente | Histórico geral, filtros e resumo por médico |
| Confirmação de operações críticas e mensagens de validação | Implementado, validação manual pendente | `confirm`, `prompt` e notificações |
| Aplicação executável no navegador e instruções locais | Implementado, validação manual pendente | `npm start`, `server.js` e `INICIAR-SIGAE.bat` |
| Código-fonte, README, relatório, análise de complexidade e evidências | Implementado | Arquivos entregues no projeto |
| Casos adversos: colisões, entradas em volume e atualizações | Implementado e testado parcialmente | Colisões, redimensionamento, 500 pacientes e múltiplas reclassificações; equipe deve também demonstrar uma sequência de cadastros ordenados na defesa |
| Defesa individual de cada integrante | Pendente da equipe | Cada integrante deve estudar e explicar o código; integrantes ainda precisam ser definidos |

## Itens que a equipe precisa concluir antes da entrega

1. Definir os 3 ou 4 integrantes exigidos no enunciado.
2. Cada integrante deve executar a aplicação e conseguir explicar suas decisões e seu trecho de código.
3. Fazer a validação manual no navegador do computador que será usado na apresentação.
4. Capturar evidências da execução de `npm test` e dos cenários de demonstração.
5. Confirmar com o professor se a persistência local em `localStorage` atende ao formato esperado; o enunciado exige aplicação executável no navegador, mas não especifica banco de dados central.

**Não há garantia de nota.** A matriz distingue testes automatizados de verificações que ainda dependem da demonstração e da defesa da equipe.
