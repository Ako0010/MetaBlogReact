import { useEffect } from "react"
import { useDarkmode } from "../stores/darkmodeStore"
import { useNavigate } from "react-router-dom"

const NotFound = () => {
  const {isDarkmodeEnabled} = useDarkmode()
  const navigate = useNavigate()

  useEffect(() => {
        const timer = setTimeout(() => {
            navigate("/")
        }, 4000)

        return () => clearTimeout(timer)
    }, [])

  return (
    <div className={`${isDarkmodeEnabled ? "bg-[#181a2a]" : "bg-white"}`}>
      <div className={`text-3xl flex justify-center items-center py-79 ${isDarkmodeEnabled ? "text-white" : "text-black"}`}>
      404 Error
      <img src="https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUyODFnenVpbm1jcGlrd3V1OHZubHNud2sxY3gzbnh2ZDBoOWZ1bHlocSZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/aND4RHZyF6ZkdkYssV/200.gif" alt="" />
      </div>
    </div>
  )
}

export default NotFound 