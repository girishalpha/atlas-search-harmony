"use client";

import React from 'react';
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, ChevronRight, MapPin, Briefcase, Mail, Phone, Globe, Calendar, Building2, 
  Users, DollarSign, GraduationCap, Award, Bookmark, Linkedin, Facebook, Twitter, Github,
  Languages, Clock, User, CalendarDays, Hash, AtSign, Maximize2, Minimize2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import dynamic from 'next/dynamic';
import { useFullscreen } from "@/components/ui/use-fullscreen";

const ReactJsonView = dynamic(() => import('react-json-view'), {
  ssr: false,
  loading: () => <div className="p-4">Loading JSON viewer...</div>
});

interface ProfileViewProps {
  data: any;
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
}

export function ProfileView({ data, onPrevious, onNext, hasPrevious, hasNext }: ProfileViewProps) {
  const [isRawExpanded, setIsRawExpanded] = React.useState(false);
  const { isFullscreen, ref: fullscreenRef, toggle } = useFullscreen();
  
  // Helper function to format date strings
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long'
      });
    } catch (e) {
      return dateStr;
    }
  };

  // Helper function to check if a value exists and is not empty
  const hasValue = (value: any) => {
    if (Array.isArray(value)) {
      return value.length > 0;
    }
    if (typeof value === 'object' && value !== null) {
      return Object.keys(value).length > 0;
    }
    return value && String(value).trim() !== '';
  };

  // Helper function to safely render arrays
  const safeRenderArray = (arr: any, renderFn: (item: any, index: number) => React.ReactNode) => {
    if (!Array.isArray(arr)) return null;
    return arr.map(renderFn);
  };

  // Helper function to safely get name
  const getFullName = () => {
    const nameParts = [data.first_name, data.middle_name, data.last_name].filter(Boolean);
    return nameParts.length > 0 ? nameParts.join(' ') : 'No Name Available';
  };

  // Helper function to safely render social links
  const renderSocialLink = (url: string | undefined, icon: React.ReactNode, platform: string, baseUrl?: string) => {
    if (!hasValue(url)) return null;
    const fullUrl = baseUrl ? `https://${url}` : url;
    return (
      <div className="flex items-center gap-2">
        {icon}
        <a href={fullUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          {platform} Profile
        </a>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-gray-50" ref={fullscreenRef}>
      {/* Sticky Navigation Header */}
      <div className="flex-none bg-white border-b shadow-sm">
        <div className="container flex items-center justify-between py-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggle}
            className="flex items-center gap-2"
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
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onPrevious}
              disabled={!hasPrevious}
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onNext}
              disabled={!hasNext}
            >
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Profile Header */}
        <div className="bg-white border-b">
          <div className="h-48 bg-gradient-to-r from-primary/10 to-primary/5"></div>
          <div className="container pb-6">
            <div className="flex items-start gap-8 -mt-16">
              <Avatar className="w-40 h-40 border-4 border-white shadow-lg">
                <AvatarFallback className="text-4xl bg-primary/10">
                  {(data.first_name?.[0] || '') + (data.last_name?.[0] || '')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 pt-16">
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900">{getFullName()}</h1>
                  <div className="flex items-center gap-2 mt-2 text-gray-600">
                    {hasValue(data.job_title) && (
                      <>
                        <Briefcase className="w-5 h-5" />
                        <span className="text-lg">{data.job_title}</span>
                      </>
                    )}
                    {hasValue(data.location_name) && (
                      <>
                        <span>•</span>
                        <MapPin className="w-5 h-5" />
                        <span className="text-lg">{data.location_name}</span>
                      </>
                    )}
                  </div>
                  {hasValue(data.summary) && (
                    <p className="max-w-3xl mt-4 text-lg leading-relaxed text-gray-600">{data.summary}</p>
                  )}
                </div>
                
                {/* Quick Stats */}
                <div className="flex items-center gap-8 mt-6 text-gray-600">
                  {hasValue(data.linkedin_connections) && (
                    <div className="flex items-center gap-2">
                      <Linkedin className="w-5 h-5" />
                      <span className="text-base">{data.linkedin_connections} connections</span>
                    </div>
                  )}
                  {hasValue(data.inferred_years_experience) && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      <span className="text-base">{data.inferred_years_experience} years experience</span>
                    </div>
                  )}
                  {hasValue(data.birth_year) && (
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-5 h-5" />
                      <span className="text-base">Born {data.birth_year}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container py-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Left Column - Contact & Basic Info */}
            <div className="space-y-8 md:sticky md:top-4 h-fit">
              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <User className="w-5 h-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Professional Profiles */}
                  <div className="space-y-3">
                    {renderSocialLink(data.linkedin_url, <Linkedin className="w-4 h-4 text-[#0077B5]" />, 'LinkedIn', 'https://')}
                    {renderSocialLink(data.github_url, <Github className="w-4 h-4 text-[#333]" />, 'GitHub')}
                    {renderSocialLink(data.twitter_url, <Twitter className="w-4 h-4 text-[#1DA1F2]" />, 'Twitter')}
                    {renderSocialLink(data.facebook_url, <Facebook className="w-4 h-4 text-[#1877F2]" />, 'Facebook', 'https://')}
                  </div>

                  <Separator />

                  {/* Contact Details */}
                  {hasValue(data.work_email) && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-500" />
                      <a href={`mailto:${data.work_email}`} className="text-primary hover:underline">
                        {data.work_email}
                      </a>
                    </div>
                  )}
                  {hasValue(data.mobile_phone) && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span>{data.mobile_phone}</span>
                    </div>
                  )}
                  {hasValue(data.location_street_address) && (
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 mt-1 text-gray-500" />
                      <div>
                        <p>{data.location_street_address}</p>
                        {data.location_address_line_2 && <p>{data.location_address_line_2}</p>}
                        <p>
                          {[data.location_locality, data.location_region, data.location_postal_code]
                            .filter(Boolean)
                            .join(', ')}
                        </p>
                        {data.location_country && <p>{data.location_country}</p>}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Skills & Languages */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Award className="w-5 h-5" />
                    Skills & Languages
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Skills */}
                  {(hasValue(data.skills) || hasValue(data.interests)) && (
                    <div>
                      <h3 className="mb-2 font-medium text-gray-900">Skills & Interests</h3>
                      <div className="flex flex-wrap gap-2">
                        {safeRenderArray(data.skills, (skill: string, index: number) => (
                          <Badge key={`skill-${index}`} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                        {safeRenderArray(data.interests, (interest: string, index: number) => (
                          <Badge key={`interest-${index}`} variant="outline">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Languages */}
                  {hasValue(data.languages) && (
                    <>
                      <Separator />
                      <div>
                        <h3 className="flex items-center gap-2 mb-2 font-medium text-gray-900">
                          <Languages className="w-4 h-4" />
                          Languages
                        </h3>
                        <div className="space-y-2">
                          {typeof data.languages === 'object' ? (
                            <ReactJsonView
                              src={data.languages}
                              theme="rjv-default"
                              name={false}
                              collapsed={2}
                              enableClipboard={false}
                            />
                          ) : (
                            <p className="text-gray-600">{String(data.languages)}</p>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Middle Column - Experience & Education */}
            <div className="space-y-8 md:col-span-2">
              {/* Current Position */}
              {hasValue(data.job_title) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Briefcase className="w-5 h-5" />
                      Current Position
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded bg-primary/10">
                        <Building2 className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{data.job_title}</h3>
                        <p className="text-gray-600">{data.job_company_name}</p>
                        {hasValue(data.job_start_date) && (
                          <p className="text-sm text-gray-500">
                            {formatDate(data.job_start_date)} - Present
                          </p>
                        )}
                        {hasValue(data.job_summary) && (
                          <p className="mt-2 text-gray-700">{data.job_summary}</p>
                        )}
                        <div className="flex flex-wrap gap-2 mt-3">
                          {[data.industry, data.job_title_role, data.job_title_sub_role]
                            .filter(Boolean)
                            .map((badge, index) => (
                              <Badge key={index} variant="outline">{badge}</Badge>
                            ))
                          }
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Company Details */}
              {hasValue(data.job_company_name) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Building2 className="w-5 h-5" />
                      Company Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        {hasValue(data.job_company_size) && (
                          <div>
                            <div className="flex items-center gap-2 text-gray-700">
                              <Users className="w-4 h-4" />
                              <span className="font-medium">Company Size</span>
                            </div>
                            <p className="mt-1 text-gray-600">{data.job_company_size} employees</p>
                          </div>
                        )}
                        {hasValue(data.job_company_industry) && (
                          <div>
                            <div className="flex items-center gap-2 text-gray-700">
                              <Briefcase className="w-4 h-4" />
                              <span className="font-medium">Industry</span>
                            </div>
                            <p className="mt-1 text-gray-600">{data.job_company_industry}</p>
                          </div>
                        )}
                      </div>
                      <div className="space-y-4">
                        {hasValue(data.job_company_founded) && (
                          <div>
                            <div className="flex items-center gap-2 text-gray-700">
                              <Calendar className="w-4 h-4" />
                              <span className="font-medium">Founded</span>
                            </div>
                            <p className="mt-1 text-gray-600">{data.job_company_founded}</p>
                          </div>
                        )}
                        {hasValue(data.inferred_salary) && (
                          <div>
                            <div className="flex items-center gap-2 text-gray-700">
                              <DollarSign className="w-4 h-4" />
                              <span className="font-medium">Estimated Salary</span>
                            </div>
                            <p className="mt-1 text-gray-600">{data.inferred_salary}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Company Social Links */}
                    {(hasValue(data.job_company_linkedin_url) || 
                      hasValue(data.job_company_facebook_url) || 
                      hasValue(data.job_company_twitter_url)) && (
                      <>
                        <Separator className="my-4" />
                        <div className="flex gap-4">
                          {hasValue(data.job_company_linkedin_url) && (
                            <a 
                              href={data.job_company_linkedin_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#0077B5] hover:text-[#0077B5]/80"
                            >
                              <Linkedin className="w-5 h-5" />
                            </a>
                          )}
                          {hasValue(data.job_company_facebook_url) && (
                            <a 
                              href={data.job_company_facebook_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#1877F2] hover:text-[#1877F2]/80"
                            >
                              <Facebook className="w-5 h-5" />
                            </a>
                          )}
                          {hasValue(data.job_company_twitter_url) && (
                            <a 
                              href={data.job_company_twitter_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#1DA1F2] hover:text-[#1DA1F2]/80"
                            >
                              <Twitter className="w-5 h-5" />
                            </a>
                          )}
                        </div>
                      </>
                    )}

                    {/* Company Location */}
                    {(hasValue(data.job_company_location_street_address) || 
                      hasValue(data.job_company_location_locality)) && (
                      <>
                        <Separator className="my-4" />
                        <div>
                          <div className="flex items-center gap-2 mb-2 text-gray-700">
                            <MapPin className="w-4 h-4" />
                            <span className="font-medium">Location</span>
                          </div>
                          <p className="text-gray-600">
                            {data.job_company_location_street_address && (
                              <>{data.job_company_location_street_address}<br /></>
                            )}
                            {data.job_company_location_address_line_2 && (
                              <>{data.job_company_location_address_line_2}<br /></>
                            )}
                            {[
                              data.job_company_location_locality,
                              data.job_company_location_region,
                              data.job_company_location_postal_code
                            ].filter(Boolean).join(', ')}
                            {data.job_company_location_country && (
                              <><br />{data.job_company_location_country}</>
                            )}
                          </p>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Experience & Education */}
              {(hasValue(data.experience) || hasValue(data.education)) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <GraduationCap className="w-5 h-5" />
                      Experience & Education
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Experience */}
                    {hasValue(data.experience) && (
                      <div>
                        <h3 className="mb-3 font-medium text-gray-900">Experience</h3>
                        <div className="pl-4 border-l-2 border-gray-200">
                          {typeof data.experience === 'object' ? (
                            <ReactJsonView
                              src={data.experience}
                              theme="rjv-default"
                              name={false}
                              collapsed={2}
                              enableClipboard={false}
                            />
                          ) : (
                            <p className="text-gray-700">{String(data.experience)}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Education */}
                    {hasValue(data.education) && (
                      <>
                        {hasValue(data.experience) && <Separator className="my-4" />}
                        <div>
                          <h3 className="mb-3 font-medium text-gray-900">Education</h3>
                          <div className="pl-4 border-l-2 border-gray-200">
                            {typeof data.education === 'object' ? (
                              <ReactJsonView
                                src={data.education}
                                theme="rjv-default"
                                name={false}
                                collapsed={2}
                                enableClipboard={false}
                              />
                            ) : (
                              <p className="text-gray-700">{String(data.education)}</p>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Certifications */}
              {hasValue(data.certifications) && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Award className="w-5 h-5" />
                      Certifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {typeof data.certifications === 'object' ? (
                      <ReactJsonView
                        src={data.certifications}
                        theme="rjv-default"
                        name={false}
                        collapsed={2}
                        enableClipboard={false}
                      />
                    ) : (
                      <p className="text-gray-700">{String(data.certifications)}</p>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Raw Data (Expandable) */}
              <Card>
                <CardHeader 
                  className="transition-colors cursor-pointer hover:bg-gray-50" 
                  onClick={() => setIsRawExpanded(!isRawExpanded)}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Hash className="w-5 h-5" />
                      Raw Data
                    </CardTitle>
                    <Button variant="ghost" size="sm">
                      {isRawExpanded ? 'Collapse' : 'Expand'}
                    </Button>
                  </div>
                </CardHeader>
                {isRawExpanded && (
                  <CardContent>
                    <div className="rounded-lg bg-gray-50">
                      <ReactJsonView
                        src={data}
                        theme="rjv-default"
                        name={false}
                        collapsed={2}
                        enableClipboard={true}
                        style={{
                          backgroundColor: 'transparent',
                          padding: '1rem',
                        }}
                      />
                    </div>
                  </CardContent>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}