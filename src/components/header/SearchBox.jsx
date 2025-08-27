import { useEffect, useState } from "react"
import { FaSearch } from "react-icons/fa"
import { Link, useLocation, useNavigate } from "react-router"
import { v4 as uuidv4 } from "uuid"

function SearchBox() {
    const [SearchTerm, SetSearchTerm] = useState("")
    const [suggestions, Setsuggestions] = useState([])

    const navigate = useNavigate()
    const location = useLocation()

    const handleSubmit = (e) => {
        e.preventDefault()
        if (SearchTerm.trim()) {
            navigate(`/search?query=${encodeURIComponent(SearchTerm.trim())}`)
        }
    }

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (SearchTerm.trim().length > 0) {
                try {
                    const res = await fetch(
                        `https://dummyjson.com/products/search?q=${SearchTerm}`
                    )
                    const data = await res.json()
                    Setsuggestions(data.products || [])
                } catch (error) {
                    console.error("Error fetching suggestions:", error)
                }
            } else {
                Setsuggestions([])
            }
        }

        const delayDebounce = setTimeout(() => {
            fetchSuggestions()
        }, 300)

        return () => clearTimeout(delayDebounce)
    }, [SearchTerm])

    useEffect(() => {
        Setsuggestions([])
    }, [location])

    return (
        <div className="SearchBox_Container relative">
            <form onSubmit={handleSubmit} className="search_box flex items-center">
                <input
                    autoComplete="off"
                    type="text"
                    name="search"
                    id="search"
                    placeholder="Search For Products"
                    value={SearchTerm}
                    onChange={(e) => SetSearchTerm(e.target.value)}
                />
                <button type="submit">
                    <FaSearch />
                </button>
            </form>

            {suggestions.length > 0 && (
                <ul className="suggestions absolute left-0 w-full bg-white shadow-lg rounded-md mt-2 max-h-80 overflow-y-auto z-50">
                    {suggestions.slice(0, 6).map((item) => (
                        <Link key={uuidv4()} to={`/products/${item.id}`}>
                            <li
                                className="flex items-center gap-3 p-2 border-b border-gray-200 hover:bg-gray-100 cursor-pointer transition"
                                key={item.id}
                                onClick={() => {
                                    navigate(
                                        `/search?query=${encodeURIComponent(item.title)}`
                                    )
                                    Setsuggestions([])
                                }}
                            >
                                <img
                                    src={item.images[0]}
                                    alt={item.title}
                                    className="w-12 h-12 object-contain rounded"
                                />
                                <span className="text-sm font-medium text-gray-700">
                                    {item.title}
                                </span>
                            </li>
                        </Link>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default SearchBox
