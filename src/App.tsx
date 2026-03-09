import axios from "axios"
import { useEffect, useState } from "react"
import Marquee from "react-fast-marquee"

export default function App() {
    // https://devai-api.onrender.com
    const base_api = 'https://devai-api.onrender.com/'
    const [preloader, setPreloader] = useState<boolean>(false)
    const [items_row_one, set_item_row_one] = useState<Array<{ title: string, link: string; image: string }>>([])
    const [items_row_two, set_item_row_two] = useState<Array<{ title: string, link: string; image: string }>>([])

    const getData = async () => {
        setPreloader(true)
        try {
            const response = await axios.get(`${base_api}api/dribbble/designveli`)

            if (response.data) {
                set_item_row_one(response.data.shots.slice(0, 12));
                set_item_row_two(response.data.shots.slice(12, 24))
            }

        } catch {
            console.log('api not working');
        } finally {
            setPreloader(false)
        }
    }
    useEffect(() => { getData() }, [])

    return (
        <div className="max-w-full relative z-1 mt-6 md:mt-9 lg:mt-13 grid gap-y-6 grid-cols-1">
            {preloader && <div className="absolute top-0 left-0 size-full bg-white/10 backdrop-blur-lg flex items-center justify-center">Loading...</div>}
            <Marquee speed={25} autoFill={false} pauseOnHover={true} direction="left">
                {items_row_one.map((item, idx) => (
                    <a href={item.link} target="_blank" className="bg-black/5 aspect-auto mr-6 border border-solid border-[#F0EFEE] max-w-90 rounded-[20px] overflow-hidden block" key={idx}>
                        <img src={item.image} className="size-full object-cover" alt={item.title} />
                    </a>
                ))}
            </Marquee>
            <Marquee speed={25} autoFill={false} pauseOnHover={true} direction="right">
                {items_row_two.map((item, idx) => (
                    <a href={item.link} target="_blank" className="bg-black/5 aspect-auto mr-6 border border-solid border-[#F0EFEE] max-w-90 rounded-[20px] overflow-hidden block" key={idx}>
                        <img src={item.image} className="size-full object-cover" alt={item.title} />
                    </a>
                ))}
            </Marquee>
        </div>
    )
}
