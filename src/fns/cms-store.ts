// SERVER ONLY. This module touches the filesystem and must only be imported
// from inside `createServerFn` handlers (src/fns/cms.ts) — never from
// route components. TanStack Start splits server-fn handler code into the
// server bundle, so `node:fs` here never reaches the client.
//
// Storage is a flat JSON file per resource under /data. This is a simple
// stand-in for a real database (Mongo/Postgres) — swap `readAll`/`writeAll`
// for real queries later without touching the server-fn call sites.
//
// NOTE: seed data (from src/lib/mock-data.ts) is only written the first time
// a resource file doesn't exist yet. If you've already run the app before
// and have a populated /data folder, editing mock-data.ts won't change what
// you see — delete the relevant file(s) in /data (or the whole /data folder)
// and restart the dev server to pick up new/updated seed entries.

import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import { blogPosts, jobListings, products, services } from "@/lib/mock-data";
import type {
  CandidateStatus,
  CmsBlogPost,
  CmsCandidate,
  CmsContactEnquiry,
  CmsJob,
  CmsProduct,
  CmsService,
  ContentStatus,
} from "@/lib/cms-types";

const DATA_DIR = join(process.cwd(), "data");

function ensureDataDir() {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
}

function readAll<T>(file: string, seed: () => T[]): T[] {
  ensureDataDir();
  const path = join(DATA_DIR, file);
  if (!existsSync(path)) {
    const seeded = seed();
    writeFileSync(path, JSON.stringify(seeded, null, 2), "utf-8");
    return seeded;
  }
  try {
    return JSON.parse(readFileSync(path, "utf-8")) as T[];
  } catch {
    const seeded = seed();
    writeFileSync(path, JSON.stringify(seeded, null, 2), "utf-8");
    return seeded;
  }
}

function writeAll<T>(file: string, data: T[]) {
  ensureDataDir();
  const path = join(DATA_DIR, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(data, null, 2), "utf-8");
}

const now = () => new Date().toISOString();

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// ---------------------------------------------------------------------------
// Products
// ---------------------------------------------------------------------------

const PRODUCTS_FILE = "products.json";

function seedProducts(): CmsProduct[] {
  return products.map((p) => ({ ...p, id: randomUUID(), status: "published", updatedAt: now() }));
}

export function listProducts(): CmsProduct[] {
  return readAll(PRODUCTS_FILE, seedProducts);
}

export function getProductBySlug(slug: string): CmsProduct | undefined {
  return listProducts().find((p) => p.slug === slug);
}

export function saveProduct(input: {
  id?: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  features: string[];
  status: ContentStatus;
}): CmsProduct {
  const all = listProducts();
  const slug = slugify(input.name);
  if (input.id) {
    const idx = all.findIndex((p) => p.id === input.id);
    if (idx === -1) throw new Error("Product not found");
    const updated: CmsProduct = { ...all[idx], ...input, slug, updatedAt: now() };
    all[idx] = updated;
    writeAll(PRODUCTS_FILE, all);
    return updated;
  }
  const created: CmsProduct = { ...input, id: randomUUID(), slug, updatedAt: now() };
  all.unshift(created);
  writeAll(PRODUCTS_FILE, all);
  return created;
}

export function deleteProduct(id: string) {
  const all = listProducts().filter((p) => p.id !== id);
  writeAll(PRODUCTS_FILE, all);
}

// ---------------------------------------------------------------------------
// Services
// ---------------------------------------------------------------------------

const SERVICES_FILE = "services.json";

function seedServices(): CmsService[] {
  return services.map((s) => ({ ...s, id: randomUUID(), status: "published", updatedAt: now() }));
}

export function listServices(): CmsService[] {
  return readAll(SERVICES_FILE, seedServices);
}

export function getServiceBySlug(slug: string): CmsService | undefined {
  return listServices().find((s) => s.slug === slug);
}

export function saveService(input: {
  id?: string;
  name: string;
  summary: string;
  description: string;
  deliverables: string[];
  status: ContentStatus;
}): CmsService {
  const all = listServices();
  const slug = slugify(input.name);
  if (input.id) {
    const idx = all.findIndex((s) => s.id === input.id);
    if (idx === -1) throw new Error("Service not found");
    const updated: CmsService = { ...all[idx], ...input, slug, updatedAt: now() };
    all[idx] = updated;
    writeAll(SERVICES_FILE, all);
    return updated;
  }
  const created: CmsService = { ...input, id: randomUUID(), slug, updatedAt: now() };
  all.unshift(created);
  writeAll(SERVICES_FILE, all);
  return created;
}

