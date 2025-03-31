'use client';

import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import ResultsTableView from "@/components/ResultsTableView";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { searchService, SearchResult } from "@/services/searchService";
import { useToast } from "@/components/ui/use-toast";

export default function Home() {
  const [collections, setCollections] = useState<string[]>([]);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCollections, setIsLoadingCollections] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const loadCollections = async () => {
      try {
        setIsLoadingCollections(true);
        const collectionsList = await searchService.getCollections();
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
      const response = await searchService.search(query, collection);
      setResults(response.results);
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

        <div className="w-full max-w-[95vw]">
          <ResultsTableView 
            results={results} 
            isLoading={isLoading}
          />
        </div>
      </main>
    </div>
  );
}
