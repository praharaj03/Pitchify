import Link from "next/link";
import {X} from "lucide-react";

const SearchFormReset = () => {
    return (
            <Link href="/" className="search-btn text-white" aria-label="Clear search">
                <X className="size-5" />
            </Link>
    )
}
export default SearchFormReset
