import { useNavigate } from "react-router-dom"

export default function BackButton({to}){

    const navigate = useNavigate()

    const handleNavigation = ()=>{
        if(to){
            navigate(to)
        }
        else{
            navigate(-1)
        }
    }
    return(
        <>
        <button className="p-2 w-[100px] bg-orange-400 rounded-xl text-white font-semibold mb-4 hover:bg-orange-500" onClick={handleNavigation}> &larr; Back</button>
        </>
    )
}