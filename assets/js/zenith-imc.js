(function(){
  "use strict";
  function parseNum(v){ if(v==null) return NaN; const s=String(v).replace(",", ".").trim(); return parseFloat(s); }
  function calcIMC(){
    let peso = parseNum(document.getElementById("peso").value);
    let altura = parseNum(document.getElementById("altura").value);
    const idade = parseInt(document.getElementById("idade").value);
    const atividade = parseInt(document.getElementById("atividade").value);
    const out = document.getElementById("imc-resultado");
    const diag = document.getElementById("imc-diag");
    const share = document.getElementById("imc-share");
    if (isFinite(altura) && altura > 3) altura = altura / 100;
    if(!isFinite(peso) || !isFinite(altura) || altura <= 0){ out.textContent = "Preencha peso (kg) e altura (m) válidos (ex.: peso 82.5 e altura 1.85)."; diag.innerHTML = ""; share.disabled = true; return; }
    const imc = peso / (altura*altura);
    let faixa, dica;
    if (imc < 18.5){ faixa="Abaixo do peso"; dica="Foque em superávit calórico leve e treinos de força para ganhar massa com qualidade."; }
    else if (imc < 25){ faixa="Peso normal"; dica="Mantenha a constância. Força + cardio moderado sustentam evolução e saúde."; }
    else if (imc < 30){ faixa="Sobrepeso"; dica="Priorize déficit calórico leve, caminhada diária e treinos de força para preservar massa magra."; }
    else if (imc < 35){ faixa="Obesidade I"; dica="Comece progressivo. Aumente passos/duração semanal e busque acompanhamento para ajustes finos."; }
    else if (imc < 40){ faixa="Obesidade II"; dica="Inicie com baixa intensidade e aumente gradualmente. Hidratação e sono são alavancas essenciais."; }
    else { faixa="Obesidade III"; dica="Procure orientação profissional. Pequenos passos diários geram ganhos consistentes e seguros."; }
    let atividadeMsg = "";
    if (isFinite(atividade)){
      if (atividade < 15) atividadeMsg = "Se possível, comece com 10–15 min/dia (caminhada leve). O objetivo é criar o hábito.";
      else if (atividade < 30) atividadeMsg = "Ótimo começo! Tente evoluir para 30 min/dia de atividade.";
      else if (atividade < 45) atividadeMsg = "Você está dentro do recomendado diário. Mantenha a constância.";
      else if (atividade < 60) atividadeMsg = "Volume muito bom! Garanta boa recuperação (sono/hidratação).";
      else atividadeMsg = "Excelente! Ouça o corpo e ajuste intensidade para evitar excesso.";
    }
    out.innerHTML = `<strong>IMC:</strong> ${imc.toFixed(1)} • <strong>${faixa}</strong>`;
    const msgs = [dica, atividadeMsg].filter(Boolean);
    diag.innerHTML = `<p>${[dica, atividadeMsg].filter(Boolean).join(" ")}</p>`;
share.disabled = false;
    share.onclick = () => {
      const text = `Meu IMC é ${imc.toFixed(1)} (${faixa}) e faço ${isFinite(atividade)?atividade:0} min/dia. Bora treinar? 💪 #ZenithAcademia`;
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
    };
  }
  window.addEventListener("DOMContentLoaded", ()=>{
    const btn = document.getElementById("imc-calc"); if (btn) btn.addEventListener("click", calcIMC);
    ["peso","altura","atividade"].forEach(id=>{ const el=document.getElementById(id); if(el) el.addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); calcIMC(); } }); });
  });
})();