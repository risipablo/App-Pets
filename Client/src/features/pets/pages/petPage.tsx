import { PetContainer } from "../components/petContainer";
import "../../../index.css"
import { usePet } from "../hook/usePet";

function PetPage() {

    const {pet} = usePet()
    const count = pet


    return(
        <div className="container-pages">
            <h2> {count.length === 1 ? 'Mi Mascota' : 'Mis Mascotas'}</h2>
            <PetContainer/>
        </div>
    )
}

export default PetPage