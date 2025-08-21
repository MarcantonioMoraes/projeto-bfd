// Ctrl + k + c
//F2
const readline = require (`readline`);
const  rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

function pergunta(questao){
    return new Promise ((resolver) => {
        rl.question(questao,(resposta) =>{
            resolver(resposta)
        })
    })
}

async function perguntarNome() {
    const primeiroNome = await pergunta (`Qual seu nome? `);
    const segundoNome = await pergunta (`Qual seu ultimo nome? `);
    console.log(`Bem vindo, ${primeiroNome} ${segundoNome}!`);
    rl.close()
};
perguntarNome()