export function deleteService(id: string) {
  const all = listServices().filter((s) => s.id !== id);
  writeAll(SERVICES_FILE, all);
}

// ---------------------------------------------------------------------------
// Blog posts
// ---------------------------------------------------------------------------

const BLOGS_FILE = "blogs.json";

function seedBlogs(): CmsBlogPost[] {
  return blogPosts.map((b) => ({ ...b, id: randomUUID(), status: "published", updatedAt: now() }));
}

export function listBlogs(): CmsBlogPost[] {
  return readAll(BLOGS_FILE, seedBlogs);
}

export function getBlogBySlug(slug: string): CmsBlogPost | undefined {
  return listBlogs().find((b) => b.slug === slug);
}

export function saveBlog(input: {
  id?: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string[];
  status: ContentStatus;
}): CmsBlogPost {
  const all = listBlogs();
  const slug = slugify(input.title);
  if (input.id) {
    const idx = all.findIndex((b) => b.id === input.id);
    if (idx === -1) throw new Error("Blog post not found");
    const updated: CmsBlogPost = { ...all[idx], ...input, slug, updatedAt: now() };
    all[idx] = updated;
    writeAll(BLOGS_FILE, all);
    return updated;
  }
  const created: CmsBlogPost = { ...input, id: randomUUID(), slug, updatedAt: now() };
  all.unshift(created);
  writeAll(BLOGS_FILE, all);
  return created;
}

export function deleteBlog(id: string) {
  const all = listBlogs().filter((b) => b.id !== id);
  writeAll(BLOGS_FILE, all);
}

// ---------------------------------------------------------------------------
// Career jobs
// ---------------------------------------------------------------------------

const JOBS_FILE = "jobs.json";

function seedJobs(): CmsJob[] {
  return jobListings.map((j) => ({ ...j, id: randomUUID(), status: "published", updatedAt: now() }));
}

export function listJobs(): CmsJob[] {
  return readAll(JOBS_FILE, seedJobs);
}

export function getJobBySlug(slug: string): CmsJob | undefined {
  return listJobs().find((j) => j.slug === slug);
}

export function saveJob(input: {
  id?: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  status: ContentStatus;
}): CmsJob {
  const all = listJobs();
  const slug = slugify(input.title);
  if (input.id) {
    const idx = all.findIndex((j) => j.id === input.id);
    if (idx === -1) throw new Error("Job not found");
    const updated: CmsJob = { ...all[idx], ...input, slug, updatedAt: now() };
    all[idx] = updated;
    writeAll(JOBS_FILE, all);
    return updated;
  }
  const created: CmsJob = { ...input, id: randomUUID(), slug, updatedAt: now() };
  all.unshift(created);
  writeAll(JOBS_FILE, all);
  return created;
}

export function deleteJob(id: string) {
  const all = listJobs().filter((j) => j.id !== id);
  writeAll(JOBS_FILE, all);
}

// ---------------------------------------------------------------------------
// Candidates (job applications submitted via /career/apply)
// ---------------------------------------------------------------------------

const CANDIDATES_FILE = "candidates.json";

export function listCandidates(): CmsCandidate[] {
  return readAll(CANDIDATES_FILE, () => []);
}

export function addCandidate(input: {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  portfolioUrl: string;
  coverNote: string;
  resumeFileName: string | null;
}): CmsCandidate {
  const all = listCandidates();
  const created: CmsCandidate = { ...input, id: randomUUID(), status: "new", createdAt: now() };
  all.unshift(created);
  writeAll(CANDIDATES_FILE, all);
  return created;
}

export function setCandidateStatus(id: string, status: CandidateStatus): CmsCandidate {
  const all = listCandidates();
  const idx = all.findIndex((c) => c.id === id);
  if (idx === -1) throw new Error("Candidate not found");
  const updated: CmsCandidate = { ...all[idx], status };
  all[idx] = updated;
  writeAll(CANDIDATES_FILE, all);
  return updated;
}

// ---------------------------------------------------------------------------
// Contact enquiries (submissions from /contact)
// ---------------------------------------------------------------------------

const ENQUIRIES_FILE = "enquiries.json";

export function listEnquiries(): CmsContactEnquiry[] {
  return readAll(ENQUIRIES_FILE, () => []);
}

export function addEnquiry(input: {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
}): CmsContactEnquiry {
  const all = listEnquiries();
  const created: CmsContactEnquiry = { ...input, id: randomUUID(), createdAt: now() };
  all.unshift(created);
  writeAll(ENQUIRIES_FILE, all);
  return created;
}
