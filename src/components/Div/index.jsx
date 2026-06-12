import "./div.css";
import ChicoMoedas from "../../assets/Chicomoedas.jpg";
import CurrencyInput from 'react-currency-input-field';

// Hooks de React (Funções especiais que adicionam funcionalidades aos componentes)

// UseState (Serve para guardar e atualizar os dados na tela) É como uma variável normal que na medida que ela muda atualiza na tela
// UseEffect (Serve para executar algo quando um componente carrega ou quando um valor muda)
import { useState,useEffect } from "react";


export default function Div(){

    const [moedas, setMoedas] = useState([]); // Basicamente, criamos a lista de moedas e a função (SetMoedas) que vai preencher essa lista a partir da API. O useState, guarda e atualiza esses dados na tela.
    const [moedaOrigem, setMoedaOrigem] = useState("brl"); // Criamos a variável moeda origem que vai armazenar a moeda escolhida, a função (SetMoedaOrigem) que atualiza esse valor quando o usuário troca a opção. O useState, guarda e atualiza esses dados na tela.
    const [moedaDestino, setMoedaDestino] = useState("usd"); // Mesmo funcionamento da de cima.
    const [valor, setValor] = useState(""); // Criamos a variável valor que vai armazenar o valor a partir da função (SetValor) que vai capturar o valor.
    const [resultado, setResultado] = useState(null); // Criamos a variável resultado, chamamos a função (SetResultado) para calcula-lo. 

    // Buscando as moedas com useEffect
    useEffect(() =>{
        fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json") // Fetch (Faz a requisição da API)
        .then((res) => res.json()) // Converte a resposta para JSON
        .then((data) => { // Mostra os dados no console
            setMoedas(data); // Guarda o objeto em JSON que contém as moedas obtido na API no state
        });
    }, []); // (",[]);") roda só uma vez quando a página carrega

    //  Async significa que a função vai fazer uma operação demorada (buscar dados da API) e que precisamos esperar a resposta chegar 
    // Toda função que usa o await precisa ter o async na frente
    // Async avisa que dentro dessa função vamos ter que esperar coisas acontecerem
    async function converter() {

        // Fetch faz a requisição a API
        // ${moedaOrigem} insere o código da moeda escolhida na URL. EX: Se for Dólar, .../currencies/usd.json
        // await pausa a função até que a API responda, sem ele o código seguiria sem os dados
        // response -> Guarda a resposta crua da API
        const response = await fetch(
            `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${moedaOrigem}.json`
        );
        // Convertendo para JSON -> A resposta vem em um formato cru, O JSON() transforma ela em um objeto JavaScript que conseguimos usar.
        // Também usa um await porque a conversão leva um instante.
        const data = await response.json();
        // Data após a coversão -> {"date": "2026-06-12","usd": {"brl": 5.42, "eur": 0.92,...}}

        // Pegando a taxa de conversão 
        // [moedaOrigem] verifica qual a moeda de origem selecionada, e pega o data dessa moeda que contém todas as conversões
        // [moedaDestino] verifica qual a moeda destino selecionada, a partir dela, dentro do data da [moedaOrigem] pega a taxa da [moedaDestino]
        const taxa = data[moedaOrigem][moedaDestino];

        // O valor vem EX: 1500,00 -> o JSON não consegue multiplicar por causa da virgula
        const valorNumerico = Number(valor.replace(",", ".")); // troca vírgula por ponto



        // Calculando o resultado
        const convertido = valorNumerico * taxa;


        // Formatação do resultado
        const resultadoFormatado = convertido.toLocaleString("pt-BR", {
        minimumFractionDigits: 2, // Garante sempre 2 casas decimais
        maximumFractionDigits: 2, // No máximo 2 casas decimais
        });

        setResultado(resultadoFormatado);
        
    }

    return(
        <div className = "Box">
        
        <div className = "Conversor">
        
            <h3>Chiconversor</h3>
        
            <img src={ChicoMoedas} />
        
        
            <p>Valor a ser convertido: </p>
            <CurrencyInput 
                placeholder="0,00"
                prefix="R$"
                decimalScale={2}
                decimalSeparator=","
                groupSeparator="."
                onValueChange={(valor) => setValor(valor)} // Salvando o valor no state
            />
        
            {/* Agora que já temos a variável moedas preenchida pela API, vamos popular o select com as moedas disponíveis para conversão */}

            {/* value={moedaOrigem} => Torna o select controlado, o valor exibido sempre reflete o que está no state moedaOrigem */}
            {/* onChange => Toda vez que o usuário troca a opção ele chama a função (e) => setMoedaOrigem(e.target.value) */}
            {/* e.target.value => Pega o valor da nova opção escolhida e o setMoedaOrigem atualiza o state com esse valor (e = Evento) (Target = é o elemento HTML que disparou o evento) (value = A opção selecionada no elemento*/}
            {/* Basicamente essa função vai chamar o setMoedaOrigem que vai atualizar o useState a cada mudança que o usuário realizar. */}
            <select value={moedaOrigem} onChange={(e) => setMoedaOrigem(e.target.value)}> 
                {/* Opção Inicial, o value = "" combina com o estado inicial do useState */}
                <option value="brl">Real Brasileiro</option>
                {/* Gerando opções dinamicamente por JS invés de ter que gerar cada um na mão */}
                {/* Para rodar JS dentro do HTML no JSX precisamos colocar entre { } */}
                {/* Não da pra usar o map() direto em moedas, pois é um objeto. Object entries transforma o objeto em uma lista de pares */}
                {/* OBJETO MOEDAS -> "usd": "United States Dollar", "brl": "Brazilian Real" */}
                {/* LISTA DE PARES MOEDAS -> [
                ["usd", "United States Dollar"],
                ["brl", "Brazilian Real"]
                ]   CADA MOEDA VIROU UM PAR [CÓDIGO, NOME] DENTRO DE UMA LISTA*/}
                {/* O map() percorre cada item da lista e transforma cada um em um option. EX: Código = "usd", Nome = "United States Dolar" */}
                {Object.entries(moedas).map(([codigo, nome]) => (
                    <option key={codigo} value={codigo}> 
                        {nome}  
                    </option>
                ))}
            </select>

            <select value={moedaDestino} onChange={(e) => setMoedaDestino(e.target.value)}>
                <option value="usd">Dólar Americano</option>
                {Object.entries(moedas).map(([codigo, nome]) =>(
                    <option key={codigo} value={codigo}>
                        {nome}
                    </option>
                ))}
            </select>
            
            {/* onClick={converter} faz com que assim que o botão seja pressionado ele chama a função */}
            <button onClick={converter}>Converter</button>

            {/* Apresentação do resultado */}
            {/* se resultado existir, mostra o <p>". Antes de converter, não aparece nada; depois de converter, aparece o valor. */}
            {resultado && <p className="resultado">Conversão: {resultado} {moedaDestino.toUpperCase()}</p>}
        </div>
        
        </div>
        
    );
}