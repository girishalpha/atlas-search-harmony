"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import dynamic from 'next/dynamic';

const ReactJsonView = dynamic(() => import('react-json-view'), {
  ssr: false,
  loading: () => <div className="p-4">Loading JSON viewer...</div>
});

interface ProfileViewProps {
  data: any;
  allProfiles: any[];
  onNavigate: (direction: 'prev' | 'next') => void;
}

export default function ProfileView({ data, allProfiles, onNavigate }: ProfileViewProps) {
  const currentIndex = allProfiles.findIndex(profile => profile._id === data._id);

  return (
    <div className="flex flex-col h-full p-6 space-y-6">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">Profile Details</h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('prev')}
            disabled={currentIndex === 0}
            className="bg-white hover:bg-gray-100"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onNavigate('next')}
            disabled={currentIndex === allProfiles.length - 1}
            className="bg-white hover:bg-gray-100"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Profile Content */}
      <ScrollArea className="flex-1">
        <div className="space-y-6">
          {/* Quick Summary */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-500">ID</p>
                  <p className="text-sm font-medium text-gray-900">{data._id}</p>
                </div>
                {Object.entries(data)
                  .filter(([key]) => key !== '_id' && typeof data[key] !== 'object')
                  .slice(0, 5)
                  .map(([key, value]) => (
                    <div key={key}>
                      <p className="text-sm text-gray-500">{key}</p>
                      <p className="text-sm font-medium text-gray-900">{String(value)}</p>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* All Fields */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">All Fields</h3>
              <div className="space-y-6">
                {Object.entries(data).map(([key, value]) => (
                  <div key={key} className="border-b pb-4 last:border-b-0 last:pb-0">
                    <p className="text-sm font-medium text-gray-500 mb-2">{key}</p>
                    {typeof value === 'object' ? (
                      <div className="bg-gray-50 rounded-lg p-4">
                        <ReactJsonView
                          src={value}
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
                          collapsed={1}
                          indentWidth={2}
                          style={{
                            backgroundColor: '#f8f9fa',
                            fontSize: '14px',
                            fontFamily: 'monospace',
                            borderRadius: '0.5rem',
                          }}
                        />
                      </div>
                    ) : (
                      <p className="text-sm text-gray-900 break-words">
                        {String(value)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Raw JSON View */}
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Raw JSON</h3>
              <div className="bg-gray-50 rounded-lg">
                <ReactJsonView
                  src={data}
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
                  collapsed={1}
                  indentWidth={2}
                  style={{
                    backgroundColor: '#f8f9fa',
                    fontSize: '14px',
                    fontFamily: 'monospace',
                    padding: '1rem',
                    borderRadius: '0.5rem',
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}