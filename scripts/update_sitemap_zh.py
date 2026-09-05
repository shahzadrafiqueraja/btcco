with open("src/app/sitemap.ts", "r", encoding="utf-8") as f:
    sitemap = f.read()

zh_entries = """  // Chinese Core pages
  entries.push({
    url: `${BASE}/zh`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/zh/gongju`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/zh/guanyu-women`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/zh/yinsi-zhengce`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/zh/fuwu-tiaokuan`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Chinese tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/zh/gongju/${mapping.zhSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  return entries;
"""

if "Chinese Core pages" not in sitemap:
    sitemap = sitemap.replace("  return entries;\n}", zh_entries + "}\n")
    with open("src/app/sitemap.ts", "w", encoding="utf-8") as f:
        f.write(sitemap)
    print("Updated sitemap.ts with Chinese pages!")
else:
    print("Chinese already in sitemap.ts")
