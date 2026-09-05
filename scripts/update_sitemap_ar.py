with open("src/app/sitemap.ts", "r", encoding="utf-8") as f:
    sitemap = f.read()

ar_entries = """  // Arabic Core pages
  entries.push({
    url: `${BASE}/ar`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/ar/adawat`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/ar/man-nahnu`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/ar/siyasat-al-khususiyah`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/ar/shurut-al-khidmah`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Arabic tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/ar/adawat/${mapping.arSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  return entries;
"""

if "Arabic Core pages" not in sitemap:
    sitemap = sitemap.replace("  return entries;\n}", ar_entries + "}\n")
    with open("src/app/sitemap.ts", "w", encoding="utf-8") as f:
        f.write(sitemap)
    print("Updated sitemap.ts with Arabic pages!")
else:
    print("Arabic already in sitemap.ts")
