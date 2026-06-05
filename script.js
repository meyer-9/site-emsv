// Array que define a ordem exata das aulas para o botão "Próxima Aula"
const ordemAulas = [
    'variaveis', 'escreva', 'leia', 'se', 
    'operadores_aritmeticos', 'operadores_relacionais', 
    'operadores_logicos', 'escolha_caso', 'enquanto', 'faca_enquanto', 'para', 'vetores'
];

// Variável global para rastrear qual aula está aberta no momento
let aulaAtualId = '';

// Banco de dados dinâmico unificado com o conteúdo profissional das 12 lições
const conteudoDasAulas = {
    variaveis: `
        <h1>1. Variáveis e Tipos de Dados</h1>
        <div class="teoria-container">
            <p>Imagine a memória do computador como um grande armário cheio de gavetas etiquetadas. Cada uma dessas gavetas é uma <strong>variável</strong>: um espaço reservado para guardar uma informação que o seu programa vai usar mais tarde. No Portugol, essas gavetas são rígidas; você precisa definir exatamente o que vai colocar dentro delas antes de guardar qualquer coisa. Se você disser que a gaveta armazena números, nunca poderá colocar um texto dentro dela.</p>
            <p>Para criar uma variável, nós definimos o <strong>tipo de dado</strong> primeiro e depois escolhemos um <strong>nome</strong> para ela. Existem cinco tipos fundamentais que cobrem qualquer necessidade dentro de um algoritmo: o tipo <code>inteiro</code> armazena números que não possuem casas decimais (positivos ou negativos); o tipo <code>real</code> serve para números fracionados, como notas, preços e pesos; o tipo <code>cadeia</code> guarda sequências de letras, símbolos e frases inteiras; o tipo <code>caracter</code> aceita somente uma única letra ou símbolo isolado; e o tipo <code>logico</code> armazena apenas duas opções fixas: verdadeiro ou falso.</p>
        </div>

        <h3>Exemplo 1: Declaração e Inicialização</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">cadeia</span>  nomeAluno      = <span class="laranja">"Sebastião Silva"</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> idade          = 17<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">real</span>    altura         = 1.75<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">caracter</span> codigoTurma    = <span class="laranja">'B'</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">logico</span>  matriculaAtiva = <span class="rosa">verdadeiro</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>

        <h3>Exemplo 2: Atribuição Tardia</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">cadeia</span>  nomeDoJogo<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> pontuacaoMaxima<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nomeDoJogo      = <span class="laranja">"Invincible: Guarding the Globe"</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;pontuacaoMaxima = 4850<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    escreva: `
        <h1>2. Comando Escreva</h1>
        <div class="teoria-container">
            <p>O computador processa milhares de dados por segundo internamente, mas nada disso adianta se ele não conseguir conversar com quem está usando o sistema. O comando <code>escreva</code> serve exatamente para isso: ele projeta e exibe informações na tela do usuário, funcionando como a "voz" do seu programa.</p>
            <p>Podemos usar esse comando para exibir mensagens fixas, valores armazenados dentro de variáveis ou os dois juntos na mesma frase. Quando queremos misturar um texto fixo com o valor de uma variável, fazemos um processo chamado <strong>concatenação</strong>, separando cada elemento com uma <strong>vírgula (,)</strong>. Além disso, os textos exibidos em sequência costumam ficar grudados na tela; para evitar isso e pular para a linha de baixo de forma organizada, inserimos o caractere especial de escape <code>\\\\n</code> diretamente dentro do texto.</p>
        </div>

        <h3>Exemplo 1: Exibição de Textos e Quebras de Linha</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Bem-vindo ao Sistema de Ensino!\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Esta linha aparece separada abaixo.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>

        <h3>Exemplo 2: Concatenação de Elementos</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">cadeia</span>  desenvolvedor = <span class="laranja">"Victor"</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> horasCodigo   = 12<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"O aluno "</span>, desenvolvedor, <span class="laranja">" programou por "</span>, horasCodigo, <span class="laranja">" horas hoje.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    leia: `
        <h1>3. Comando Leia</h1>
        <div class="teoria-container">
            <p>Se o comando escreva representa a voz do programa, o comando <code>leia</code> atua como os "ouvidos" dele. Ele interrompe temporariamente a execução do algoritmo, deixa o cursor piscando e aguarda pacientemente que o usuário digite alguma informação pelo teclado e pressione a tecla Enter. Assim que o usuário confirma a digitação, o comando pega esse valor e o guarda imediatamente dentro da variável indicada.</p>
            <p>Uma boa prática essencial de programação é nunca colocar um comando <code>leia</code> isolado no código. O computador não avisa sozinho o que ele quer receber. Portanto, coloque sempre um comando <code>escreva</code> logo antes do <code>leia</code>, funcionando como um aviso ou pergunta, orientando quem está usando o sistema sobre o que deve ser inserido naquele exato momento.</p>
        </div>

        <h3>Exemplo 1: Entrada de Dados Básica</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">cadeia</span> nomeUsuario<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Por favor, digite o seu nome: "</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">leia</span>(nomeUsuario)<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Olá, "</span>, nomeUsuario, <span class="laranja">"! Cadastro efetuado.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    se: `
        <h1>4. Estruturas Condicionais (Se e Senão)</h1>
        <div class="teoria-container">
            <p>Até agora, os seus programas funcionavam como uma linha reta, executando comando por comando até o fim. Mas, no mundo real, os sistemas precisam tomar decisões baseadas em situações que mudam a todo momento. Para isso, usamos as estruturas condicionais <code>se</code> e <code>senao</code>. Elas funcionam como um desvio ou uma bifurcação em uma estrada: o programa faz um teste e, dependendo do resultado, escolhe qual caminho vai seguir.</p>
            <p>O comando <code>se</code> realiza um teste lógico. Se esse teste resultar em <strong>verdadeiro</strong>, o computador entra nas chaves deste bloco e executa as instruções ali de dentro. Caso o teste resulte em <strong>falso</strong>, o computador ignora completamente esse bloco. É aí que entra o comando <code>senao</code>: ele serve para definir o caminho alternativo, ou seja, o que o programa deve fazer obrigatoriamente se a condição do <code>se</code> não for atendida.</p>
        </div>

        <h3>Exemplo 1: Condicional Composta (Tomada de Decisão)</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> idadeUsuario = 16<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">se</span> (idadeUsuario >= 18)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Acesso permitido ao sistema.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">senao</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Acesso negado. Apenas para maiores de 18 anos.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>

        <h3>Exemplo 2: Condicionais Encadeadas (Múltiplas Opções)</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">real</span> notaFinal = 6.5<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">se</span> (notaFinal >= 7.0)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Aluno aprovado por mérito!\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">senao se</span> (notaFinal >= 5.0)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Aluno em recuperação.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">senao</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Aluno reprovado.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    operadores_aritmeticos: `
        <h1>5. Operadores Aritméticos</h1>
        <div class="teoria-container">
            <p>Para criar qualquer sistema útil, desde caixas eletrônicos até pontuações de jogos, o seu programa precisa saber calcular. Os operadores aritméticos são os símbolos matemáticos que usamos dentro do código para realizar operações numéricas básicas sobre variáveis e valores de tipo inteiro ou real.</p>
            <p>Além dos quatro operadores fundamentais e conhecidos por todos — a soma (<code>+</code>), a subtração (<code>-</code>), a multiplicação (<code>*</code>) e a divisão (<code>/</code>) —, existe um operador especial muito poderoso chamado <strong>módulo</strong>, representado pelo símbolo de porcentagem (<code>%</code>). O módulo não calcula uma porcentagem; a função dele é realizar uma divisão inteira entre dois números e retornar estritamente o <strong>resto</strong> que sobrou dessa conta. Ele é muito utilizado na lógica de programação para identificar se um número é múltiplo de outro ou para descobrir se um valor é par ou ímpar.</p>
        </div>

        <h3>Exemplo 1: Operações Básicas e Precedência</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">real</span> precoProduto = 100.0<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">real</span> valorDesconto = 15.0<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">real</span> precoFinal<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;precoFinal = precoProduto - valorDesconto<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"O valor com desconto é: "</span>, precoFinal, <span class="laranja">" kz\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>

        <h3>Exemplo 2: O Operador de Módulo (%)</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> numeroAnalisar = 15<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> restoCalculado<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;restoCalculado = numeroAnalisar % 2<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">se</span> (restoCalculado == 0)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"O número analisado é PAR.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">senao</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"O número analisado é ÍMPAR.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    operadores_relacionais: `
        <h1>6. Operadores Relacionais</h1>
        <div class="teoria-container">
            <p>Os operadores relacionais servem para fazer confrontos e comparações diretas entre dois valores ou variáveis dentro do algoritmo. O resultado de qualquer comparação relacional é puramente binário: ou o teste é totalmente <strong>verdadeiro</strong> ou ele é totalmente <strong>falso</strong>. Esses operadores são o coração dos testes lógicos que colocamos dentro do comando <code>se</code>.</p>
            <p>No Portugol, nós temos seis operadores relacionais oficiais para cobrir qualquer tipo de comparação. São eles: o operador de igualdade (<code>==</code>), que testa se dois valores são idênticos; o operador de diferença (<code>!=</code>), que valida se os elementos não são iguais; e os operadores de grandeza física, que são o maior que (<code>&gt;</code>), menor que (<code>&lt;</code>), maior ou igual a (<code>&gt;=</code>) e menor ou igual a (<code>&lt;=</code>).</p>
        </div>

        <h3>Exemplo 1: Verificando Igualdade e Diferença</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">cadeia</span> senhaCorreta  = <span class="laranja">"admin123"</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">cadeia</span> senhaDigitada = <span class="laranja">"admin123"</span><br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">se</span> (senhaDigitada == senhaCorreta)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Senha idêntica. Login liberado.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">senao</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Senha incorreta. Tente novamente.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>

        <h3>Exemplo 2: Testes de Grandezas com Valores</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">real</span> limiteCredito = 500.0<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">real</span> valorCompra   = 550.0<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">se</span> (valorCompra > limiteCredito)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Compra recusada. Saldo insuficiente.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    operadores_logicos: `
        <h1>7. Operadores Lógicos</h1>
        <div class="teoria-container">
            <p>Até agora, você aprendeu a fazer apenas um teste por vez usando os operadores relacionais. Mas, em programas profissionais, muitas decisões dependem de várias condições acontecendo ao mesmo tempo. Para unir esses testes em uma única frase condicional, nós usamos os operadores lógicos: <code>e</code>, <code>ou</code> e <code>nao</code>.</p>
            <p>O operador <code>e</code> é extremamente exigente: ele obriga que <strong>todas</strong> as condições testadas sejam verdadeiras para que o bloco inteiro seja executado. Se apenas uma falhar, tudo é cancelado. Já o operador <code>ou</code> é mais flexível: basta que <strong>pelo menos uma</strong> das condições seja verdadeira para liberar o acesso. Por fim, o operador <code>nao</code> funciona como um inversor de estados: se algo for verdadeiro, ele transforma em falso, e vice-versa, invertendo o resultado lógico natural.</p>
        </div>

        <h3>Exemplo 1: Uso do Operador Lógico 'E'</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> idadeAluno     = 17<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">logico</span>  autorizacaoPais = <span class="rosa">verdadeiro</span><br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">se</span> (idadeAluno >= 16 <span class="azul">e</span> autorizacaoPais == <span class="rosa">verdadeiro</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Matrícula no curso liberada com sucesso.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">senao</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Requisitos mínimos de acesso não atendidos.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>

        <h3>Exemplo 2: Uso do Operador Lógico 'OU'</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">real</span>    saldoConta   = 1200.0<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">logico</span>  cartaoCredito = <span class="rosa">falso</span><br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">se</span> (saldoConta >= 1500.0 <span class="azul">ou</span> cartaoCredito == <span class="rosa">verdadeiro</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Pagamento aprovado da sua hospedagem.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">senao</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Transação recusada por falta de fundos.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    escolha_caso: `
        <h1>8. Estrutura de Seleção Múltipla (Escolha Caso)</h1>
        <div class="teoria-container">
            <p>Quando criamos menus ou sistemas com muitas opções (como os setores de um atendimento telefônico ou as opções de um jogo), usar vários comandos <code>se</code> e <code>senao</code> seguidos deixa o código poluído, feio e difícil de ler. Para organizar esse cenário com maestria, o Portugol oferece a estrutura <code>escolha</code> e <code>caso</code>.</p>
            <p>Essa estrutura funciona como um grande seletor de canais: você passa uma única variável para o comando <code>escolha</code> e ele testa o valor dela de forma direta contra cada <code>caso</code> listado abaixo. Ao encontrar o caso idêntico, ele executa as linhas correspondentes. É obrigatório encerrar cada caso com a palavra-chave <code>pare</code> para que o computador saiba que deve sair dali e não rodar os comandos de baixo. Além disso, usamos o bloco <code>caso contrario</code> para capturar qualquer opção inválida digitada pelo usuário.</p>
        </div>

        <h3>Exemplo 1: Menu de Opções Dinâmico</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> opcaoMenu = 2<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">escolha</span> (opcaoMenu)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">caso</span> 1:<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Carregando seu perfil de estudante...\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">pare</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">caso</span> 2:<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Abrindo o painel do editor de código...\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">pare</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">caso contrario</span>:<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Opção inválida. Escolha 1 ou 2.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    enquanto: `
        <h1>9. Laço de Repetição (Enquanto)</h1>
        <div class="teoria-container">
            <p>Escrever as mesmas linhas de código várias vezes seguidas é um desperdício de tempo e energia. Para fazer o computador repetir tarefas automaticamente, usamos as estruturas de repetição, também conhecidas como laços ou loops. A primeira delas é o laço <code>enquanto</code>.</p>
            <p>O <code>enquanto</code> funciona de forma simples: antes de rodar o código de dentro dele, o computador faz uma pergunta lógica. Se a resposta for <strong>verdadeira</strong>, ele entra no bloco, executa os comandos e, ao chegar no fim, volta para o topo e faz a pergunta novamente. Essa repetição continua infinitamente até que a resposta se torne <strong>falsa</strong>. Por causa disso, é obrigatório criar um mecanismo de controle dentro do bloco — geralmente alterando o valor de uma variável contadora —, caso contrário, seu programa entrará em um loop infinito e travará.</p>
        </div>

        <h3>Exemplo 1: Contador Crescente Simples</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> contador = 1<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">enquanto</span> (contador <= 5)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Número atual do ciclo: "</span>, contador, <span class="laranja">"\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;contador = contador + 1<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    faca_enquanto: `
        <h1>10. Laço de Repetição (Faça Enquanto)</h1>
        <div class="teoria-container">
            <p>O laço <code>faca ... enquanto</code> é um irmão muito próximo do laço enquanto tradicional, mas com uma diferença crucial na ordem das coisas: ele primeiro executa o bloco de comandos e só depois faz o teste lógico para saber se deve continuar repetindo.</p>
            <p>Isso significa que, enquanto o laço enquanto tradicional pode não rodar nenhuma vez se a condição começar como falsa, o laço <code>faca ... enquanto</code> garante que o código de dentro dele seja executado <strong>pelo menos uma vez</strong>, independentemente da condição. Ele é perfeito para situações em que você precisa exibir um menu ou pedir uma senha para o usuário primeiro, para só depois testar se o que ele digitou está correto ou se ele deseja sair do programa.</p>
        </div>

        <h3>Exemplo 1: Validação de Entrada Obrigatória</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> codigoAcesso<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">faca</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Digite o código de administrador (99) para sair: "</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">leia</span>(codigoAcesso)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;} <span class="rosa">enquanto</span> (codigoAcesso != 99)<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Código correto recebido. Encerrando sistema.\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    para: `
        <h1>11. Laço de Repetição (Para)</h1>
        <div class="teoria-container">
            <p>Quando você usa o laço enquanto, precisa criar uma variable contadora antes, criar um teste lógico no topo e lembrar de somar 1 nessa variável no final do bloco. Esquecer qualquer um desses passos cria bugs ou loops infinitos. Para evitar essa dor de cabeça quando já sabemos exatamente quantas vezes o laço deve se repetir, usamos os comandos do laço <code>para</code>.</p>
            <p>O laço <code>para</code> condensa todo o controle da repetição em uma única linha, dividida em três partes separadas por ponto e vírgula (<code>;</code>): a <strong>inicialização</strong>, onde criamos ou definimos o valor inicial do nosso contador; a <strong>condição de parada</strong>, que determina até onde o laço vai rodar; e o <strong>incremento</strong>, que define como o contador vai avançar (geralmente de 1 em 1) a cada ciclo concluído. É a estrutura mais limpa e elegante para contagens e navegação de estruturas de dados.</p>
        </div>

        <h3>Exemplo 1: Contagem Determinada e Limpa</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">inteiro</span> indice<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="rosa">para</span> (indice = 1; indice <= 4; indice++)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"Ciclo automático número: "</span>, indice, <span class="laranja">"\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="proximaAula()">Próxima Aula</button>
    `,
    vetores: `
        <h1>12. Introdução a Vetores (Arrays)</h1>
        <div class="teoria-container">
            <p>Imagine que você precisa guardar o nome de 50 alunos de uma turma. Criar 50 variáveis diferentes (como nome1, nome2, nome3...) deixaria seu programa gigantesco e impossível de gerenciar. Para resolver esse problema com maestria, a programação utiliza os <strong>vetores</strong> (também conhecidos como arrays ou arranjos).</p>
            <p>Um vetor é uma variável especial capaz de guardar vários valores do mesmo tipo de uma única vez, dividida internamente em compartimentos enumerados chamados <strong>índices</strong>. No Portugol, a contagem desses índices começa obrigatoriamente no **zero (0)**. Portanto, se você criar um vetor de tamanho 4, os espaços disponíveis para armazenar dados serão os índices 0, 1, 2 e 3. Para acessar ou alterar o dado de uma posição específica, basta escrever o nome do vetor acompanhado do índice desejado entre colchetes (<code>[ ]</code>).</p>
        </div>

        <h3>Exemplo 1: Armazenamento e Acesso por Índices</h3>
        <div class="codigo">
            <span class="rosa">programa</span><br>
            {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">funcao</span> <span class="verde">inicio</span>()<br>
            &nbsp;&nbsp;&nbsp;&nbsp;{<br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="azul">cadeia</span> linguagens[3]<br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;linguagens[0] = <span class="laranja">"Portugol"</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;linguagens[1] = <span class="laranja">"HTML/CSS"</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;linguagens[2] = <span class="laranja">"JavaScript"</span><br><br>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="amarelo">escreva</span>(<span class="laranja">"A primeira aula do curso aborda: "</span>, linguagens[0], <span class="laranja">"\\\\n"</span>)<br>
            &nbsp;&nbsp;&nbsp;&nbsp;}<br>
            }
        </div>
        <button class="btn-proximo" onclick="fecharAula()">Concluir Curso! 🎉</button>
    `
};

// FUNÇÃO PRINCIPAL: Chamada pelos cards do HTML para injetar o conteúdo
function mostrarAula(nome) {
    const overlay = document.getElementById("paginaAula");
    const conteudo = document.getElementById("conteudoAula");
    
    if (conteudoDasAulas[nome]) {
        aulaAtualId = nome;
        conteudo.innerHTML = conteudoDasAulas[nome];
        overlay.classList.add("abrir");
        
        // CORREÇÃO: Faz o próprio painel da aula rolar para o topo instantaneamente
        overlay.scrollTop = 0; 
    }
}

// FUNÇÃO PARA FECHAR O MODAL/OVERLAY
function fecharAula() {
    const overlay = document.getElementById("paginaAula");
    overlay.classList.remove("abrir");
}

// FUNÇÃO PRINCIPAL: Chamada pelos cards do HTML para injetar o conteúdo
function mostrarAula(nome) {
    const overlay = document.getElementById("paginaAula");
    const conteudo = document.getElementById("conteudoAula");
    
    if (conteudoDasAulas[nome]) {
        aulaAtualId = nome;
        conteudo.innerHTML = conteudoDasAulas[nome];
        overlay.classList.add("abrir");
        
        // CORREÇÃO DA ROLAGEM: Joga o painel para o topo
        overlay.scrollTop = 0; 

        // AJUSTE DO BOTÃO NA ÚLTIMA AULA: Se for a aula de vetores, muda o texto do botão
        const btnProximo = document.querySelector(".btn-proximo");
        if (btnProximo) {
            const indiceAtual = ordemAulas.indexOf(nome);
            if (indiceAtual === ordemAulas.length - 1) {
                btnProximo.innerText = "Finalizar Curso";
            } else {
                btnProximo.innerText = "Próxima Aula";
            }
        }
    }
}

// FUNÇÃO PARA FECHAR O MODAL/OVERLAY
function fecharAula() {
    const overlay = document.getElementById("paginaAula");
    overlay.classList.remove("abrir");
}

// FUNÇÃO DO BOTÃO "PRÓXIMA AULA" (Navegação Dinâmica)
function proximaAula() {
    const indiceAtual = ordemAulas.indexOf(aulaAtualId);
    
    // Se NÃO for a última aula, avança normalmente
    if (indiceAtual !== -1 && indiceAtual < ordemAulas.length - 1) {
        const proximoId = ordemAulas[indiceAtual + 1];
        mostrarAula(proximoId);
    } else {
        // Se FOR a última aula (Vetores), solta o balão de Parabéns!
        alert("🎉 PARABÉNS! 🎉\n\nVocê concluiu com sucesso todos os módulos do curso Aprenda Portugol! Sua base em lógica de programação está sólida e você está pronto para os próximos passos!");
        fecharAula();
    }
}