import { prisma } from "@/lib/db/client";
import bcrypt from "bcryptjs";
import { getDefaultStore } from "../lib/cms/store/seed";

async function main() {
  console.log("Seeding database...");

  const store = getDefaultStore();
  const passwordHash = await bcrypt.hash("Admin@12345", 12);

  for (const user of store.users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        email: user.email,
        name: user.name,
        passwordHash: user.email === "admin@fdn.org" ? passwordHash : user.passwordHash,
        role: user.role,
        customPermissions: user.customPermissions ?? [],
        avatar: user.avatar,
        active: user.active,
      },
    });
  }

  for (const page of store.pages) {
    await prisma.page.upsert({
      where: { slug_locale: { slug: page.slug, locale: page.locale } },
      update: {},
      create: {
        slug: page.slug, title: page.title, content: page.content,
        status: page.status, locale: page.locale,
        seoTitle: page.seo.title, seoDescription: page.seo.description,
        seoKeywords: page.seo.keywords, ogImage: page.seo.ogImage,
        publishedAt: page.publishedAt ? new Date(page.publishedAt) : null,
      },
    });
  }

  for (const service of store.services) {
    await prisma.service.upsert({
      where: { slug_locale: { slug: service.slug, locale: service.locale } },
      update: {},
      create: {
        slug: service.slug, title: service.title, shortTitle: service.shortTitle,
        category: service.category, description: service.description,
        icon: service.icon, heroImage: service.heroImage,
        status: service.status, locale: service.locale,
        seoTitle: service.seo.title, seoDescription: service.seo.description,
        seoKeywords: service.seo.keywords,
      },
    });
  }

  for (const project of store.projects) {
    await prisma.project.upsert({
      where: { slug_locale: { slug: project.slug, locale: project.locale } },
      update: {},
      create: {
        slug: project.slug, title: project.title, client: project.client,
        category: project.category, description: project.description,
        location: project.location, heroImage: project.heroImage,
        gallery: project.gallery, timeline: project.timeline, downloads: project.downloads,
        status: project.status, featured: project.featured, locale: project.locale,
        seoTitle: project.seo.title, seoDescription: project.seo.description,
        seoKeywords: project.seo.keywords,
      },
    });
  }

  for (const article of store.news) {
    await prisma.news.upsert({
      where: { slug_locale: { slug: article.slug, locale: article.locale } },
      update: {},
      create: {
        slug: article.slug, title: article.title, excerpt: article.excerpt,
        content: article.content, category: article.category, tags: article.tags,
        featuredImage: article.featuredImage, authorName: article.authorName,
        status: article.status, featured: article.featured, locale: article.locale,
        seoTitle: article.seo.title, seoDescription: article.seo.description,
        seoKeywords: article.seo.keywords,
        publishDate: article.publishDate ? new Date(article.publishDate) : new Date(),
      },
    });
  }

  for (const job of store.jobs) {
    await prisma.job.upsert({
      where: { slug_locale: { slug: job.slug, locale: job.locale } },
      update: {},
      create: {
        slug: job.slug, title: job.title, department: job.department,
        location: job.location, employmentType: job.employmentType,
        description: job.description, status: job.status, locale: job.locale,
      },
    });
  }

  for (const app of store.applications) {
    await prisma.application.create({
      data: {
        jobTitle: app.jobTitle, firstName: app.firstName, lastName: app.lastName,
        email: app.email, phone: app.phone, status: app.status,
      },
    }).catch(() => {});
  }

  for (const form of store.formSubmissions) {
    await prisma.formSubmission.create({
      data: { type: form.type, data: form.data, status: form.status },
    }).catch(() => {});
  }

  for (const t of store.translations) {
    await prisma.translation.upsert({
      where: { key_locale_namespace: { key: t.key, locale: t.locale, namespace: t.namespace } },
      update: { value: t.value },
      create: { key: t.key, locale: t.locale, value: t.value, namespace: t.namespace },
    });
  }

  await prisma.setting.upsert({
    where: { key: "website" },
    update: { value: store.settings },
    create: { key: "website", value: store.settings },
  });

  console.log("Seed completed.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
