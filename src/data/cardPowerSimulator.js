const nomeCarta = "Dragão Supremo";
const ataque = 90;
const defesa = 80;
const velocidade = 70;

const bonusLendario = true;

function calcularPoderTotal(atk, def, vel, bonus) {
  let total = atk + def + vel;

  if (bonus) {
    total += 50;
  }

  return total;
}

const poderTotal = calcularPoderTotal(
  ataque,
  defesa,
  velocidade,
  bonusLendario,
);

console.log("Carta:", nomeCarta);
console.log("Poder Total:", poderTotal);
