// ===== LISTA COMPLETA DE CRIMES =====
const crimes = {
    "Artigo 1": {"meses":15,"multa":15000,"desc":"Desacato"},
    "Artigo 2": {"meses":15,"multa":15000,"desc":"Desobediência"},
    "Artigo 3": {"meses":20,"multa":20000,"desc":"Fuga"},
    "Artigo 4": {"meses":10,"multa":10000,"desc":"Dano ao Patrimônio Público"},
    "Artigo 5": {"meses":20,"multa":30000,"desc":"Direção Perigosa"},
    "Artigo 6": {"meses":25,"multa":20000,"desc":"Resistência à Prisão"},
    "Artigo 7": {"meses":25,"multa":15000,"desc":"Roubo ao Caixa Eletrônico"},
    "Artigo 8": {"meses":20,"multa":20000,"desc":"Posse de Itens Ilegais"},
    "Artigo 9": {"meses":40,"multa":40000,"desc":"Uso de Máscara (Ocultação Facial)"},
    "Artigo 10": {"meses":15,"multa":15000,"desc":"Dinheiro Sujo (Menos de 20K)"},
    "Artigo 11": {"meses":25,"multa":25000,"desc":"Dinheiro Sujo (Acima de 50K)"},
    "Artigo 12": {"meses":15,"multa":15000,"desc":"Tentativa de Fuga"},
    "Artigo 13": {"meses":20,"multa":20000,"desc":"Roubo de Veículos"},
    "Artigo 14": {"meses":25,"multa":25000,"desc":"Invasão à Propriedade Privada"},
    "Artigo 15": {"meses":35,"multa":50000,"desc":"Invasão à Propriedade Militar"},
    "Artigo 16": {"meses":60,"multa":50000,"desc":"Tráfico de Armas/Coletes"},
    "Artigo 17": {"meses":20,"multa":20000,"desc":"Uso de Traje Militar"},
    "Artigo 18": {"meses":15,"multa":15000,"desc":"Simulacro"},
    "Artigo 19": {"meses":25,"multa":25000,"desc":"Tentativa de Assalto"},
    "Artigo 20": {"meses":35,"multa":35000,"desc":"Ameaça"},
    "Artigo 21": {"meses":35,"multa":35000,"desc":"Agressão"},
    "Artigo 22": {"meses":25,"multa":25000,"desc":"Difamação"},
    "Artigo 23": {"meses":40,"multa":40000,"desc":"Falsidade Ideológica"},
    "Artigo 24": {"meses":35,"multa":35000,"desc":"Tráfico de Drogas"},
    "Artigo 25": {"meses":25,"multa":25000,"desc":"Calúnia"},
    "Artigo 26": {"meses":50,"multa":60000,"desc":"Omissão de Socorro"},
    "Artigo 27": {"meses":40,"multa":100000,"desc":"Excesso de Multa"},
    "Artigo 28": {"meses":60,"multa":100000,"desc":"Porte Ilegal (Fuzil)"},
    "Artigo 29": {"meses":60,"multa":100000,"desc":"Porte Ilegal (Calibre12)"},
    "Artigo 30": {"meses":50,"multa":50000,"desc":"Porte Ilegal (Submetralhadora)"},
    "Artigo 31": {"meses":40,"multa":40000,"desc":"Porte Ilegal (Pistola)"},
    "Artigo 32": {"meses":60,"multa":100000,"desc":"Porte Ilegal (Fuzil)"},
    "Artigo 33": {"meses":40,"multa":30000,"desc":"Porte Ilegal (Taser)"},
    "Artigo 34": {"meses":30,"multa":25000,"desc":"Porte Ilegal (Arma Branca)"},
    "Artigo 35": {"meses":50,"multa":50000,"desc":"Porte Ilegal (Colete)"},
    "Artigo 36": {"meses":35,"multa":50000,"desc":"Porte Ilegal (Munição)"},
    "Artigo 37": {"meses":30,"multa":30000,"desc":"Desacato em 2x"},
    "Artigo 38": {"meses":45,"multa":45000,"desc":"Desacato em 3x"},
    "Artigo 39": {"meses":60,"multa":60000,"desc":"Desacato em 4x"},
    "Artigo 40": {"meses":75,"multa":75000,"desc":"Desacato em 5x"},
    "Artigo 41": {"meses":90,"multa":90000,"desc":"Desacato em 6x"},
    "Artigo 42": {"meses":30,"multa":30000,"desc":"Desobediência em 2x"},
    "Artigo 43": {"meses":45,"multa":45000,"desc":"Desobediência em 3x"},
    "Artigo 44": {"meses":60,"multa":60000,"desc":"Desobediência em 4x"},
    "Artigo 45": {"meses":75,"multa":75000,"desc":"Desobediência em 5x"},
    "Artigo 46": {"meses":90,"multa":90000,"desc":"Desobediência em 6x"},
    "Artigo 47": {"meses":35,"multa":35000,"desc":"Roubo a lojinha"},
    "Artigo 48": {"meses":50,"multa":50000,"desc":"Roubo a Banco"},
    "Artigo 49": {"meses":65,"multa":65000,"desc":"Homicidio"},
    "Artigo 50": {"meses":40,"multa":40000,"desc":"Tentativa de Homicidio"},
    "Artigo 51": {"meses":25,"multa":25000,"desc":"Atropelamento"},
    "Artigo 52": {"meses":40,"multa":40000,"desc":"Formação de Quadrilha"},
    "Artigo 53": {"meses":55,"multa":55000,"desc":"Roubo a Militar"},
    "Artigo 54": {"meses":30,"multa":30000,"desc":"Suborno"},
    "Artigo 55": {"meses":65,"multa":65000,"desc":"Latrocinio"},
    "Artigo 56": {"meses":35,"multa":35000,"desc":"Sequestro"},
    "Artigo 57": {"meses":220,"multa":220000,"desc":"Pena Máxima"},
    "Artigo 58": {"meses":440,"multa":440000,"desc":"Pena Juiz"},
    "Artigo 777": {"meses":740,"multa":440000,"desc":"Pena Máxima"}
};

