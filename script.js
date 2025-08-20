fetch("https://swapi.py4e.com/api/people/")
	.then((response) => response.json())
	.then((data) => {
		const personagens = data.results;

		//Chamado da função para renderizar Cards
		renderizarGaleria(personagens);

		//Calculos e Filtragens
		const somaAltura = personagens.reduce(
			(acc, currentValue) => acc + Number(currentValue.height),
			0
		);
		const mediaAltura = somaAltura / personagens.length;

		const resumoContainer = document.getElementById("resumo-container");
		resumoContainer.innerHTML = `<p>Total de personanges: ${personagens.length}</p>`;
		resumoContainer.innerHTML += `<p>Altura Média: ${mediaAltura.toFixed(
			1
		)}</p>`;
		// Pega TODOS os botões com a classe .btn-filtro de uma vez
		const botaoFiltro = document.querySelectorAll(".btn-filtro");

		botaoFiltro.forEach((botao) => {
			botao.addEventListener("click", () => {
				const generoClicado = botao.dataset.genero;
				if (generoClicado === "todos") {
					renderizarGaleria(personagens);
				} else {
					const listaFiltrada = personagens.filter(
						(personagem) => personagem.gender === generoClicado
					);
					renderizarGaleria(listaFiltrada);
				}
			});
		});
	});

//Função para renderizar cada card
function renderizarGaleria(listaDePersonagens) {
	const cardsHTML = listaDePersonagens.map((personagem) => {
		return `<div class='card'>
			<h2>${personagem.name}</h2>
			<p>Altura: ${personagem.height} M</p>
			<p>Peso:  ${personagem.mass} Kg</p>
			</div>`;
	});

	const galeriaPersonagens = document.getElementById("galeria-personangens");
	galeriaPersonagens.innerHTML = cardsHTML.join("");
}
