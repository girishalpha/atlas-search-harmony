"use client";

import React, { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Download, Settings2, Table2, FileJson, User, Maximize2, Minimize2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileView } from "./ProfileView";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import dynamic from 'next/dynamic';
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { useFullscreen } from "@/components/ui/use-fullscreen";

// Dynamically import ReactJsonView with no SSR
const ReactJsonView = dynamic(() => import('react-json-view'), {
  ssr: false,
  loading: () => <div className="p-4">Loading JSON viewer...</div>
});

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
  const [selectedProfile, setSelectedProfile] = useState<any>(null);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const { isFullscreen, ref: fullscreenRef, toggle } = useFullscreen();

  // Safely compute all keys from results
  const allKeys = useMemo(() => {
    if (!Array.isArray(results) || results.length === 0) {
      return [];
    }
    const keys = Array.from(
      new Set(results.flatMap((result) => Object.keys(result || {})))
    ).filter(key => key !== '_id').sort();
    keys.unshift('_id');
    return keys;
  }, [results]);

  // Update visible columns when allKeys changes
  React.useEffect(() => {
    if (allKeys.length > 0) {
      setVisibleColumns(allKeys);
    }
  }, [allKeys]);

  // Safely format values
  const formatValue = (value: any): string => {
    if (value === null || value === undefined) return '';
    if (typeof value === 'object') {
      if (Array.isArray(value)) {
        return value.join(', ');
      }
      try {
        return JSON.stringify(value);
      } catch (e) {
        return '';
      }
    }
    return String(value);
  };

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction: prev?.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handleProfileNavigation = (direction: 'prev' | 'next') => {
    const currentIndex = results.findIndex(profile => profile.id === selectedProfile?.id);
    if (direction === 'next' && currentIndex < results.length - 1) {
      setSelectedProfile(results[currentIndex + 1]);
    } else if (direction === 'prev' && currentIndex > 0) {
      setSelectedProfile(results[currentIndex - 1]);
    }
  };

  const handleRowSelect = (id: string) => {
    const newSelectedRows = new Set(selectedRows);
    if (selectedRows.has(id)) {
      newSelectedRows.delete(id);
    } else {
      newSelectedRows.add(id);
    }
    setSelectedRows(newSelectedRows);
  };

  const handleSelectAll = () => {
    if (selectedRows.size === filteredResults.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(filteredResults.map(result => result._id || result.id)));
    }
  };

  const handleExport = (type: 'all' | 'selected') => {
    const dataToExport = type === 'all' ? filteredResults : 
      filteredResults.filter(result => selectedRows.has(result._id || result.id));
    
    const allKeys = Array.from(
      new Set(dataToExport.flatMap(result => Object.keys(result)))
    ).sort();

    const csv = [
      allKeys.join(','),
      ...dataToExport.map(result =>
        allKeys.map(key => {
          const value = result[key];
          if (Array.isArray(value)) {
            return `"${value.join(';')}"`;
          }
          if (value && typeof value === 'object') {
            return `"${JSON.stringify(value).replace(/"/g, '""')}"`;
          }
          if (value === null || value === undefined) {
            return '';
          }
          const stringValue = String(value);
          if (stringValue.includes(',') || stringValue.includes('"')) {
            return `"${stringValue.replace(/"/g, '""')}"`;
          }
          return stringValue;
        }).join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `search-results-${type}-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Safely compute filtered results
  const filteredResults = useMemo(() => {
    if (!Array.isArray(results)) {
      return [];
    }
    
    let filtered = results;
    
    try {
      if (Object.keys(filters).length > 0) {
        filtered = filtered.filter((result) =>
          Object.entries(filters).every(([key, value]) => {
            try {
              return formatValue(result[key]).toLowerCase().includes(value.toLowerCase());
            } catch (e) {
              return false;
            }
          })
        );
      }

      if (sortConfig) {
        filtered = [...filtered].sort((a, b) => {
          try {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];
            if (aValue === bValue) return 0;
            if (aValue === null || aValue === undefined) return 1;
            if (bValue === null || bValue === undefined) return -1;
            const comparison = aValue < bValue ? -1 : 1;
            return sortConfig.direction === 'asc' ? comparison : -comparison;
          } catch (e) {
            return 0;
          }
        });
      }
    } catch (e) {
      console.error('Error filtering/sorting results:', e);
      return results;
    }

    return filtered;
  }, [results, filters, sortConfig]);

  // Update selected profile when results change
  React.useEffect(() => {
    if (Array.isArray(results) && results.length > 0 && !selectedProfile) {
      setSelectedProfile(results[0]);
    }
  }, [results, selectedProfile]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!Array.isArray(results)) {
    return (
      <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
        <Search className="w-8 h-8 mb-2" />
        <p>Invalid results format</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-32 text-muted-foreground">
        <Search className="w-8 h-8 mb-2" />
        <p>No results found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-200px)] bg-white rounded-lg border shadow-sm" ref={fullscreenRef}>
      {/* Header Controls */}
      <div className="flex items-center justify-between p-4 border-b bg-white">
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="px-3 h-7 bg-white">
            {filteredResults.length} results found
          </Badge>
          <Tabs defaultValue="table" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-white">
              <TabsTrigger value="table" className="flex items-center gap-2 data-[state=active]:bg-gray-100">
                <Table2 className="w-4 h-4" />
                Table
              </TabsTrigger>
              <TabsTrigger value="json" className="flex items-center gap-2 data-[state=active]:bg-gray-100">
                <FileJson className="w-4 h-4" />
                JSON
              </TabsTrigger>
              <TabsTrigger value="profile" className="flex items-center gap-2 data-[state=active]:bg-gray-100">
                <User className="w-4 h-4" />
                Profile
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggle}
            className="flex items-center gap-2 hover:bg-gray-100"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-4 h-4" />
                Exit Fullscreen
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" />
                Fullscreen
              </>
            )}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="bg-white hover:bg-gray-100">
                <Settings2 className="w-4 h-4 mr-2" />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 max-h-[300px] overflow-y-auto bg-white">
              {allKeys.map((key) => (
                <DropdownMenuItem key={key} className="flex items-center gap-2 hover:bg-gray-100">
                  <Checkbox
                    checked={visibleColumns.includes(key)}
                    onCheckedChange={() => {
                      setVisibleColumns((prev) =>
                        prev.includes(key)
                          ? prev.filter((k) => k !== key)
                          : [...prev, key]
                      );
                    }}
                  />
                  <span className="truncate">{key}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="bg-white hover:bg-gray-100">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white">
              <DropdownMenuItem onClick={() => handleExport('all')} className="hover:bg-gray-100">
                Export All
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => handleExport('selected')}
                disabled={selectedRows.size === 0}
                className="hover:bg-gray-100"
              >
                Export Selected ({selectedRows.size})
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative flex-1">
        {activeTab === "table" && (
          <div className="absolute inset-0 overflow-auto">
            <Table>
              <TableHeader className="sticky top-0 z-20 border-b bg-white">
                <TableRow>
                  <TableHead className="sticky left-0 bg-white w-[50px] z-30 border-r">
                    <div className="flex items-center justify-center">
                      <Checkbox
                        checked={selectedRows.size === filteredResults.length}
                        onCheckedChange={handleSelectAll}
                      />
                    </div>
                  </TableHead>
                  <TableHead className="sticky left-[50px] bg-white w-[50px] z-30 border-r">
                    <div className="flex items-center justify-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-8 h-8 p-0 hover:bg-gray-100"
                      >
                        <User className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableHead>
                  {visibleColumns.map((key) => (
                    <TableHead key={key} className="min-w-[200px] px-4 border-r last:border-r-0 bg-white">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSort(key)}
                          className="font-medium transition-colors hover:text-primary whitespace-nowrap"
                        >
                          {key}
                          {sortConfig?.key === key && (
                            <span className="ml-1">
                              {sortConfig.direction === 'asc' ? '↑' : '↓'}
                            </span>
                          )}
                        </button>
                        <Input
                          placeholder="Filter..."
                          value={filters[key] || ''}
                          onChange={(e) => {
                            const newFilters = { ...filters };
                            if (e.target.value) {
                              newFilters[key] = e.target.value;
                            } else {
                              delete newFilters[key];
                            }
                            setFilters(newFilters);
                          }}
                          className="h-7 w-[100px]"
                        />
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredResults.map((result) => (
                  <TableRow key={result._id || result.id} className="hover:bg-gray-50">
                    <TableCell className="sticky left-0 bg-white z-20 w-[50px] border-r">
                      <div className="flex items-center justify-center">
                        <Checkbox
                          checked={selectedRows.has(result._id || result.id)}
                          onCheckedChange={() => handleRowSelect(result._id || result.id)}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="sticky left-[50px] bg-white z-20 w-[50px] border-r">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedProfile(result);
                          setActiveTab("profile");
                        }}
                        className="hover:bg-gray-100"
                      >
                        <User className="w-4 h-4" />
                      </Button>
                    </TableCell>
                    {visibleColumns.map((key) => (
                      <TableCell
                        key={key}
                        className="px-4 min-w-[200px] max-w-[300px] truncate cursor-pointer hover:bg-gray-50 border-r last:border-r-0"
                        onClick={() => setSelectedCell({ key, value: result[key] })}
                      >
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="block truncate">
                                {formatValue(result[key])}
                              </span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <div className="max-w-xs bg-white p-2 rounded shadow-lg">
                                {typeof result[key] === 'object' ? (
                                  <pre className="text-xs whitespace-pre-wrap text-gray-900">
                                    {JSON.stringify(result[key], null, 2)}
                                  </pre>
                                ) : (
                                  formatValue(result[key])
                                )}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {activeTab === "json" && (
          <div className="absolute inset-0 p-4 overflow-auto">
            <div className="p-4 border rounded-md bg-white">
              <ReactJsonView
                src={filteredResults}
                theme={{
                  base00: '#ffffff',
                  base01: '#f8f9fa',
                  base02: '#e9ecef',
                  base03: '#6c757d',
                  base04: '#adb5bd',
                  base05: '#212529',
                  base06: '#343a40',
                  base07: '#495057',
                  base08: '#dc3545',
                  base09: '#fd7e14',
                  base0A: '#ffc107',
                  base0B: '#28a745',
                  base0C: '#17a2b8',
                  base0D: '#007bff',
                  base0E: '#6f42c1',
                  base0F: '#e83e8c',
                }}
                name={false}
                displayDataTypes={false}
                enableClipboard={true}
                collapsed={2}
                indentWidth={2}
                style={{
                  backgroundColor: '#ffffff',
                  fontSize: '14px',
                  fontFamily: 'monospace',
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                }}
              />
            </div>
          </div>
        )}

        {activeTab === "profile" && selectedProfile && (
          <div className="absolute inset-0 overflow-auto">
            <ProfileView
              data={selectedProfile}
              onPrevious={() => handleProfileNavigation('prev')}
              onNext={() => handleProfileNavigation('next')}
              hasPrevious={results.findIndex(profile => profile._id === selectedProfile?._id) > 0}
              hasNext={results.findIndex(profile => profile._id === selectedProfile?._id) < results.length - 1}
            />
          </div>
        )}
      </div>

      <Dialog open={!!selectedCell} onOpenChange={() => setSelectedCell(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] bg-white">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-gray-900">{selectedCell?.key}</DialogTitle>
          </DialogHeader>
          <div className="p-6 border rounded-lg bg-white">
            {selectedCell?.value instanceof Object ? (
              <div className="space-y-4">
                <ReactJsonView
                  src={selectedCell.value}
                  theme={{
                    base00: '#ffffff',
                    base01: '#f8f9fa',
                    base02: '#e9ecef',
                    base03: '#6c757d',
                    base04: '#adb5bd',
                    base05: '#212529',
                    base06: '#343a40',
                    base07: '#495057',
                    base08: '#dc3545',
                    base09: '#fd7e14',
                    base0A: '#ffc107',
                    base0B: '#28a745',
                    base0C: '#17a2b8',
                    base0D: '#007bff',
                    base0E: '#6f42c1',
                    base0F: '#e83e8c',
                  }}
                  name={false}
                  displayDataTypes={false}
                  enableClipboard={true}
                  collapsed={2}
                  indentWidth={2}
                  style={{
                    backgroundColor: '#ffffff',
                    fontSize: '14px',
                    fontFamily: 'monospace',
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  }}
                />
              </div>
            ) : (
              <div className="text-sm break-words text-gray-900">{String(selectedCell?.value)}</div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}