// ===== SELEÇÃO DE CRIMES =====
const crimesContainer = document.getElementById("crimes-container");
const selecionados = [];

for (const artigo in crimes) {
    const btn = document.createElement("button");
    btn.textContent = `${artigo} - ${crimes[artigo].desc}`;
    btn.classList.add("crime-btn");
    btn.style.fontSize = "12px"; // botão menor
    btn.addEventListener("click", () => {
        btn.classList.toggle("selected");
        if (selecionados.includes(artigo)) {
            selecionados.splice(selecionados.indexOf(artigo), 1);
        } else {
            selecionados.push(artigo);
        }
    });
    crimesContainer.appendChild(btn);
}

// ===== FUNÇÃO CALCULAR FICHA =====
function calcularFicha() {
    const nome = document.getElementById("nome-acusado-input").value || "Não informado";
    const passaporte = document.getElementById("passaporte-acusado-input").value || "Não informado";
    const fiancaPaga = document.getElementById("fianca-input").value || "0";
    const prisao = document.getElementById("prisao-input").value || "Não informado";
    const policiais = document.getElementById("policiais-input").value || "Não informado";
    const advogado = document.getElementById("advogado-input").value || "Não informado";

    let totalMeses = 0;
    let totalMulta = 0;
    const crimesCometidos = [];

    selecionados.forEach(artigo => {
        const dados = crimes[artigo];
        totalMeses += dados.meses;
        totalMulta += dados.multa;
        crimesCometidos.push(`${artigo} - ${dados.desc}`);
    });

    document.getElementById("nome-acusado").textContent = nome;
    document.getElementById("passaporte-acusado").textContent = passaporte;
    document.getElementById("total-pena").textContent = totalMeses + " meses";
    document.getElementById("total-multa").textContent = "$" + totalMulta;
    document.getElementById("valor-fianca").textContent = "$" + fiancaPaga;
    document.getElementById("fianca-paga").textContent = "$" + fiancaPaga;
    document.getElementById("prisao-por").textContent = prisao;
    document.getElementById("policiais").textContent = policiais;
    document.getElementById("advogado").textContent = advogado;
    document.getElementById("crimes-cometidos").textContent = crimesCometidos.join(", ");

    alert("✅ Ficha criminal calculada!");
}

// ===== FUNÇÃO COPIAR FICHA =====
function copiarFicha() {
    const ficha = document.getElementById("ficha").innerText;
    navigator.clipboard.writeText(ficha).then(() => {
        alert("✅ Ficha copiada para a área de transferência!");
    });
}

// ===== EVENTOS DOS BOTÕES =====
document.getElementById("calcular-btn").addEventListener("click", calcularFicha);
document.getElementById("copiar-btn").addEventListener("click", copiarFicha);
