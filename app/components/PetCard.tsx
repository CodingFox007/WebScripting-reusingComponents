type PetCardProps = {
  name: string
  image: string
  description: string
}

function PetCard(props: PetCardProps) {
  return (
    <div>
      <h3>{props.name}</h3>
      <img src={props.image} width="200" />
      <p>{props.description}</p>
      <br></br>
    </div>
  )
}

export default PetCard