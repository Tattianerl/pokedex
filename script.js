document.querySelector(".controls").addEventListener("submit", async (event) => {
    event.preventDefault(); 

    const input = document.getElementById("input-pokemon").value.trim().toLowerCase();
    const container = document.getElementById("pokemon-container");

    if (!input) {
        container.innerHTML = "<p>⚠️ Digite um nome ou ID de Pokémon.</p>";
        return;
    }

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`);
        
        if (!response.ok) {
            throw new Error("Pokémon não encontrado.");
        }

        const data = await response.json();

        // Exibir Pokémon
        container.innerHTML = `
            <div class="pokemon-card">
                <h2>${data.name.toUpperCase()} (#${data.id})</h2>
                <img src="${data.sprites.front_default}" alt="${data.name}">
                <p><strong>Altura:</strong> ${data.height / 10} m</p>
                <p><strong>Peso:</strong> ${data.weight / 10} kg</p>
                <p><strong>Tipo(s):</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
            </div>
        `;
    } catch (error) {
        container.innerHTML = `<p>❌ ${error.message}</p>`;
    }
});
