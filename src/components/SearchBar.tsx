
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface SearchBarProps {
  onSearch: (query: string, collection: string) => void;
  collections: string[];
  isLoading: boolean;
}

const SearchBar = ({ onSearch, collections, isLoading }: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState(collections[0] || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && collection) {
      onSearch(query, collection);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl">
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder="Search your data..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pr-10 h-12"
          />
          <Search className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
        </div>
        
        <Select
          value={collection}
          onValueChange={setCollection}
          disabled={collections.length === 0}
        >
          <SelectTrigger className="w-full md:w-[180px] h-12">
            <SelectValue placeholder="Select collection" />
          </SelectTrigger>
          <SelectContent>
            {collections.map((col) => (
              <SelectItem key={col} value={col}>
                {col}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Button 
          type="submit" 
          className="h-12 px-6 bg-blue-600 hover:bg-blue-700"
          disabled={!query.trim() || !collection || isLoading}
        >
          {isLoading ? "Searching..." : "Search"}
        </Button>
      </div>
    </form>
  );
};

export default SearchBar;
