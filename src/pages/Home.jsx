import { Link } from "react-router-dom";
import heroImage from "../assets/images/home-hero.png";

function Home() {
  return (
    <main className="home">
      {/* TRECHO A - HERO */}

      <section className="hero">
        <div className="hero-content">
          <h1>SUPER TRUNFO ARENA</h1>

          <p>
            Desafie seus amigos em disputas estratégicas utilizando cartas
            inspiradas em diferentes universos. Compare atributos, monte
            coleções e descubra quem possui o melhor baralho.
          </p>

          <div className="hero-actions">
            <Link to="/jogar" className="primary-button">
              Jogar Agora
            </Link>
            <a href="#sobre" className="secondary-button">
              Saiba Mais
            </a>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImage} alt="Super Trunfo Arena" />
        </div>
      </section>
      {/* TRECHO B - SOBRE O PROJETO */}

      <section id="sobre" className="home-section">
        <h2>Sobre o Projeto</h2>

        <p>
          O Super Trunfo Arena é uma plataforma online inspirada no tradicional
          jogo de cartas Super Trunfo. O projeto está sendo desenvolvido como
          parte de um curso de Front-End com Inteligência Artificial e tem como
          objetivo transformar a experiência clássica do jogo em uma aplicação
          moderna, acessível e preparada para o ambiente digital.
        </p>

        <p>
          A proposta da plataforma é reunir jogadores em partidas rápidas e
          competitivas utilizando diferentes temas de baralhos. Ao longo do
          desenvolvimento serão incorporados novos recursos como rankings,
          histórico de partidas, estatísticas individuais e funcionalidades
          apoiadas por Inteligência Artificial para ampliar a experiência dos
          usuários.
        </p>
      </section>

      {/* TRECHO C - COMO FUNCIONA */}

      <section className="home-section">
        <h2>Como Funciona</h2>

        <p>
          O Super Trunfo Arena foi projetado para oferecer partidas online entre
          até quatro participantes. Os jogadores poderão criar salas privadas
          para disputar partidas com amigos ou entrar em salas públicas para
          enfrentar adversários aleatórios.
        </p>

        <p>
          Cada sala será baseada em um tema específico, como Supercarros,
          Dinossauros, Países ou Super-Heróis. Após o início da partida, o
          baralho correspondente ao tema selecionado será embaralhado
          automaticamente e distribuído de forma aleatória entre todos os
          participantes, seguindo uma dinâmica semelhante aos jogos tradicionais
          de cartas.
        </p>

        <p>
          Durante cada rodada, os jogadores utilizarão os atributos das cartas
          para disputar pontos e conquistar novas cartas. O objetivo final será
          acumular o maior número possível de cartas até se tornar o vencedor da
          partida.
        </p>
      </section>
      {/* TRECHO D - REGRAS DO JOGO */}

      <section className="home-section">
        <h2>Como Jogar</h2>

        <details className="game-rules">
          <summary>Visualizar Regras do Jogo</summary>

          <ol>
            <li>
              Ao iniciar uma partida, o baralho do tema escolhido será
              embaralhado automaticamente pelo sistema e distribuído de forma
              equilibrada entre todos os participantes da sala.
            </li>

            <li>
              O jogador que iniciará a partida será definido de forma aleatória.
              Em sua vez, ele deverá selecionar o atributo que considera mais
              vantajoso na carta atual.
            </li>

            <li>
              Todos os participantes terão seus valores comparados
              automaticamente pelo sistema. O jogador que possuir o maior valor
              no atributo escolhido vencerá a rodada e receberá os pontos
              correspondentes. Futuramente, estatísticas como cartas
              conquistadas e rodadas vencidas poderão ser acompanhadas em tempo
              real.
            </li>

            <li>
              Algumas cartas poderão pertencer à categoria Super Trunfo,
              identificada visualmente no card. Essas cartas terão regras
              especiais e poderão superar a maioria das demais cartas do
              baralho, respeitando as exceções previstas pelo jogo.
            </li>

            <li>
              A partida será encerrada quando restar apenas um vencedor ou
              quando as condições de término definidas para o modo de jogo forem
              alcançadas. Rankings e estatísticas serão atualizados
              automaticamente ao final da disputa.
            </li>
          </ol>
        </details>
      </section>

      {/* TRECHO E - TEMAS DISPONÍVEIS */}

      <section className="home-section">
        <h2>Temas Disponíveis</h2>

        <p>
          O Super Trunfo Arena foi concebido para suportar diferentes universos
          temáticos, permitindo que cada partida tenha uma experiência única.
          Cada tema possuirá cartas e atributos específicos que influenciarão
          diretamente a estratégia dos jogadores.
        </p>

        <table className="themes-table">
          <thead>
            <tr>
              <th>Tema</th>
              <th>Exemplos de Atributos</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Supercarros</td>
              <td>Velocidade, Potência, Aceleração</td>
            </tr>

            <tr>
              <td>Motocicletas</td>
              <td>Velocidade, Torque, Tecnologia</td>
            </tr>

            <tr>
              <td>Aviões de Combate</td>
              <td>Alcance, Velocidade, Poder de Fogo</td>
            </tr>

            <tr>
              <td>Dinossauros</td>
              <td>Força, Velocidade, Tamanho</td>
            </tr>

            <tr>
              <td>Super-Heróis</td>
              <td>Força, Inteligência, Agilidade</td>
            </tr>

            <tr>
              <td>Criaturas Fantásticas</td>
              <td>Magia, Ataque, Resistência</td>
            </tr>

            <tr>
              <td>Times de Futebol</td>
              <td>Ataque, Defesa, Títulos</td>
            </tr>

            <tr>
              <td>Países</td>
              <td>População, Território, Economia</td>
            </tr>

            <tr>
              <td>Personagens Históricos</td>
              <td>Influência, Liderança, Legado</td>
            </tr>

            <tr>
              <td>Fórmula 1</td>
              <td>Velocidade, Vitórias, Pole Positions</td>
            </tr>

            <tr>
              <td>Exploração Espacial</td>
              <td>Alcance, Tecnologia, Capacidade</td>
            </tr>
            <tr>
              <td>Navios de Guerra</td>
              <td>Blindagem, Armamento, Deslocamento</td>
            </tr>
          </tbody>
        </table>

        <p>
          Novos temas serão adicionados futuramente conforme a evolução da
          plataforma, permitindo a criação de novos formatos de jogo,
          campeonatos temáticos e coleções especiais de cartas.
        </p>
      </section>
      {/* TRECHO F - ÁREA DO JOGADOR */}

      <section className="home-section">
        <h2>Área do Jogador</h2>

        <p>
          O cadastro de uma conta permitirá acompanhar futuramente seu histórico
          de partidas, estatísticas pessoais, ranking entre jogadores, temas
          favoritos e demais recursos disponíveis na plataforma.
        </p>

        <p>
          Embora o sistema de autenticação ainda esteja em desenvolvimento, a
          estrutura já está sendo preparada para suportar experiências
          personalizadas e recursos exclusivos para jogadores cadastrados.
        </p>

        <div className="player-area-actions">
          <Link to="/login" className="primary-button">
            Entrar
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
