import { useState } from 'react'
import './App.css'
 
function App() {
  const [nome, setNome] = useState('')
  const [tipo, setTipo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [poder, setPoder] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [pokemons, setPokemons] = useState([])
 
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!nome || !tipo || !descricao || !poder) {
      setMensagem('⚠️ Preencha todos os campos!')
      return
    }
 
    const novoPokemon = { nome, tipo, descricao, poder }
    setPokemons([...pokemons, novoPokemon])
    setMensagem('✅ Pokémon cadastrado!')
    // limpa os campos
    setNome('')
    setTipo('')
    setDescricao('')
    setPoder('')
  }
 
  return (
<div className="container">
<h1>Cadastro de Pokémons</h1>
<form onSubmit={handleSubmit}>
<input
          type="text"
          placeholder="Nome do Pokémon"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
<select value={tipo} onChange={(e) => setTipo(e.target.value)}>
<option value="">Selecione o tipo</option>
<option value="🔥 Fogo">🔥 Fogo</option>
<option value="💧 Água">💧 Água</option>
<option value="🌱 Grama">🌱 Grama</option>
<option value="⚡ Elétrico">⚡ Elétrico</option>
<option value="🧠 Psíquico">🧠 Psíquico</option>
<option value="🪨 Pedra">🪨 Pedra</option>
</select>
 
        <textarea
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
 
        <input
          type="number"
          placeholder="Poder (0 a 100)"
          min="0"
          max="100"
          value={poder}
          onChange={(e) => setPoder(e.target.value)}
        />
 
        <button type="submit">Cadastrar Pokémon</button>
</form>
 
      {mensagem && <p className="mensagem">{mensagem}</p>}
 
      {/* Bônus: lista dos Pokémons cadastrados */}
<ul>
        {pokemons.map((p, index) => (
<li key={index}>
<strong>{p.nome}</strong> - {p.tipo} ({p.poder})<br />
<em>{p.descricao}</em>
</li>
        ))}
</ul>
</div>
  )
}
 
export default App