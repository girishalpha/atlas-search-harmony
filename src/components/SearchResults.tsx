
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";

interface SearchResult {
  id: string;
  score: number;
  [key: string]: any;
}

interface SearchResultsProps {
  results: SearchResult[];
  isLoading: boolean;
  totalCount?: number;
}

const SearchResults = ({ results, isLoading, totalCount = 0 }: SearchResultsProps) => {
  if (isLoading) {
    return (
      <div className="w-full space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Card key={i} className="w-full">
            <CardHeader className="pb-2">
              <Skeleton className="w-1/3 h-5" />
              <Skeleton className="w-1/2 h-4" />
            </CardHeader>
            <CardContent>
              <Skeleton className="w-full h-16" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <Card className="w-full border-dashed">
        <CardContent className="pt-6 text-center">
          <p className="text-muted-foreground">No results found. Try a different search query.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full space-y-4">
      {totalCount > 0 && (
        <p className="text-sm text-muted-foreground">
          Found {totalCount} result{totalCount !== 1 ? "s" : ""}
        </p>
      )}
      
      <ScrollArea className="h-[calc(100vh-280px)]">
        <div className="pr-4 space-y-4">
          {results.map((result) => (
            <ResultCard key={result.id} result={result} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

function ResultCard({ result }: { result: SearchResult }) {
  // Filter out common metadata fields for cleaner display
  const fieldsToDisplay = Object.entries(result).filter(
    ([key]) => !["id", "score", "_id", "__v"].includes(key)
  );

  return (
    <Card className="w-full overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">
            {result.name || result.title || `Document ${result.id.slice(0, 8)}...`}
          </CardTitle>
          <Badge variant="secondary" className="ml-2">
            Score: {result.score?.toFixed(2) || "N/A"}
          </Badge>
        </div>
        <CardDescription>
          ID: {result.id || result._id}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <pre className="p-4 overflow-auto text-sm rounded-md bg-muted max-h-60">
          {JSON.stringify(fieldsToDisplay.length > 0 ? Object.fromEntries(fieldsToDisplay) : result, null, 2)}
        </pre>
      </CardContent>
    </Card>
  );
}

export default SearchResults;
