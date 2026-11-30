const fs = require('fs');
const path = require('path');
const https = require('https');

const assets = [
  // Products
  {
    path: '/images/products/washer_1.webp',
    category: 'products',
    title: 'Samsung-style Front-Load Washing Machine',
    source: 'Unsplash (planetcare)',
    license: 'Unsplash License (Free commercial & personal use)',
    sourceUrl: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/products/washer_2.webp',
    category: 'products',
    title: 'Washing Machine Drum & Control Detail',
    source: 'Unsplash (nathan_dumlao)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/products/dining_1.webp',
    category: 'products',
    title: 'Modern Natural Beech Dining Table & Chairs',
    source: 'Unsplash (spacejoy)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/products/tv_1.webp',
    category: 'products',
    title: 'Modern 4K Smart OLED Television',
    source: 'Unsplash (sven_brandsma)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/products/tool_1.webp',
    category: 'products',
    title: 'Professional Cordless Drill & Tool Set',
    source: 'Unsplash (barnimages)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/products/fridge_1.webp',
    category: 'products',
    title: 'Double-Door Stainless Steel Refrigerator',
    source: 'Unsplash (sanibell_bv)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/products/ac_unit_1.webp',
    category: 'products',
    title: 'Sharp/Carrier Style Split Air Conditioner Unit',
    source: 'Unsplash (max_vakhtbovych)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/products/appliance_1.webp',
    category: 'products',
    title: 'Modern Kitchen Microwave & Espresso Appliance',
    source: 'Unsplash (curology)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=800&auto=format&fit=crop&q=80'
  },

  // Services
  {
    path: '/images/services/plumbing.webp',
    category: 'services',
    title: 'Emergency Plumbing Repair & Fixture Installation',
    source: 'Unsplash (mick_haupt)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/services/electrical.webp',
    category: 'services',
    title: 'Residential Electrical Maintenance & Circuit Wiring',
    source: 'Unsplash (clint_patterson)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/services/ac_service.webp',
    category: 'services',
    title: 'HVAC Air Conditioning Maintenance & Freon Recharge',
    source: 'Unsplash (max_vakhtbovych)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/services/carpentry.webp',
    category: 'services',
    title: 'Custom Furniture Carpentry & Wood Repair',
    source: 'Unsplash (dominik_scythe)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/services/painting.webp',
    category: 'services',
    title: 'Interior Painting & Humidity Damp Repair',
    source: 'Unsplash (henry_perks)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/services/cleaning.webp',
    category: 'services',
    title: 'Deep Apartment & Steam Cleaning Service',
    source: 'Unsplash (cdc)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/services/maintenance.webp',
    category: 'services',
    title: 'General Handyman & Home Appliance Repair',
    source: 'Unsplash (cesar_carlevarino)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=800&auto=format&fit=crop&q=80'
  },

  // Categories
  {
    path: '/images/categories/plumbing.webp',
    category: 'categories',
    title: 'Plumbing Category Hero',
    source: 'Unsplash (mick_haupt)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/categories/electrical.webp',
    category: 'categories',
    title: 'Electrical Category Hero',
    source: 'Unsplash (clint_patterson)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/categories/ac.webp',
    category: 'categories',
    title: 'Air Conditioning Category Hero',
    source: 'Unsplash (max_vakhtbovych)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/categories/carpentry.webp',
    category: 'categories',
    title: 'Carpentry Category Hero',
    source: 'Unsplash (dominik_scythe)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/categories/painting.webp',
    category: 'categories',
    title: 'Painting Category Hero',
    source: 'Unsplash (henry_perks)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/categories/cleaning.webp',
    category: 'categories',
    title: 'Cleaning Category Hero',
    source: 'Unsplash (cdc)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&auto=format&fit=crop&q=80'
  },
  {
    path: '/images/categories/maintenance.webp',
    category: 'categories',
    title: 'General Maintenance Category Hero',
    source: 'Unsplash (cesar_carlevarino)',
    license: 'Unsplash License',
    sourceUrl: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=800&auto=format&fit=crop&q=80'
  }
];

function download(url, dest) {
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
          const buf = Buffer.concat(chunks);
          fs.writeFileSync(dest, buf);
          resolve(buf.length);
        });
      }).on('error', reject);
    }
    get(url);
  });
}

async function run() {
  console.log(`Starting true WebP download for ${assets.length} assets...`);
  const updatedManifest = [];

  for (const [idx, item] of assets.entries()) {
    const dest = path.resolve('client/public', '.' + item.path);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    try {
      const bytes = await download(item.sourceUrl, dest);
      console.log(`[${idx + 1}/${assets.length}] Downloaded ${item.path}: ${bytes} bytes`);
      updatedManifest.push({
        path: item.path,
        localFile: dest.replace(path.resolve('.') + path.sep, ''),
        category: item.category,
        title: item.title,
        sizeBytes: bytes,
        source: item.source,
        license: item.license,
        sourceUrl: item.sourceUrl
      });
    } catch (err) {
      console.error(`Failed ${item.path}:`, err.message);
      process.exit(1);
    }
  }

  const manifestPath = path.resolve('client/public/images/asset-manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(updatedManifest, null, 2), 'utf8');
  console.log('Successfully wrote manifest with 22 entries to:', manifestPath);
}

run();
