function tiri_dado_Game(tiri) {
    let player1 = 0;
    let player2 = 0;
    
    for (let i = 0; i < tiri; i++) {
        let player1_roll = Math.floor(Math.random()* 6) + 1;
        let player2_roll = Math.floor(Math.random()* 6) + 1;

    player1 += player1_roll;
    player2 += player2_roll;
    }

    if (player1 > player2) {
        return 'Player 1 ha vinto con un punteggio di ' + player1;
    }else if (player2 > player1) {
        return 'Player 2 ha vinto con un punteggio di ' + player2;
    }else {
        return 'Pareggio con un punteggio di ' + player1;

    }
    


}
 let tiri = Number(prompt('Inserisci il numero di tiri da effettuare:'))
    let risultato = tiri_dado_Game(tiri);
    console.log(risultato);