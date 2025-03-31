"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Mail, Phone, MapPin, Globe, Linkedin, Facebook, Twitter, Github, Briefcase, GraduationCap, Award, Code, Languages, Building2, Users, Calendar, DollarSign, Globe2, FileJson } from "lucide-react";
import dynamic from 'next/dynamic';

const ReactJsonView = dynamic(() => import('react-json-view'), { ssr: false });

interface ProfileData {
  fullName?: string;
  jobTitle?: string;
  location?: string;
  summary?: string;
  skills?: string[];
  interests?: string[];
  languages?: string[];
  currentPosition?: {
    company?: string;
    role?: string;
    startDate?: string;
    summary?: string;
    industry?: string[];
  };
  companyInfo?: {
    name?: string;
    size?: string;
    industry?: string;
    founded?: string;
    estimatedSalary?: string;
    socialLinks?: {
      linkedin?: string;
      facebook?: string;
      twitter?: string;
      github?: string;
    };
  };
  experience?: Array<{
    company?: string;
    role?: string;
    startDate?: string;
    endDate?: string;
    summary?: string;
  }>;
  education?: Array<{
    school?: string;
    degree?: string;
    field?: string;
    startDate?: string;
    endDate?: string;
    summary?: string;
  }>;
  certifications?: Array<{
    name?: string;
    issuer?: string;
    date?: string;
    url?: string;
  }>;
  contact?: {
    email?: string;
    phone?: string;
    address?: string;
    socialLinks?: {
      linkedin?: string;
      facebook?: string;
      twitter?: string;
      github?: string;
    };
  };
}

interface ProfileViewProps {
  data: ProfileData;
  onPrevious?: () => void;
  onNext?: () => void;
  hasPrevious?: boolean;
  hasNext?: boolean;
}

