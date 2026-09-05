with open("src/app/sitemap.ts", "r", encoding="utf-8") as f:
    sitemap = f.read()

ko_entries = """  // Korean Core pages
  entries.push({
    url: `${BASE}/ko`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 1.0,
  });

  entries.push({
    url: `${BASE}/ko/dogu`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9,
  });

  entries.push({
    url: `${BASE}/ko/hoesa-sogae`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  });

  entries.push({
    url: `${BASE}/ko/gaein-jeongbo-cheori-bangchim`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  entries.push({
    url: `${BASE}/ko/iyong-yakgwan`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  });

  // Korean tool pages
  for (const mapping of SLUG_MAP) {
    entries.push({
      url: `${BASE}/ko/dogu/${mapping.koSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    });
  }

  return entries;
"""

if "Korean Core pages" not in sitemap:
    sitemap = sitemap.replace("  return entries;\n}", ko_entries + "}\n")
    with open("src/app/sitemap.ts", "w", encoding="utf-8") as f:
        f.write(sitemap)
    print("Updated sitemap.ts with Korean pages!")
else:
    print("Korean already in sitemap.ts")