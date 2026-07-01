// Shared CMS content types — used by both the public site and the admin dashboard.

export type ContentStatus = "published" | "draft";

export type CmsProduct = {
  id: string;
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  status: ContentStatus;
  updatedAt: string;
};

export type CmsService = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  deliverables: string[];
  status: ContentStatus;
  updatedAt: string;
};

export type CmsBlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string[];
  status: ContentStatus;
  updatedAt: string;
};

export type CmsJob = {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  status: ContentStatus;
  updatedAt: string;
};

export type CandidateStatus = "new" | "reviewed";

export type CmsCandidate = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  portfolioUrl: string;
  coverNote: string;
  resumeFileName: string | null;
  status: CandidateStatus;
  createdAt: string;
};

export type CmsContactEnquiry = {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  createdAt: string;
};
