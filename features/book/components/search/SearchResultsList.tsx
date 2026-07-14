import { Book } from "../../types";
import { SearchResultItem } from "./SearchResultItem";

interface SearchResultsListProps {
  isFetching: boolean;
  results: Book[];
  onItemClick: () => void;
}

export function SearchResultsList({ isFetching, results, onItemClick }: SearchResultsListProps) {
  if (isFetching && results.length === 0) {
    return (
      <p className="text-xs text-muted-foreground text-center py-8 font-medium animate-pulse">
        در حال جستجوی کتاب‌ها...
      </p>
    );
  }

  if (!isFetching && results.length === 0) {
    return (
      <p className="text-xs text-muted-foreground text-center py-8 font-medium">
        کتابی با این مشخصات یافت نشد.
      </p>
    );
  }

  return (
    <div className="space-y-1.5">
      {results.map((book) => (
        <SearchResultItem key={book._id} book={book} onClick={onItemClick} />
      ))}
    </div>
  );
}
