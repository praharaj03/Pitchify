import Form from "next/form";
import SearchFormReset from "@/components/SearchFormReset";
import {Search} from "lucide-react";

const SearchForm = ({ query }: { query?: string }) => {
    return (
        <Form key={query} action="/" scroll={false} className="search-form" role="search" aria-label="Search startup pitches">
            <input
                name="query"
                defaultValue={query}
                className="search-input"
                placeholder="Search Startups"
                aria-label="Search by title, category, or founder"
                maxLength={100}
            />

            <div className="flex gap-2">
                {query && <SearchFormReset />}

                <button type="submit" className="search-btn text-white" aria-label="Search pitches">
                    <Search className="size-5" />
                </button>
            </div>
        </Form>
    )
}

export default SearchForm
