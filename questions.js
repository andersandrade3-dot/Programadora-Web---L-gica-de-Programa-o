const GAME_DATA = [
  {
    id: 1,
    title: "Módulo 1: O Caminho do Algoritmo",
    description: "Desvende os segredos por trás das instruções que movem a tecnologia e entenda o que é uma linguagem de programação.",
    icon: "🗺️",
    theory: [
      {
        title: "O que é Lógica de Programação?",
        badge: "Fundamento",
        content: "Pense na lógica como a habilidade de estruturar seus pensamentos de forma clara para resolver um problema. Na programação, precisamos treinar nossa mente para passar instruções exatas para o computador. Sem lógica, não conseguimos construir nenhum site ou aplicativo!",
        code: `// Lógica é a base de tudo
// Ela nos ensina a pensar em passos organizados.`
      },
      {
        title: "O que é um Algoritmo?",
        badge: "Conceito Chave",
        content: "Um <strong>Algoritmo</strong> é simplesmente uma receita passo a passo para realizar uma tarefa. \n\nPor exemplo, a receita para fazer um café, trocar um pneu ou até o processo de fazer login em uma rede social são algoritmos: uma sequência finita de passos bem definidos que executamos para atingir um objetivo.",
        code: `Algoritmo: Fazer Café
1. Colocar água para ferver
2. Colocar o pó no filtro
3. Despejar a água quente
4. Servir o café pronto!`
      },
      {
        title: "Linguagem de Programação",
        badge: "Tecnologia",
        content: "Os computadores não entendem nossa língua natural. Eles precisam de uma linguagem específica. Uma <strong>Linguagem de Programação</strong> é o conjunto de regras e palavras que usamos para escrever algoritmos que o computador consegue entender e executar.\n\nNo nosso curso, usamos o <strong>Portugol</strong> (uma linguagem didática em português) para aprender os conceitos antes de ir para linguagens como JavaScript ou Python!",
        code: `programa {
  funcao inicio() {
    escreva("Olá, Mundo!")
  }
}`
      }
    ],
    challenges: [
      {
        id: "m1-c1",
        type: "quiz",
        question: "Qual das seguintes alternativas define melhor o que é um algoritmo na programação?",
        quizOptions: [
          "Uma rede social muito famosa usada para programar.",
          "Uma sequência lógica e finita de instruções para resolver um problema.",
          "O nome do processador principal de um computador moderno.",
          "Uma linguagem de programação de alto nível usada para criar robôs."
        ],
        correctAnswer: 1,
        hint: "Pense na analogia da receita de bolo: passos claros e ordenados que levam a um resultado."
      },
      {
        id: "m1-c2",
        type: "drag-drop-blocks",
        question: "Ordene os blocos abaixo para montar a estrutura básica de um programa em Portugol. Dica: as chaves com a mesma cor abrem e fecham o mesmo bloco!",
        blocks: [
          { text: "programa {", class: "brace-programa" },
          { text: "  funcao inicio() {", class: "brace-inicio" },
          { text: '    escreva("Olá, programadora!")' },
          { text: "  }", class: "brace-inicio" },
          { text: "}", class: "brace-programa" }
        ],
        correctOrder: [0, 1, 2, 3, 4],
        hint: "O programa começa abrindo o bloco do 'programa {'. Dentro dele, abrimos a 'funcao inicio() {', colocamos o comando de escrita e, em seguida, fechamos a função '  }' e depois o programa '}'."
      },
      {
        id: "m1-c3",
        type: "fill-in-the-blanks",
        question: "Complete as lacunas para que o programa exiba a mensagem 'Bem-vinda ao curso!':",
        codeSnippet: `{{1}} {\n  funcao {{2}}() {\n    {{3}}("Bem-vinda ao curso!")\n  }\n}`,
        options: ["programa", "inicio", "escreva", "cadeia", "inteiro"],
        blanks: ["programa", "inicio", "escreva"],
        hint: "Usamos a palavra 'programa' para iniciar, a função 'inicio' como porta de entrada e a instrução 'escreva' para exibir textos."
      },
      {
        id: "m1-c4",
        type: "quiz",
        question: "Qual é a principal função de uma Linguagem de Programação na informática?",
        quizOptions: [
          "Permitir que o computador se conecte à internet sem o uso de cabos.",
          "Substituir o uso do teclado e mouse por comandos de voz automáticos.",
          "Traduzir a lógica e instruções humanas para um formato que o hardware do computador consiga entender e executar.",
          "Aumentar a velocidade física e capacidade de resfriamento do processador."
        ],
        correctAnswer: 2,
        hint: "O computador trabalha internamente com zeros e uns (binário). A linguagem serve como ponte entre nossa mente e a máquina."
      },
      {
        id: "m1-c5",
        type: "drag-drop-blocks",
        question: "Ordene o passo-a-passo lógico de um algoritmo simples para calcular a média de duas notas de uma aluna:",
        blocks: [
          "Receber a primeira nota",
          "Receber a segunda nota",
          "Somar as duas notas",
          "Dividir a soma por 2",
          "Exibir a média final"
        ],
        correctOrder: [0, 1, 2, 3, 4],
        hint: "Pense na ordem lógica das coisas: você não pode somar notas que ainda não recebeu, nem dividir o resultado antes de somar!"
      }
    ]
  },
  {
    id: 2,
    title: "Módulo 2: Guardiões da Informação",
    description: "Aprenda a criar gavetas na memória do computador para guardar informações usando Variáveis e Constantes em Portugol.",
    icon: "📦",
    theory: [
      {
        title: "O que são Variáveis?",
        badge: "Armazenamento",
        content: "Imagine que as <strong>variáveis</strong> são caixas ou gavetas etiquetadas na memória do computador. Nós criamos uma gaveta, damos um nome a ela e guardamos um dado ali dentro. Esse valor pode <em>variar</em> durante a execução do programa (por isso o nome!).",
        code: `inteiro idade = 20
idade = 21 // O valor mudou! Agora a gaveta guarda 21.`
      },
      {
        title: "Tipos de Dados em Portugol",
        badge: "Classificação",
        content: "Cada gaveta (variável) só pode guardar um tipo específico de dado. Em Portugol, temos os seguintes tipos básicos:\n\n• <strong>inteiro:</strong> Números inteiros, sem decimais (ex: 5, -12, 0).\n• <strong>real:</strong> Números decimais ou com fração, usando ponto (ex: 1.75, -3.14).\n• <strong>cadeia:</strong> Textos completos ou sequências de caracteres entre aspas duplas (ex: \"Ana Paula\", \"Web\", \"IFCE\").\n• <strong>logico:</strong> Valores booleanos que assumem apenas verdadeiro ou falso.",
        code: `inteiro faltas = 3
real nota = 9.5
cadeia nome = "Mariana"
logico aprovada = verdadeiro`
      },
      {
        title: "Declaração e Atribuição",
        badge: "Regra de Sintaxe",
        content: "Para usar uma variável, primeiro devemos **declarar** (dizer o tipo e o nome) e depois **atribuir** um valor (usando o símbolo `=`). Podemos fazer tudo na mesma linha!\n\nUma **Constante** é parecida com a variável, mas seu valor **não pode ser alterado** depois de definido. Usamos a palavra `constante` antes do tipo.",
        code: `// Declaração e Atribuição juntas:
cadeia curso = "Programadora Web"

// Declarando constante:
constante real PI = 3.1415`
      }
    ],
    challenges: [
      {
        id: "m2-c1",
        type: "quiz",
        question: "Qual tipo de dados em Portugol é o mais adequado para guardar o nome de uma estudante, como 'Ana Vitória'?",
        quizOptions: [
          "inteiro",
          "real",
          "cadeia",
          "logico"
        ],
        correctAnswer: 2,
        hint: "Textos de qualquer tamanho delimitados por aspas duplas são guardados em variáveis do tipo 'cadeia'."
      },
      {
        id: "m2-c2",
        type: "fill-in-the-blanks",
        question: "Preencha as lacunas com os tipos de dados e valores adequados em Portugol:",
        codeSnippet: `{{1}} nome = "Clara"\n{{2}} mediaFinal = 8.7\ninteiro idade = {{3}}\nlogico temAcesso = {{4}}`,
        options: ["cadeia", "real", "18", "verdadeiro", "inteiro", "logico"],
        blanks: ["cadeia", "real", "18", "verdadeiro"],
        hint: "O nome é um texto (cadeia), a média é decimal (real), idade é número inteiro (sem aspas), e acesso é booleano (verdadeiro/falso)."
      },
      {
        id: "m2-c3",
        type: "drag-drop-blocks",
        question: "Ordene os blocos para declarar uma constante real chamada PI e imprimir seu valor na tela:",
        blocks: [
          "constante real PI = 3.1415",
          "escreva(PI)"
        ],
        correctOrder: [0, 1],
        hint: "Primeiro declaramos a constante e depois mandamos o computador exibir seu valor."
      },
      {
        id: "m2-c4",
        type: "quiz",
        question: "Qual é a principal diferença prática entre uma Variável e uma Constante?",
        quizOptions: [
          "A variável pode mudar de valor no decorrer do programa, enquanto a constante mantém o mesmo valor definido no início.",
          "Variáveis só aceitam números inteiros e constantes só guardam textos em cadeia.",
          "As constantes gastam mais memória RAM do computador em comparação com as variáveis.",
          "Variáveis precisam obrigatoriamente de um tipo na declaração, enquanto constantes não precisam."
        ],
        correctAnswer: 0,
        hint: "Pense na própria palavra: o valor da variável 'varia' e o valor da constante permanece 'constante'."
      },
      {
        id: "m2-c5",
        type: "fill-in-the-blanks",
        question: "Complete as lacunas para declarar uma variável inteira de faltas, atribuir o valor 3 e imprimi-la na tela:",
        codeSnippet: `{{1}} faltas\nfaltas = {{2}}\nescreva({{3}})`,
        options: ["inteiro", "3", "faltas", "real", "cadeia"],
        blanks: ["inteiro", "3", "faltas"],
        hint: "Declaramos o tipo 'inteiro', depois fazemos a atribuição com o número '3', e finalmente mandamos escrever a variável correspondente."
      }
    ]
  },
  {
    id: 3,
    title: "Módulo 3: A Força dos Operadores",
    description: "Faça cálculos, compare informações e tome decisões lógicas usando operadores aritméticos, relacionais e lógicos.",
    icon: "⚡",
    theory: [
      {
        title: "Operadores Aritméticos",
        badge: "Matemática",
        content: "Para fazer contas, usamos os operadores matemáticos básicos:\n\n• `+` (Adição), `-` (Subtração)\n• `*` (Multiplicação), `/` (Divisão)\n• `%` (Módulo - resto da divisão inteira).\n\nA ordem das operações segue a matemática: multiplicação e divisão são feitas antes de adição e subtração, a menos que se use parênteses `( )` para dar prioridade.",
        code: `real media = (8.0 + 9.0) / 2.0 // Resulta em 8.5
inteiro resto = 5 % 2 // Resto é 1`
      },
      {
        title: "Operadores Relacionais",
        badge: "Comparações",
        content: "Usados para comparar valores e tomar decisões. O resultado de uma comparação relacional é sempre `verdadeiro` ou `falso` (tipo `logico`):\n\n• `==` (Igual a)\n• `!=` (Diferente de)\n• `>` (Maior que) | `<` (Menor que)\n• `>=` (Maior ou igual) | `<=` (Menor ou igual)",
        code: `logico eMaior = 10 > 5 // verdadeiro
logico eIgual = (2 + 2) == 5 // falso`
      },
      {
        title: "Operadores Lógicos",
        badge: "Decisões Complexas",
        content: "Servem para combinar mais de uma comparação:\n\n• **e:** Retorna verdadeiro APENAS se ambas as condições forem verdadeiras.\n• **ou:** Retorna verdadeiro se pelo menos UMA das condições for verdadeira.\n• **nao:** Inverte o valor lógico (o que é verdadeiro vira falso e vice-versa).",
        code: `logico sol = verdadeiro
logico fimDeSemana = falso
logico irParaPraia = sol e fimDeSemana // falso (precisa de ambos)
logico estudar = sol ou fimDeSemana // verdadeiro`
      }
    ],
    challenges: [
      {
        id: "m3-c1",
        type: "quiz",
        question: "Qual será o valor guardado na variável 'resultado' após a execução da linha: real resultado = 10.0 + 5.0 * 2.0 ?",
        quizOptions: [
          "30.0",
          "20.0",
          "15.0",
          "25.0"
        ],
        correctAnswer: 1,
        hint: "Lembre-se da precedência de operadores: a multiplicação (*) é executada antes da adição (+)."
      },
      {
        id: "m3-c2",
        type: "fill-in-the-blanks",
        question: "Complete as expressões com os operadores relacionais e lógicos adequados para aprovar uma estudante (presença >= 75 E média >= 7.0):",
        codeSnippet: `inteiro presenca = 80\nreal media = 8.5\nlogico aprovada = (presenca {{1}} 75) {{2}} (media {{3}} 7.0)`,
        options: [">=", "e", ">=", "<=", "ou", "=="],
        blanks: [">=", "e", ">="],
        hint: "Queremos que presença seja maior ou igual (>=) a 75 E ('e') a média seja maior ou igual (>=) a 7.0."
      },
      {
        id: "m3-c3",
        type: "quiz",
        question: "Se temos 'logico chovendo = falso' e 'logico frio = verdadeiro', qual será o resultado da expressão: (nao chovendo) e frio ?",
          quizOptions: [
            "verdadeiro",
            "falso"
          ],
          correctAnswer: 0,
          hint: "'nao chovendo' inverte falso para verdadeiro. Assim, a expressão vira (verdadeiro e verdadeiro)."
      },
      {
        id: "m3-c4",
        type: "fill-in-the-blanks",
        question: "Complete as lacunas para que as duas comparações relacionais resultem em VERDADEIRO (5 é igual a 5 / 10 é diferente de 2):",
        codeSnippet: `logico eIgual = (5 {{1}} 5)\nlogico eDiferente = (10 {{2}} 2)`,
        options: ["==", "!=", "=", ">", "<"],
        blanks: ["==", "!="],
        hint: "Em Portugol, o comparador de igualdade é representado por dois caracteres de igual (==), e a diferença é representada por (!=)."
      },
      {
        id: "m3-c5",
        type: "quiz",
        question: "Qual o resultado final guardado na variável 'resultado' na expressão de resto da divisão: inteiro resultado = 7 % 3 ?",
        quizOptions: [
          "2",
          "1",
          "0",
          "3"
        ],
        correctAnswer: 1,
        hint: "O operador '%' (módulo) extrai o resto da divisão. O 3 cabe no máximo duas vezes no 7 (dando 6), sobrando 1."
      }
    ]
  }
];
