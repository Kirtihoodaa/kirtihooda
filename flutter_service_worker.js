'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "7198fbac0d8d64c5724b8966407aac4c",
"assets/AssetManifest.bin.json": "7187e32f1a97cc03354b18f797165b35",
"assets/AssetManifest.json": "bef01ed39582157d45f246a7ad2047f5",
"assets/Assets/Dhaba29/Dhaba1.png": "acb85c65c2acfc7113554d653031ab94",
"assets/Assets/Dhaba29/Dhaba2.png": "6c017040cb24b9c9027c39880817ef64",
"assets/Assets/Dhaba29/Dhaba3.png": "bfb2a37057db5829614d3c101c761f9f",
"assets/Assets/Dhaba29/Dhaba4.png": "2092cf66a951fb3972a7588bce8ee6c9",
"assets/Assets/Dhaba29/Dhaba5.png": "d09469be29fed7d57b4e7360095a3e8a",
"assets/Assets/Dhaba29/Dhaba6.png": "deac8f67d776e1c7b07c07d8edb3bfbf",
"assets/Assets/dhaba_logo.png": "4f7e3534b55bb01122b3f8fe1a707f15",
"assets/Assets/Jobizo/Jobizo1.png": "6be502331f4e45b05b4a68b9fd7e77b5",
"assets/Assets/Jobizo/Jobizo2.png": "c7068bbee092104062d22e7bf6dbda40",
"assets/Assets/Jobizo/Jobizo3.png": "46737f52790dcd05bd421193374d55cc",
"assets/Assets/Jobizo/Jobizo4.png": "d33e1f652fe25bae9670ba0568f8adfa",
"assets/Assets/Jobizo/Jobizo5.png": "5ad4596e21f2dc75b9111f0d4184e944",
"assets/Assets/Jobizo/Jobizo6.png": "b32de636c3629dbbf949e694cc49decf",
"assets/Assets/Jobizo/Jobizo7.png": "fcec20d614968d5315872dfff711b4fb",
"assets/Assets/jobizoLogo.png": "f64b4bb72c23a9355a75801d5805cffd",
"assets/Assets/kirti.png": "3affc7159f9a3f890ef7d80e77c16298",
"assets/Assets/Uthix/Uthix1.png": "a1f77c834159ae3e04eee8b2f0b52e11",
"assets/Assets/Uthix/Uthix10.png": "dbf8da3895041d7115d324fc1a23f9e9",
"assets/Assets/Uthix/Uthix11.png": "047e893173e843df5d69626dfd1ae408",
"assets/Assets/Uthix/Uthix12.png": "4978f314e22ee201637ee49583f81cf3",
"assets/Assets/Uthix/Uthix13.png": "41c82f6e1df999c215b137e2e6db8586",
"assets/Assets/Uthix/Uthix2.png": "28ffa9f530d7511ebd245b58fb7a74b3",
"assets/Assets/Uthix/Uthix3.png": "4d07af97ef6c443b6e0ef9617a89ef59",
"assets/Assets/Uthix/Uthix4.png": "502c783294b9fe4d48053562ca8d77a8",
"assets/Assets/Uthix/Uthix5.png": "9a01e18089ce4dd71d257dabfb04241a",
"assets/Assets/Uthix/Uthix6.png": "329a2a2a49e24a1c1460ba0caeb2734a",
"assets/Assets/Uthix/Uthix7.png": "76fe8320c6a80b2940909d9aa2d19aa7",
"assets/Assets/Uthix/Uthix8.png": "8beea6849aee6b15e0ab2fc0807c46f1",
"assets/Assets/Uthix/Uthix9.png": "c04fa77b7b9ae682cb2040ccca52bc30",
"assets/Assets/Uthix.png": "e92046c70e08b814a28679fb1091e8b5",
"assets/FontManifest.json": "5a32d4310a6f5d9a6b651e75ba0d7372",
"assets/fonts/MaterialIcons-Regular.otf": "5365a6a3222fc45d077ab85572a0939f",
"assets/NOTICES": "e7f894552e687c7a3fc94724118bbdf8",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "2dea6a14df78a2d3afe473b36e523e0a",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "262525e2081311609d1fdab966c82bfc",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "269f971cec0d5dc864fe9ae080b19e23",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "9e22c7238aed40dc6fea4ada9ea4b99b",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "f9616259bbb5b09fcdc3a84a5a98bfa5",
"/": "f9616259bbb5b09fcdc3a84a5a98bfa5",
"main.dart.js": "2d45ea68b9f001bf927483c3c539747e",
"manifest.json": "7e3dae5449439bbf9d2a19ae8d11e9ec",
"version.json": "96841b7b6cc3e9e692b172530c705359"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
