import { createServerFn } from "@tanstack/react-start";

import type { CandidateStatus, ContentStatus } from "@/lib/cms-types";
import { assertAdmin } from "@/fns/auth";
import * as store from "@/fns/cms-store";

// ---------------------------------------------------------------------------
// Public reads (no auth) — used by the public site. Only published items.
// ---------------------------------------------------------------------------

export const getPublishedProducts = createServerFn({ method: "GET" }).handler(async () => {
  return store.listProducts().filter((p) => p.status === "published");
});

export const getPublishedProductBySlug = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const product = store.getProductBySlug(slug);
    return product && product.status === "published" ? product : null;
  });

export const getPublishedServices = createServerFn({ method: "GET" }).handler(async () => {
  return store.listServices().filter((s) => s.status === "published");
});

export const getPublishedServiceBySlug = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const service = store.getServiceBySlug(slug);
    return service && service.status === "published" ? service : null;
  });

export const getPublishedBlogs = createServerFn({ method: "GET" }).handler(async () => {
  return store.listBlogs().filter((b) => b.status === "published");
});

export const getPublishedBlogBySlug = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const post = store.getBlogBySlug(slug);
    return post && post.status === "published" ? post : null;
  });

export const getPublishedJobs = createServerFn({ method: "GET" }).handler(async () => {
  return store.listJobs().filter((j) => j.status === "published");
});

export const getPublishedJobBySlug = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    const job = store.getJobBySlug(slug);
    return job && job.status === "published" ? job : null;
  });

// ---------------------------------------------------------------------------
// Public writes (no auth) — candidate applications & contact enquiries
// ---------------------------------------------------------------------------

export const submitApplication = createServerFn({ method: "POST" })
  .validator(
    (data: {
      fullName: string;
      email: string;
      phone: string;
      role: string;
      portfolioUrl: string;
      coverNote: string;
      resumeFileName: string | null;
    }) => data,
  )
  .handler(async ({ data }) => {
    return store.addCandidate(data);
  });

export const submitContactEnquiry = createServerFn({ method: "POST" })
  .validator(
    (data: { name: string; email: string; company: string; phone: string; message: string }) => data,
  )
  .handler(async ({ data }) => {
    return store.addEnquiry(data);
  });

// ---------------------------------------------------------------------------
// Admin reads/writes (auth required) — used by /admin/*
// ---------------------------------------------------------------------------

export const adminListProducts = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  return store.listProducts();
});

export const adminGetProduct = createServerFn({ method: "GET" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    assertAdmin();
    const product = store.listProducts().find((p) => p.id === id);
    if (!product) throw new Error("Product not found");
    return product;
  });

export const adminSaveProduct = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id?: string;
      name: string;
      category: string;
      summary: string;
      description: string;
      features: string[];
      status: ContentStatus;
    }) => data,
  )
  .handler(async ({ data }) => {
    assertAdmin();
    return store.saveProduct(data);
  });

export const adminDeleteProduct = createServerFn({ method: "POST" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    assertAdmin();
    store.deleteProduct(id);
    return { success: true as const };
  });

export const adminListServices = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  return store.listServices();
});

export const adminGetService = createServerFn({ method: "GET" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    assertAdmin();
    const service = store.listServices().find((s) => s.id === id);
    if (!service) throw new Error("Service not found");
    return service;
  });

export const adminSaveService = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id?: string;
      name: string;
      summary: string;
      description: string;
      deliverables: string[];
      status: ContentStatus;
    }) => data,
  )
  .handler(async ({ data }) => {
    assertAdmin();
    return store.saveService(data);
  });

export const adminDeleteService = createServerFn({ method: "POST" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    assertAdmin();
    store.deleteService(id);
    return { success: true as const };
  });

export const adminListBlogs = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  return store.listBlogs();
});

export const adminGetBlog = createServerFn({ method: "GET" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    assertAdmin();
    const blog = store.listBlogs().find((b) => b.id === id);
    if (!blog) throw new Error("Blog post not found");
    return blog;
  });

export const adminSaveBlog = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id?: string;
      title: string;
      category: string;
      excerpt: string;
      date: string;
      readTime: string;
      content: string[];
      status: ContentStatus;
    }) => data,
  )
  .handler(async ({ data }) => {
    assertAdmin();
    return store.saveBlog(data);
  });

export const adminDeleteBlog = createServerFn({ method: "POST" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    assertAdmin();
    store.deleteBlog(id);
    return { success: true as const };
  });

export const adminListJobs = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  return store.listJobs();
});

export const adminGetJob = createServerFn({ method: "GET" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    assertAdmin();
    const job = store.listJobs().find((j) => j.id === id);
    if (!job) throw new Error("Job not found");
    return job;
  });

export const adminSaveJob = createServerFn({ method: "POST" })
  .validator(
    (data: {
      id?: string;
      title: string;
      department: string;
      location: string;
      type: string;
      summary: string;
      responsibilities: string[];
      requirements: string[];
      status: ContentStatus;
    }) => data,
  )
  .handler(async ({ data }) => {
    assertAdmin();
    return store.saveJob(data);
  });

export const adminDeleteJob = createServerFn({ method: "POST" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    assertAdmin();
    store.deleteJob(id);
    return { success: true as const };
  });

export const adminListCandidates = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  return store.listCandidates();
});

export const adminSetCandidateStatus = createServerFn({ method: "POST" })
  .validator((data: { id: string; status: CandidateStatus }) => data)
  .handler(async ({ data }) => {
    assertAdmin();
    return store.setCandidateStatus(data.id, data.status);
  });

export const adminListEnquiries = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  return store.listEnquiries();
});

export const adminDashboardStats = createServerFn({ method: "GET" }).handler(async () => {
  assertAdmin();
  const products = store.listProducts();
  const services = store.listServices();
  const blogs = store.listBlogs();
  const jobs = store.listJobs();
  const candidates = store.listCandidates();
  const enquiries = store.listEnquiries();
  return {
    products: { total: products.length, published: products.filter((p) => p.status === "published").length },
    services: { total: services.length, published: services.filter((s) => s.status === "published").length },
    blogs: { total: blogs.length, published: blogs.filter((b) => b.status === "published").length },
    jobs: { total: jobs.length, published: jobs.filter((j) => j.status === "published").length },
    candidates: { total: candidates.length, new: candidates.filter((c) => c.status === "new").length },
    enquiries: { total: enquiries.length },
  };
});
