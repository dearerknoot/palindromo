function verify() {
    const palavra = document.getElementById('in').value;
    let palavraSeparada = [];

    for (let i = 0; i < palavra.length; i++) {
        palavraSeparada[i] = palavra[i];
        console.log(palavraSeparada[i]);
    }

    let inverter = () => {
        let invert = [];
        for (let i = palavraSeparada.length - 1; i >= 0; i--) {
            invert.push(palavraSeparada[i]);
            console.log(invert);
        }
        return invert.join('');
    }

    let palavraInve = inverter();
    console.log(palavraInve);
    const resultado = document.getElementById('resultado');
    const boxPalavra = document.getElementById('palavraNormal');
    const boxPalavraI = document.getElementById('palavraInvertida');
    boxPalavra.textContent = palavra;
    boxPalavraI.textContent = palavraInve;
    if(palavra == palavraInve){
        resultado.textContent = "A palavra é um palíndromo!"
    }else{
        resultado.textContent = "A palavra não é um palíndromo!"
    }
}