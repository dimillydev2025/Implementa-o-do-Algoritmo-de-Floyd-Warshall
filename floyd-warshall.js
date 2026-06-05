// Definição do valor que representa a ausência de conexão (infinito)
const INF = Infinity;

/**
 * Função que implementa o algoritmo de Floyd-Warshall
 * @param {Array<Array<number>>} matrizAdj - Matriz de adjacência do grafo
 * @returns {Array<Array<number>>} Matriz com as menores distâncias calculadas
 */
function floydWarshall(matrizAdj) {
    const numeroVertices = matrizAdj.length;
    let dist = matrizAdj.map(linha => [...linha]);

    for (let k = 0; k < numeroVertices; k++) {
        for (let i = 0; i < numeroVertices; i++) {
            for (let j = 0; j < numeroVertices; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
    return dist;
}

/**
 * Função para exibir a matriz de forma formatada
 */
function exibirMatriz(matriz, titulo) {
    console.log(`\n${titulo}`);
    const rotulos = ['A', 'B', 'C', 'D'];
    console.log(`\t${rotulos.join('\t')}`);
    for (let i = 0; i < matriz.length; i++) {
        let linhaFormatada = matriz[i].map(valor => valor === INF ? "INF" : valor);
        console.log(`${rotulos[i]}\t${linhaFormatada.join('\t')}`);
    }
}

// ---------------------- PROGRAMA PRINCIPAL ----------------------
let matrizAdjacencia = [
    [0,   3,   INF, 7],
    [8,   0,   2,   INF],
    [5,   INF, 0,   1],
    [2,   INF, INF, 0]
];

// Exibe matriz original
exibirMatriz(matrizAdjacencia, "Matriz de Adjacência Original");

// Executa algoritmo
let matrizMenoresCaminhos = floydWarshall(matrizAdjacencia);

// Exibe resultado final
console.log("\nMatriz Final - Menores Caminhos entre todos os pares:");
matrizMenoresCaminhos.forEach(linha => {
    console.log(linha.join('\t'));
});