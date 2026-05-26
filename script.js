const alimentos = {

  "Frango": { calorias: 165, proteina: 31, carbo: 0 },
  "Arroz": { calorias: 130, proteina: 2.5, carbo: 28 },
  "Ovo": { calorias: 78, proteina: 6, carbo: 1 },
  "Batata Doce": { calorias: 90, proteina: 2, carbo: 21 },
  "Banana": { calorias: 105, proteina: 1.3, carbo: 27 },
  "Aveia": { calorias: 110, proteina: 4, carbo: 19 },
  "Feijão": { calorias: 100, proteina: 6, carbo: 18 }

};

// 🍳 BANCO DE RECEITAS
const receitas = [

  {
    nome: "Omelete Proteico",
    ingredientes: ["Ovo"],
    descricao: "Rápido e rico em proteína"
  },

  {
    nome: "Frango com Arroz",
    ingredientes: ["Frango", "Arroz"],
    descricao: "Refeição completa"
  },

  {
    nome: "Aveia com Banana",
    ingredientes: ["Aveia", "Banana"],
    descricao: "Energia para o dia"
  },

  {
    nome: "Arroz com Ovo",
    ingredientes: ["Arroz", "Ovo"],
    descricao: "Clássico barato e nutritivo"
  },

  {
    nome: "Feijão com Arroz",
    ingredientes: ["Feijão", "Arroz"],
    descricao: "Base da alimentação brasileira"
  }

];

function montarDieta(){

  const objetivo = document.getElementById("objetivo").value;

  const checks =
    document.querySelectorAll("input[type='checkbox']:checked");

  let calorias = 0;
  let proteina = 0;
  let carbo = 0;

  let lista = [];

  // ❌ nada selecionado
  if(checks.length === 0){
    document.getElementById("resultado").innerHTML =
      `<div class="card"><h2>Selecione alimentos</h2></div>`;
    return;
  }

  // 🔢 somando macros
  checks.forEach(c => {

    const a = alimentos[c.value];

    calorias += a.calorias;
    proteina += a.proteina;
    carbo += a.carbo;

    lista.push(c.value);
  });

  // 🎯 objetivo
  let meta = 0;
  let texto = "";

  if(objetivo === "emagrecer"){
    meta = 1800;
    texto = "Emagrecimento";
  }

  if(objetivo === "manter"){
    meta = 2200;
    texto = "Manutenção";
  }

  if(objetivo === "ganhar"){
    meta = 2800;
    texto = "Ganho de massa";
  }

  // 🧠 análise simples
  let aviso = "";

  if(calorias < meta * 0.8){
    aviso += "⚠️ Calorias abaixo do ideal<br>";
  }

  if(calorias > meta * 1.2){
    aviso += "⚠️ Calorias acima do ideal<br>";
  }

  if(proteina < 20){
    aviso += "⚠️ Proteína baixa<br>";
  }

  if(aviso === ""){
    aviso = "✅ Dieta equilibrada";
  }

  // 🍳 FILTRO CORRETO DE RECEITAS
  let receitasFiltradas = receitas.filter(r => {

    return r.ingredientes.every(i =>
      lista.includes(i)
    );

  });

  // 🖥️ OUTPUT FINAL
  document.getElementById("resultado").innerHTML = `

    <div class="card">

      <h2>🥗 Sua dieta inteligente</h2>

      <p>🎯 Objetivo: <strong>${texto}</strong></p>

      <hr>

      <p>🔥 Calorias: ${calorias} / ${meta}</p>
      <p>💪 Proteína: ${proteina.toFixed(1)}g</p>
      <p>🍞 Carbo: ${carbo.toFixed(1)}g</p>

      <hr>

      <p>${aviso}</p>

      <h3>🍽️ Alimentos escolhidos</h3>
      <ul>
        ${lista.map(l => `<li>${l}</li>`).join("")}
      </ul>

    </div>

    <h2>🍳 Receitas com seus alimentos</h2>

    ${
      receitasFiltradas.length > 0
      ? receitasFiltradas.map(r => `

        <div class="card">

          <h3>${r.nome}</h3>
          <p>${r.descricao}</p>

          <strong>Ingredientes:</strong>
          <ul>
            ${r.ingredientes.map(i => `<li>${i}</li>`).join("")}
          </ul>

        </div>

      `).join("")
      : `<p>⚠️ Nenhuma receita usa exatamente esses alimentos.</p>`
    }

  `;
}