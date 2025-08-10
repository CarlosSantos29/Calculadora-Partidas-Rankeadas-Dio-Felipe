/*## Objetivo:
Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador,
depois disso retorne o resultado para uma variável, o saldo de Rankeadas deve ser feito através do calculo
(vitórias - derrotas)
Se vitórias for menor do que 10 = Ferro
Se vitórias for entre 11 e 20 = Bronze
Se vitórias for entre 21 e 50 = Prata
Se vitórias for entre 51 e 80 = Ouro
Se vitórias for entre 81 e 90 = Diamante
Se vitórias for entre 91 e 100= Lendário
Se vitórias for maior ou igual a 101 = Imortal
## Saída
Ao final deve se exibir uma mensagem:
"O Herói tem de saldo de **{saldoVitorias}** está no nível de **{nivel}**"*/

function calculoRankeada(vitoria, derrota)
{
    let saldoVitoria = vitoria - derrota;
    let nivel;

    if(saldoVitoria < 10)
    {
        nivel = "Classificação: Ferro";
    }else if(saldoVitoria >= 11 && saldoVitoria <=20)
    {
        nivel = "Classificação: Bronze";
    }else if(saldoVitoria >= 21 && saldoVitoria <= 50)
    {
        nivel = "Classificação: Prata";
    }else if(saldoVitoria >= 51 && saldoVitoria <= 80)
    {
        nivel = "Classificação: Ouro";
    }else if(saldoVitoria >= 81 && saldoVitoria <= 90)
    {
        nivel = "Classificação: Diamante.";
    }else if(saldoVitoria >= 91 && saldoVitoria <+ 100)
    {
        nivel = "Classificaçaõ: Lendario";
    }else if(saldoVitoria >= 101)
    {
        nivel = "Classificação: Imortal";
    }

    return{Classificacao: nivel, saldoVitoria: saldoVitoria};

}
    let resultado = calculoRankeada(100,45)
    console.log(`Ò heroi tem saldo de ${resultado.saldoVitoria}, e está no nível classificatório: ${resultado.Classificacao}`)