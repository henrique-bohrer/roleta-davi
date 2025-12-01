# Roleta de Ideias - Gael

Este é um projeto de roleta interativa para seleção aleatória de temas, baseado em categorias específicas.

## Como Usar

1. Abra o arquivo `index.html` em seu navegador web (Chrome, Firefox, Edge, etc).
2. Selecione uma das 4 categorias no menu lateral (ou superior em dispositivos móveis):
   - **Situações Mundanas**
   - **Temas 16+**
   - **Enredo / Gatilho**
   - **Complicações**
3. Clique no botão **GIRAR** no centro da roleta.
4. Após o sorteio, uma janela aparecerá com o resultado e duas opções:
   - **✅ Feito! (Manter na roleta)**: Fecha a janela e mantém o item para futuros sorteios.
   - **Excluir tema da roleta**: Remove o item sorteado da lista atual, evitando que ele caia novamente.
5. Se precisar restaurar os itens excluídos, clique em "Restaurar itens excluídos" na parte inferior do menu lateral.

## Funcionalidades

- **4 Categorias** com temas distintos.
- **Efeitos Sonoros** de "tick" ao girar e som de vitória ao parar.
- **Tema Escuro** visualmente agradável.
- **Prevenção de Duplicação**: Opção de excluir itens já sorteados.
- **Responsivo**: Funciona em computadores e celulares.

## Desenvolvimento

O projeto utiliza HTML, CSS e JavaScript puro (Vanilla JS), com TailwindCSS via CDN para estilização rápida.
Os dados dos temas estão inseridos diretamente no arquivo `script.js` na variável `initialData`.
