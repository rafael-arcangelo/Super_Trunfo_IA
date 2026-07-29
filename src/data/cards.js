import dragao from "../assets/cards/dragao.png";
import fenix from "../assets/cards/fenix.png";
import golem from "../assets/cards/golem.png";
import kraken from "../assets/cards/kraken.png";
import tigre from "../assets/cards/tigre.png";
import lobo from "../assets/cards/lobo.png";
import guardiao from "../assets/cards/guardiao.png";
import hidra from "../assets/cards/hidra.png";

export const cards = [
  {
    id: 1,
    nome: "Dragão Supremo",
    categoria: "Lendário",
    descricao: "Uma criatura antiga com poder devastador.",
    ataque: 90,
    defesa: 80,
    velocidade: 70,
    destaque: true,
    imagem: dragao,
  },
  {
    id: 2,
    nome: "Fênix de Fogo",
    categoria: "Lendário",
    descricao: "Renasce das cinzas com força total.",
    ataque: 85,
    defesa: 60,
    velocidade: 95,
    destaque: true,
    imagem: fenix,
  },
  {
    id: 3,
    nome: "Golem Gigante",
    categoria: "Tanque",
    descricao: "Defesa quase impenetrável.",
    ataque: 60,
    defesa: 95,
    velocidade: 40,
    destaque: false,
    imagem: golem,
  },
  {
    id: 4,
    nome: "Kraken Abissal",
    categoria: "Lendário",
    descricao: "Domina as profundezas do oceano.",
    ataque: 88,
    defesa: 75,
    velocidade: 65,
    destaque: true,
    imagem: kraken,
  },
  {
    id: 5,
    nome: "Tigre Sombrio",
    categoria: "Fera",
    descricao: "Caçador rápido e silencioso.",
    ataque: 80,
    defesa: 55,
    velocidade: 92,
    destaque: false,
    imagem: tigre,
  },
  {
    id: 6,
    nome: "Lobo Lunar",
    categoria: "Fera",
    descricao: "Movimentos velozes sob o luar.",
    ataque: 72,
    defesa: 60,
    velocidade: 88,
    destaque: false,
    imagem: lobo,
  },
  {
    id: 7,
    nome: "Guardião Celestial",
    categoria: "Anjo",
    descricao: "Protetor dos reinos superiores.",
    ataque: 78,
    defesa: 82,
    velocidade: 70,
    destaque: true,
    imagem: guardiao,
  },
  {
    id: 8,
    nome: "Hidra Ancestral",
    categoria: "Monstro",
    descricao: "Cada cabeça torna a criatura mais forte.",
    ataque: 86,
    defesa: 78,
    velocidade: 58,
    destaque: false,
    imagem: hidra,
  },
];
