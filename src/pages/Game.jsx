import { useState } from "react";
import { cards } from "../data/cards";

function Game() {
  const [categoria, setCategoria] = useState("Todos");

  const cartasFiltradas =
    categoria === "Todos"
      ? cards
      : cards.filter((card) => card.categoria === categoria);

  return (
    <main className="game-container">
      <h1>Catálogo de Cartas</h1>

      <div className="filtros">
        <button onClick={() => setCategoria("Todos")}>Todos</button>

        <button onClick={() => setCategoria("Lendário")}>Lendários</button>

        <button onClick={() => setCategoria("Fera")}>Feras</button>

        <button onClick={() => setCategoria("Tanque")}>Tanques</button>

        <button onClick={() => setCategoria("Zumbi")}>Zumbis</button>
      </div>

      {cartasFiltradas.length === 0 ? (
        <div className="empty-category">
          <h2>Categoria vazia</h2>

          <p>Ainda não existem cartas cadastradas nesta categoria.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {cartasFiltradas.map((card) => (
            <article
              key={card.id}
              className={card.destaque ? "card destaque" : "card"}
            >
              {/* Correção aqui: Transformado o texto em uma tag de imagem real */}
              <img src={card.imagem} alt={card.nome} className="card-imagem" />

              <h2>{card.nome}</h2>

              <span>{card.categoria}</span>

              <p>{card.descricao}</p>

              <ul>
                <li>Ataque: {card.ataque}</li>
                <li>Defesa: {card.defesa}</li>
                <li>Velocidade: {card.velocidade}</li>
              </ul>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default Game;
