const form = document.getElementById("film-form")
const message = document.querySelector(".form-message")

form.addEventListener("submit", async (event) => {
    event.preventDefault()
    const submitButton = form.querySelector("button")
    submitButton.disabled = true
    message.textContent = ""

    const filme = {
        titulo: document.getElementById("title").value.trim(),
        genero: document.getElementById("gender").value.trim(),
        classificacao: document.getElementById("ageLimit").valueAsNumber,
        duracao: document.getElementById("duration").valueAsNumber
    }

    try {
        const resposta = await fetch("https://filmes-vjl7.vercel.app/create-film", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify(filme)
        })
        const dados = await resposta.json()
        if (!resposta.ok) throw new Error(dados.error || "Não foi possível cadastrar o filme.")
        window.location.href = "../index.html"
    } catch (error) {
        message.textContent = error.message
        submitButton.disabled = false
    }
})