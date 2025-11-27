// ----------------------
// MODO CLARO / ESCURO
// ----------------------
const toggleBtn = document.getElementById("toggleTheme");
const html = document.documentElement;
const nav = document.querySelector(".navbar"); // Move a seleção do elemento para fora da função

// Adicionando esta linha para que o tema se mantenha após um refresh
const storedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
if (storedTheme) {
    html.setAttribute('data-theme', storedTheme);
}

function aplicarTema(tema) {
    html.setAttribute("data-theme", tema);
    localStorage.setItem('theme', tema); // Salva a preferência

    if (tema === "dark") {
        toggleBtn.textContent = "Light Mode";
        
        // No Dark Mode, classes Bootstrap navbar-dark são úteis, mas deixamos o CSS customizado controlar a cor
        nav.classList.add("navbar-dark");
        nav.classList.remove("navbar-light"); 
        
    } else { // tema === "light"
        toggleBtn.textContent = "Dark Mode";

        // No Light Mode, usamos navbar-light
        nav.classList.add("navbar-light");
        nav.classList.remove("navbar-dark"); 
    }
}

toggleBtn.addEventListener("click", () => {
    const atual = html.getAttribute("data-theme");
    aplicarTema(atual === "light" ? "dark" : "light");
});

// Garante que o texto do botão seja consistente na inicialização
aplicarTema(html.getAttribute("data-theme") || "light");


// ----------------------
// DADOS VIA JSON SIMULADO
// ----------------------
// ... (seu JSON de dados) ...

const agendaJSON = [
    {
        titulo: "Hub de Hidrogênio - Pecém",
        descricao: "Solução compartilhada eficiente para a viabilização de projetos produtores de hidrogênio verde no Brasil.",
        horario: "15:00 - 16:00 ",
        instituicao: "Associação Brasileira da Indústria do Hidrogênio Verde ",
        auditorio: "Sumaúma",
        dia: "14/11"
    },
    {
        titulo: "Agricultura Regenerativa",
        descricao: "Agricultura Regenerativa como Caminho para Mitigação das Emissões na Produção Agrícola ",
        horario: "12:30 - 13:30 ",
        instituicao: "Unilever",
        auditorio: "Cumaru",
        dia: "20/11"
    },
    {
        titulo: "Direito internacional e a emergência climática",
        descricao: "Direito internacional e a emergência climática: diálogo sobre os pareceres consultivos dos tribunais internacionais ",
        horario: "10:00 - 11:00",
        instituicao: "LaClima ",
        auditorio: "Sumaúma",
        dia: "21/11"
    }
];

const palestrantesJSON = [
    {
        nome: "André Corrêa do Lago",
        cargo: "Presidente da COP30 — diplomata brasileiro nomeado para liderar a conferência. ",
        img: "img/andre.jpg"
    },
    {
        nome: "Marina Silva",
        cargo: "Ministra do Meio Ambiente e Mudança do Clima do Brasil",
        img: "img/marina.jpg"
    },
    {
        nome: "Dion George",
        cargo: "Ministro das Florestas, Pescas e Meio Ambiente da África do Sul",
        img: "img/dion.jpg"
    }
];

// ----------------------
// EXIBIR CARDS DA AGENDA
// ----------------------
const agendaContainer = document.getElementById("agendaContainer");

agendaJSON.forEach((item, index) => {
    const card = `
        <div class="col-md-4">
            <div class="card shadow h-100 p-3 agenda-card" data-index="${index}"> 
                <h5>${item.titulo}</h5>
                <p>${item.dia} - ${item.horario}</p>
                <button class="btn btn-cop30-accent mt-auto verDetalhes" data-index="${index}"> 
                    Ver detalhes
                </button>
            </div>
        </div>
    `;
    agendaContainer.innerHTML += card;
});

// ----------------------
// EXIBIR CARDS DE PALESTRANTES
// ----------------------
const palestrantesContainer = document.getElementById("palestrantesContainer");

palestrantesJSON.forEach((p) => {
    const card = `
        <div class="col-md-4">
            <div class="card shadow h-100 text-center p-3">
                <img src="${p.img}" class="rounded-circle mb-3" width="30%" alt="Foto de ${p.nome}">
                <h5>${p.nome}</h5>
                <p class="text-muted">${p.cargo}</p>
            </div>
        </div>
    `;
    palestrantesContainer.innerHTML += card;
});

// ----------------------
// MODAL
// ----------------------
const modal = new bootstrap.Modal(document.getElementById("modalSessao"));

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("verDetalhes")) {
        const id = e.target.getAttribute("data-index");
        const item = agendaJSON[id];

        document.getElementById("modalTitle").textContent = item.titulo;
        document.getElementById("modalContent").innerHTML =
            `<p><strong>Horário:</strong> ${item.horario}</p>
            <p><strong>Instituição:</strong> ${item.instituicao || "N/A"}</p>
            <p><strong>Auditório:</strong> ${item.auditorio || "N/A"}</p>
            <p>${item.descricao}</p>`;

        modal.show();
    }
});

// ----------------------
// FORMULÁRIO
// ----------------------
document.getElementById("formCadastro").addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const uf = document.getElementById("uf").value;

    const lgpd = document.getElementById("lgpd").checked;

    if (!nome || !email || !uf || !lgpd) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    alert("Cadastro enviado com sucesso!");
    this.reset();
});
