const btnProcessar = document.querySelector('#btn-processar');

btnProcessar.addEventListener('click', iniciarProcessamento);

function iniciarProcessamento() {
  const conteudoTexto = document.querySelector('#caixa-entrada').value;
  const containerSaida = document.querySelector('#saida-processamento');
  const elementosTexto = analisarConteudo(conteudoTexto);
  containerSaida.textContent = elementosTexto.join(' → ');
}

function analisarConteudo(textoInput) {
  // Separa palavras usando regex Unicode e remove strings vazias
  let elementos = textoInput.split(/\P{L}+/u).filter(item => item.trim().length > 0);
  return elementos;
}
