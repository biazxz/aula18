export default function Componente2({frutas,loja}){

    return(
        <>
            <div>
            <h2>Componente 2</h2>
            <p>Este é o componente 2.</p>
            <p>Na {loja} tem as frutas em promoção: {frutas[0]}, {frutas[1]}, {frutas[2]}</p>
            </div>
            
        </>
    )
}