import Header from "./components/Header"
import Footer from "./components/Footer"
import PetCard from "./components/PetCard"
import Link from "next/link"

function page() {
  return (
    <div>

      <Header />

      <PetCard
        name="Cat"
        image="https://images.squarespace-cdn.com/content/v1/607f89e638219e13eee71b1e/1684821560422-SD5V37BAG28BURTLIXUQ/michael-sum-LEpfefQf4rU-unsplash.jpg"
        description="A small fluffy chaos machine."
      />

      <PetCard
        name="Dog"
        image="https://d3544la1u8djza.cloudfront.net/APHI/Blog/2021/07-06/small+white+fluffy+dog+smiling+at+the+camera+in+close-up-min.jpg"
        description="Loyal snack enthusiast."
      />

      <PetCard
        name="Turtle"
        image="https://opb-opb-prod.cdn.arcpublishing.com/resizer/v2/QITEYZ22ABMF3CEKJLKRAGUJEM.jpg?auth=be462926661de61c169dc57f27c9ff4e92434c1b3360879418be556d5cac424f&width=767&height=431&smart=true"
        description="Moves slowly but judges you."
      />

      <Footer />

    </div>
  )
}

export default page