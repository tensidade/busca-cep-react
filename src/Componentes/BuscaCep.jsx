import { useState } from "react";
 
function BuscaCep() {
  const [cep, setCep] = useState("");
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState("");
 
  async function buscarCep() {
    setErro("");
    setDados(null);
 
    const cepLimpo = cep.replace(/\D/g, "");
 
    if (cepLimpo.length !== 8) {
      setErro("Digite um CEP válido.");
      return;
    }
 
    try {
      const resposta = await fetch(
        `https://viacep.com.br/ws/${cepLimpo}/json/`
      );
 
      const resultado = await resposta.json();
 
      if (resultado.erro) {
        setErro("CEP não encontrado.");
      } else {
        setDados(resultado);
      }
    } catch {
      setErro("Erro ao buscar o CEP.");
    }
  }
 
  return (
    <div>
      <h2>Buscar CEP</h2>
 
      <input
        type="text"
        placeholder="Digite o CEP"
        value={cep}
        onChange={(e) => setCep(e.target.value)}
      />
 
      <button onClick={buscarCep}>
        Buscar
      </button>
 
      {erro && <p>{erro}</p>}
 
      {dados && (
        <div>
          <p><b>CEP:</b> {dados.cep}</p>
          <p><b>Logradouro:</b> {dados.logradouro}</p>
          <p><b>Bairro:</b> {dados.bairro}</p>
          <p><b>Cidade:</b> {dados.localidade}</p>
          <p><b>Estado:</b> {dados.uf}</p>
        </div>
      )}
    </div>
  );
}
 
export default BuscaCep;