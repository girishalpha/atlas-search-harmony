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
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Home() {
  const [collections, setCollections] = useState<string[]>([]);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCollections, setIsLoadingCollections] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchProgress, setSearchProgress] = useState<number | undefined>(undefined);
  const { toast } = useToast();

  useEffect(() => {
    const loadCollections = async () => {
      try {
        setIsLoadingCollections(true);
        const collectionsList = await searchService.getCollections();
        setCollections(collectionsList);
        setError(null);
      } catch (err) {
        setError("Failed to load collections. Please check your MongoDB connection.");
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
    setSearchProgress(0);

    try {
      const response = await searchService.search(query, collection);
      setResults(response.results);
      setSearchProgress(100);
    } catch (err) {
      setError("Search failed. Please check your query and try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
      setSearchProgress(undefined);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Toaster position="top-center" />
      <Header />

      <main className="flex-1 flex flex-col items-center px-6 py-8 gap-8">
        <div className="text-center max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-primary">
            Local Search Harmony
          </h1>
          <h2 className="text-2xl font-semibold mb-3 text-secondary-foreground">
            Advanced Data Search Utility
          </h2>
          <p className="text-muted-foreground text-lg">
            Search and analyze large-scale data with powerful text search capabilities.
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="max-w-3xl">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="w-full max-w-3xl">
          <SearchBar 
            onSearch={handleSearch} 
            collections={collections} 
            isLoading={isLoading || isLoadingCollections}
            progress={searchProgress}
          />
        </div>

        <div className="w-full max-w-[95vw] bg-white rounded-lg shadow-sm border">
          <ScrollArea className="h-[calc(100vh-300px)]">
            <div className="p-4">
              <ResultsTableView 
                results={results} 
                isLoading={isLoading}
              />
            </div>
          </ScrollArea>
        </div>
      </main>
    </div>
  );
}
