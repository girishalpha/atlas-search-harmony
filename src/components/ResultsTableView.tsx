import { useState, useMemo, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChevronDown, ChevronUp, Maximize2, Download, Filter, Settings2, Search, FileJson, Table2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ResultsTableViewProps {
  results: any[];
  isLoading: boolean;
}

export default function ResultsTableView({ results, isLoading }: ResultsTableViewProps) {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [selectedCell, setSelectedCell] = useState<{ key: string; value: any } | null>(null);
  const [visibleColumns, setVisibleColumns] = useState<string[]>([]);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [activeTab, setActiveTab] = useState("table");

  // Get all unique keys from all results
  const allKeys = useMemo(() => {
    const keys = Array.from(
      new Set(results.flatMap((result) => Object.keys(result)))
    ).filter(key => key !== '_id').sort();
    keys.unshift('_id');
    return keys;
  }, [results]);

  // Initialize visible columns on first render
  useEffect(() => {
    setVisibleColumns(allKeys);
  }, [allKeys]);

  const toggleRow = (id: string) => {
    const newExpandedRows = new Set(expandedRows);
    if (expandedRows.has(id)) {
      newExpandedRows.delete(id);
    } else {
      newExpandedRows.add(id);
    }
    setExpandedRows(newExpandedRows);
  };

  const formatValue = (value: any): string => {
    if (value === null || value === undefined) return '';
    if (typeof value === 'object') {
      if (Array.isArray(value)) {
        return value.join(', ');
      }
      return JSON.stringify(value);
    }
    return String(value);
  };

  const handleCellClick = (key: string, value: any) => {
    setSelectedCell({ key, value });
  };

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev?.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleColumnToggle = (column: string) => {
    setVisibleColumns((prev) =>
      prev.includes(column)
        ? prev.filter((c) => c !== column)
        : [...prev, column]
    );
  };

  const exportToCSV = () => {
    const headers = visibleColumns.join(',');
    const rows = results.map((result) =>
      visibleColumns
        .map((key) => {
          const value = result[key];
          return typeof value === 'object'
            ? JSON.stringify(value).replace(/"/g, '""')
            : String(value).replace(/"/g, '""');
        })
        .join(',')
    );
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'search-results.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Filter and sort results
  const filteredAndSortedResults = useMemo(() => {
    let filtered = [...results];

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        filtered = filtered.filter((result) =>
          formatValue(result[key]).toLowerCase().includes(value.toLowerCase())
        );
      }
    });

    // Apply sorting
    if (sortConfig) {
      filtered.sort((a, b) => {
        const aValue = formatValue(a[sortConfig.key]);
        const bValue = formatValue(b[sortConfig.key]);
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      });
    }

    return filtered;
  }, [results, filters, sortConfig]);

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-[600px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[600px] text-muted-foreground">
        <Search className="h-12 w-12 mb-4" />
        <p className="text-lg">No results found</p>
      </div>
    );
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="space-y-1">
            <CardTitle className="flex items-center gap-2">
              Search Results
              <Badge variant="secondary" className="font-normal">
                {filteredAndSortedResults.length} {filteredAndSortedResults.length === 1 ? 'result' : 'results'}
              </Badge>
            </CardTitle>
            <CardDescription>
              {activeFiltersCount > 0 && (
                <span className="text-muted-foreground">
                  {activeFiltersCount} {activeFiltersCount === 1 ? 'filter' : 'filters'} applied
                </span>
              )}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Settings2 className="h-4 w-4 mr-2" />
                        Columns
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                      {allKeys.map((key) => (
                        <DropdownMenuItem key={key} className="flex items-center gap-2">
                          <Checkbox
                            checked={visibleColumns.includes(key)}
                            onCheckedChange={() => handleColumnToggle(key)}
                          />
                          <Label>{key}</Label>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Toggle visible columns</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm" onClick={exportToCSV}>
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Download results as CSV</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="p-0">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none bg-transparent p-0">
              <TabsTrigger value="table" className="rounded-none border-b-2 data-[state=active]:border-primary">
                <Table2 className="h-4 w-4 mr-2" />
                Table View
              </TabsTrigger>
              <TabsTrigger value="json" className="rounded-none border-b-2 data-[state=active]:border-primary">
                <FileJson className="h-4 w-4 mr-2" />
                JSON View
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="table" className="mt-0">
              <ScrollArea className="h-[600px] w-full">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="hover:bg-transparent">
                        <TableHead className="w-[50px] sticky left-0 bg-background z-10"></TableHead>
                        {visibleColumns.map((key) => (
                          <TableHead key={key} className="min-w-[200px] whitespace-nowrap bg-muted/50">
                            <div className="flex flex-col gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className="cursor-pointer hover:text-primary font-medium"
                                  onClick={() => handleSort(key)}
                                >
                                  {key}
                                  {sortConfig?.key === key && (
                                    <Badge variant="secondary" className="ml-2">
                                      {sortConfig.direction === 'asc' ? '↑' : '↓'}
                                    </Badge>
                                  )}
                                </span>
                              </div>
                              <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                  placeholder="Filter..."
                                  value={filters[key] || ''}
                                  onChange={(e) => handleFilterChange(key, e.target.value)}
                                  className="h-8 pl-8"
                                />
                              </div>
                            </div>
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredAndSortedResults.map((result, index) => (
                        <TableRow key={result._id || index} className="group">
                          <TableCell className="sticky left-0 bg-background z-10">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => toggleRow(result._id || index.toString())}
                              className="opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              {expandedRows.has(result._id || index.toString()) ? (
                                <ChevronUp className="h-4 w-4" />
                              ) : (
                                <ChevronDown className="h-4 w-4" />
                              )}
                            </Button>
                          </TableCell>
                          {visibleColumns.map((key) => (
                            <TableCell 
                              key={key} 
                              className="min-w-[200px] cursor-pointer group-hover:bg-muted/50 transition-colors"
                              onClick={() => handleCellClick(key, result[key])}
                            >
                              <div className="flex items-center gap-2">
                                <span className="truncate flex-1">
                                  {formatValue(result[key])}
                                </span>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <Maximize2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="json" className="mt-0">
              <ScrollArea className="h-[600px]">
                <pre className="bg-muted p-4 rounded-md overflow-auto">
                  {JSON.stringify(filteredAndSortedResults, null, 2)}
                </pre>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Dialog open={!!selectedCell} onOpenChange={() => setSelectedCell(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span>{selectedCell?.key}</span>
              <Badge variant="secondary">
                {typeof selectedCell?.value === 'object' ? 'Object' : typeof selectedCell?.value}
              </Badge>
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <pre className="bg-muted p-4 rounded-md overflow-auto whitespace-pre-wrap">
              {selectedCell?.value ? JSON.stringify(selectedCell.value, null, 2) : ''}
            </pre>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
} 