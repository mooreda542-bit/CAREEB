const fs = require('fs');
const path = require('path');
const https = require('https');

const newServicePhotos = [
  {
    id: 'plumbing',
    filename: 'plumbing.webp',
    serviceTitle: 'Plumbing & Leak Detection (Plumber fixing pipes under sink)',
    source: 'Unsplash (Timur Shakerzianov)',
    license: 'Unsplash License (Free commercial & personal use)',
    sourceUrl: 'https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'electrical',
    filename: 'electrical.webp',
    serviceTitle: 'Electrical Repairs & Panel Wiring (Electrician inspecting residential breaker panel)',
    source: 'Unsplash (Clint Patterson)',
    license: 'Unsplash License (Free commercial & personal use)',
    sourceUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'ac',
    filename: 'ac_service.webp',
    categoryFilename: 'ac.webp',
    serviceTitle: 'AC Service & Maintenance (HVAC technician servicing wall split AC unit)',
    source: 'Unsplash (Max Vakhtbovych)',
    license: 'Unsplash License (Free commercial & personal use)',
    sourceUrl: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'carpentry',
    filename: 'carpentry.webp',
    serviceTitle: 'Carpentry & Woodwork (Carpenter measuring & building wooden furniture)',
    source: 'Unsplash (Dominik Scythe)',
    license: 'Unsplash License (Free commercial & personal use)',
    sourceUrl: 'https://images.unsplash.com/photo-1566373924413-3efde9d6eb67?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'painting',
    filename: 'painting.webp',
    serviceTitle: 'Interior Painting & Finish (Painter applying paint with roller on interior wall)',
    source: 'Unsplash (Malte Wingen / henry_perks)',
    license: 'Unsplash License (Free commercial & personal use)',
    sourceUrl: 'https://images.unsplash.com/photo-1717281234297-3def5ae3eee1?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'cleaning',
    filename: 'cleaning.webp',
    serviceTitle: 'Deep Home Cleaning (Professional cleaner servicing residential apartment)',
    source: 'Unsplash (CDC)',
    license: 'Unsplash License (Free commercial & personal use)',
    sourceUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'appliance_repair',
    filename: 'appliance_repair.webp',
    serviceTitle: 'Home Appliance Repair (Technician servicing washing machine / refrigerator mechanics)',
    source: 'Unsplash (ThisisEngineering)',
    license: 'Unsplash License (Free commercial & personal use)',
    sourceUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'maintenance',
    filename: 'maintenance.webp',
    serviceTitle: 'General Handyman & Repairs (Technician performing household repair with power drill)',
    source: 'Unsplash (ThisisEngineering)',
    license: 'Unsplash License (Free commercial & personal use)',
    sourceUrl: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=800&auto=format&fit=crop&q=80'
  }
];

function download(url) {
  return new Promise((resolve, reject) => {
    const opts = {
      headers: {
        'Accept': 'image/webp,*/*',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    };
    function get(currUrl) {
      https.get(currUrl, opts, res => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return get(res.headers.location);
        }
        if (res.statusCode !== 200) {
          return reject(new Error(`HTTP ${res.statusCode} for ${currUrl}`));
        }
        const chunks = [];
        res.on('data', c => chunks.push(c));
        res.on('end', () => {
          resolve(Buffer.concat(chunks));
        });
      }).on('error', reject);
    }
    get(url);
  });
}

async function run() {
  console.log('Downloading 8 authentic human service action photos...');
  const manifestPath = path.resolve('client/public/images/asset-manifest.json');
  let manifest = [];
  if (fs.existsSync(manifestPath)) {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  }

  for (const [idx, item] of newServicePhotos.entries()) {
    console.log(`[${idx + 1}/8] Fetching ${item.id}: ${item.serviceTitle}`);
    const buf = await download(item.sourceUrl);

    // Save to services/
    const serviceDest = path.resolve('client/public/images/services', item.filename);
    fs.mkdirSync(path.dirname(serviceDest), { recursive: true });
    fs.writeFileSync(serviceDest, buf);

    // Save to categories/
    const catDest = path.resolve('client/public/images/categories', item.categoryFilename || item.filename);
    fs.mkdirSync(path.dirname(catDest), { recursive: true });
    fs.writeFileSync(catDest, buf);

    console.log(`  Saved ${item.filename} (${buf.length} bytes)`);

    // Update manifest entry for services
    const serviceWebPath = `/images/services/${item.filename}`;
    const sIdx = manifest.findIndex(m => m.path === serviceWebPath);
    const serviceEntry = {
      path: serviceWebPath,
      localFile: `client/public/images/services/${item.filename}`,
      category: 'services',
      title: item.serviceTitle,
      sizeBytes: buf.length,
      source: item.source,
      license: item.license,
      sourceUrl: item.sourceUrl
    };
    if (sIdx >= 0) manifest[sIdx] = serviceEntry;
    else manifest.push(serviceEntry);

    // Update manifest entry for categories
    const catWebPath = `/images/categories/${item.categoryFilename || item.filename}`;
    const cIdx = manifest.findIndex(m => m.path === catWebPath);
    const catEntry = {
      path: catWebPath,
      localFile: `client/public/images/categories/${item.categoryFilename || item.filename}`,
      category: 'categories',
      title: item.serviceTitle,
      sizeBytes: buf.length,
      source: item.source,
      license: item.license,
      sourceUrl: item.sourceUrl
    };
    if (cIdx >= 0) manifest[cIdx] = catEntry;
    else manifest.push(catEntry);
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`\nSuccessfully saved all photos and updated manifest with ${manifest.length} total entries.`);
}

run();