export function ProfileView({ data, onPrevious, onNext, hasPrevious, hasNext }: ProfileViewProps) {
  const [isRawExpanded, setIsRawExpanded] = React.useState(false);

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      {/* Sticky Navigation */}
      <div className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <button
            onClick={onPrevious}
            disabled={!hasPrevious}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>
          <button
            onClick={onNext}
            disabled={!hasNext}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="relative bg-white rounded-lg shadow-sm overflow-hidden mb-8">
          <div className="h-48 bg-gradient-to-r from-blue-500 to-blue-600" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-end gap-6">
              <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(data.fullName || "")}&background=random`}
                  alt={data.fullName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900">{data.fullName}</h1>
                <p className="text-xl text-gray-600">{data.jobTitle}</p>
                <div className="flex items-center gap-4 mt-2 text-gray-500">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{data.location}</span>
                  </div>
                  {data.contact?.email && (
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      <span>{data.contact.email}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="md:sticky md:top-[72px] h-fit space-y-6">
            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-4">
                {data.contact?.socialLinks && (
                  <div className="flex items-center gap-4">
                    {data.contact.socialLinks.linkedin && (
                      <a
                        href={data.contact.socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Linkedin className="w-6 h-6" />
                      </a>
                    )}
                    {data.contact.socialLinks.facebook && (
                      <a
                        href={data.contact.socialLinks.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700"
                      >
                        <Facebook className="w-6 h-6" />
                      </a>
                    )}
                    {data.contact.socialLinks.twitter && (
                      <a
                        href={data.contact.socialLinks.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-500"
                      >
                        <Twitter className="w-6 h-6" />
                      </a>
                    )}
                    {data.contact.socialLinks.github && (
                      <a
                        href={data.contact.socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-800 hover:text-gray-900"
                      >
                        <Github className="w-6 h-6" />
                      </a>
                    )}
                  </div>
                )}
                {data.contact?.email && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-5 h-5" />
                    <span>{data.contact.email}</span>
                  </div>
                )}
                {data.contact?.phone && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-5 h-5" />
                    <span>{data.contact.phone}</span>
                  </div>
                )}
                {data.contact?.address && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-5 h-5" />
                    <span>{data.contact.address}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Skills & Languages */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills & Languages</h2>
              <div className="space-y-4">
                {Array.isArray(data.skills) && data.skills.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {data.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {Array.isArray(data.languages) && data.languages.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Languages</h3>
                    <div className="flex flex-wrap gap-2">
                      {data.languages.map((language, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                        >
                          {language}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {Array.isArray(data.interests) && data.interests.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">Interests</h3>
                    <div className="flex flex-wrap gap-2">
                      {data.interests.map((interest, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="md:col-span-2 space-y-6">
            {/* Current Position */}
            {data.currentPosition && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Current Position</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Briefcase className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-gray-900">{data.currentPosition.role}</h3>
                      <p className="text-gray-600">{data.currentPosition.company}</p>
                      <p className="text-sm text-gray-500 mt-1">{data.currentPosition.startDate}</p>
                      {data.currentPosition.summary && (
                        <p className="mt-2 text-gray-600">{data.currentPosition.summary}</p>
                      )}
                      {data.currentPosition.industry && data.currentPosition.industry.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {data.currentPosition.industry.map((industry, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-sm"
                            >
                              {industry}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Company Information */}
            {data.companyInfo && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Company Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Company Name</p>
                      <p className="text-gray-900">{data.companyInfo.name}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Company Size</p>
                      <p className="text-gray-900">{data.companyInfo.size}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Code className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Industry</p>
                      <p className="text-gray-900">{data.companyInfo.industry}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Founded</p>
                      <p className="text-gray-900">{data.companyInfo.founded}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-500">Estimated Salary</p>
                      <p className="text-gray-900">{data.companyInfo.estimatedSalary}</p>
                    </div>
                  </div>
                  {data.companyInfo.socialLinks && (
                    <div className="flex items-center gap-3">
                      <Globe2 className="w-5 h-5 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-500">Social Links</p>
                        <div className="flex gap-2 mt-1">
                          {data.companyInfo.socialLinks.linkedin && (
                            <a
                              href={data.companyInfo.socialLinks.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Linkedin className="w-5 h-5" />
                            </a>
                          )}
                          {data.companyInfo.socialLinks.facebook && (
                            <a
                              href={data.companyInfo.socialLinks.facebook}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Facebook className="w-5 h-5" />
                            </a>
                          )}
                          {data.companyInfo.socialLinks.twitter && (
                            <a
                              href={data.companyInfo.socialLinks.twitter}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-400 hover:text-blue-500"
                            >
                              <Twitter className="w-5 h-5" />
                            </a>
                          )}
                          {data.companyInfo.socialLinks.github && (
                            <a
                              href={data.companyInfo.socialLinks.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-800 hover:text-gray-900"
                            >
                              <Github className="w-5 h-5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Experience */}
            {data.experience && data.experience.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Experience</h2>
                <div className="space-y-6">
                  {data.experience.map((exp, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Briefcase className="w-6 h-6 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{exp.role}</h3>
                        <p className="text-gray-600">{exp.company}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          {exp.startDate} - {exp.endDate || "Present"}
                        </p>
                        {exp.summary && <p className="mt-2 text-gray-600">{exp.summary}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {data.education && data.education.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Education</h2>
                <div className="space-y-6">
                  {data.education.map((edu, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <GraduationCap className="w-6 h-6 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{edu.degree}</h3>
                        <p className="text-gray-600">{edu.school}</p>
                        <p className="text-sm text-gray-500 mt-1">
                          {edu.startDate} - {edu.endDate || "Present"}
                        </p>
                        {edu.field && (
                          <p className="text-sm text-gray-600 mt-1">Field of Study: {edu.field}</p>
                        )}
                        {edu.summary && <p className="mt-2 text-gray-600">{edu.summary}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {data.certifications && data.certifications.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Certifications</h2>
                <div className="space-y-4">
                  {data.certifications.map((cert, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Award className="w-6 h-6 text-gray-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{cert.name}</h3>
                        <p className="text-gray-600">{cert.issuer}</p>
                        <p className="text-sm text-gray-500 mt-1">{cert.date}</p>
                        {cert.url && (
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:text-blue-700 text-sm mt-2 inline-block"
                          >
                            View Certificate
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Raw Data */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <button
                onClick={() => setIsRawExpanded(!isRawExpanded)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
              >
                <FileJson className="w-5 h-5" />
                <span className="font-medium">Raw Data</span>
              </button>
              {isRawExpanded && (
                <div className="mt-4">
                  <ReactJsonView
                    src={data}
                    name={false}
                    theme="monokai"
                    displayDataTypes={false}
                    enableClipboard={false}
                    style={{ backgroundColor: "transparent" }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}