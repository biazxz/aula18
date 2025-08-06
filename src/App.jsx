import logoReact from './assets/react.svg'
import Componente1 from './components/Componente1'
import Componente2 from './components/Componente2'


function App(){

  const curso = "ADS"
  const duracao = 2
  const aluno = "Beatriz Franco"


  const frutas = ['laranja', 'morango', 'uva']
  const loja = 'Hortifrutti da Bia'
  const pages = ['Home', 'Produtos', 'Serviços', 'Sobre']


  return(
    <>
      <h1>Olá mundo</h1>
      <img src="vite.svg" alt="Logo do vite" />
      <img src={logoReact} alt="Logo do react" />
      <br/>
      <p>Nome do aluno: {aluno}</p>
      <p>Soma: {3 + 4}</p>
      <Componente1 curso={curso} duracao={duracao} />
      <Componente2 frutas = {frutas} loja={loja}/>
      <Botao nome = {pages[0]}/>
      <Botao nome = {pages[1]}/>
      <Botao nome = {pages[2]}/>
      <Botao nome = {pages[3]}/>
    </>
  )
}

export default App