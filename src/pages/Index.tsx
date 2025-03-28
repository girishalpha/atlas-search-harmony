
import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import { performAtlasSearch, getCollections } from "@/services/mongoSearchService";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import SearchResults from "@/components/SearchResults";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

interface SearchResult {
  id: string;
  score: number;
  [key: string]: any;
}

const Index = () => {
  const [collections, setCollections] = useState<string[]>([]);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCollections, setIsLoadingCollections] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCollections = async () => {
      try {
        setIsLoadingCollections(true);
        const collectionsList = await getCollections();
        setCollections(collectionsList);
        setError(null);
      } catch (err) {
        setError("Failed to load collections. Please check your MongoDB Atlas credentials.");
        console.error(err);
      } finally {
        setIsLoadingCollections(false);
      }
    };

    loadCollections();
  }, []);

  const handleSearch = async (query: string, collection: string) => {
    setIsLoading(true);
    setResults([]);
    setError(null);

    try {
      const response = await performAtlasSearch(collection, query);
      setResults(response.results);
      setTotalCount(response.totalCount);
    } catch (err) {
      setError("Search failed. Please check your query and try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Toaster position="top-center" />
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8 gap-8">
        <div className="text-center max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight mb-3">
            MongoDB Atlas Search
          </h2>
          <p className="text-muted-foreground">
            Search your MongoDB Atlas data with powerful text search capabilities.
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="max-w-3xl">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <SearchBar 
          onSearch={handleSearch} 
          collections={collections} 
          isLoading={isLoading || isLoadingCollections} 
        />

        <div className="w-full max-w-4xl">
          <SearchResults 
            results={results} 
            isLoading={isLoading}
            totalCount={totalCount}
          />
        </div>
      </main>
    </div>
  );
};

export default Index;
