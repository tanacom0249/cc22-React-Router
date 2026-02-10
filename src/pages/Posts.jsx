
import { Link } from "react-router"

export default function Post() {
    return (
        <div>
            <h2 className="text-2xl font-bold">Post Page</h2>
            <ul>
                <li>
                    <Link to="/posts/1">Post 1</Link>
                </li>
                <li>
                    <Link to="/posts/2">Post 2</Link>
                </li>
                <li>
                    <Link to="/posts/3">Post 3</Link>
                </li>
            </ul>
        </div>
    )
}