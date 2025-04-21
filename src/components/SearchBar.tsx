import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";

interface SearchBarProps {
  onSearch: (query: string, collection: string) => void;
  collections: string[];
  isLoading: boolean;
  progress?: number;
}

const SearchBar = ({ onSearch, collections, isLoading, progress }: SearchBarProps) => {
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState("");

  // Auto-select first collection when collections are loaded
  useEffect(() => {
    if (collections.length > 0 && !collection) {
      setCollection(collections[0]);
      // Trigger initial search with empty query and first collection
      onSearch("", collections[0]);
    }
  }, [collections, collection, onSearch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && collection) {
      onSearch(query, collection);
    }
  };

  return (
    <div className="w-full max-w-3xl space-y-4">
      <form onSubmit={handleSubmit} className="w-full">
        <div className="flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Input
              type="text"
              placeholder="Search your data..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-12 pr-10"
            />
            <Search className="absolute w-5 h-5 text-gray-400 right-3 top-3" />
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

      {isLoading && progress !== undefined && (
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Searching...</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      )}
    </div>
  );
};

export default SearchBar;