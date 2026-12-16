# Map sources and settings

Leaflet **1.9.4** runs locally. The panel parses coordinates on your computer. Displaying an area requests map tiles over the Internet. Map providers receive your IP address and the requested area. The panel does not send them photos or thumbnails.

- [BKG TopPlusOpen](https://gdz.bkg.bund.de/index.php/default/topplusopen-webkarten-topplusopen-webkarten.html) provides Color (default), Grey, Light and Light Grey. Detail varies by region. © BKG, [dl-de/by-2-0](https://www.govdata.de/dl-de/by-2-0), [sources](https://sgx.geodatenzentrum.de/web_public/gdz/datenquellen/datenquellen_topplusopen.html).
- [EOX Maps](https://maps.eox.at/) provides OpenStreetMap, Terrain and Terrain Light. OSM data © OpenStreetMap contributors, rendering © EOX and MapServer. See provider links on the map.
- [OpenTopoMap](https://opentopomap.org/about) uses [OpenStreetMap](https://www.openstreetmap.org/copyright) and SRTM data. At high zoom the panel enlarges the last available native tiles.
- [EOxCloudless 2025](https://cloudless.eox.at/license-non-commercial) is a global satellite overview for **non-commercial use** under CC BY-NC-SA 4.0. EOxCloudless [https://cloudless.eox.at](https://cloudless.eox.at) by [EOX IT Services GmbH](https://eox.at) (Contains modified Copernicus Sentinel data 2025). It has less detail than aerial photography.
- [Ortofoto ČR](https://geoportal.cuzk.gov.cz/) © ČÚZK, 2024–2025, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This regional layer is optional. No image tiles are distributed.
- The Mapbox mark in mapbox.svg comes from [Mapbox.js 3.3.1](https://api.mapbox.com/mapbox.js/v3.3.1/mapbox.css) for use with Mapbox imagery. It remains a Mapbox trademark.

### Optional layers

Satellite 2025 always uses the global EOX background. To add a separate Czech aerial layer, change `czOrtho:false` to `czOrtho:true` in the local `access` object in `picasa_geopanel_bin_v3.js`. Restart Picasa, zoom into Czechia (zoom 6 or higher) and select **CZ ortho (ČÚZK)**. Outside coverage switch back to another map.

For a high-resolution satellite layer, set `mapbox` in the local `access` configuration to an authorized **public** Mapbox token (pk. prefix). The Mapbox Satellite switch appears only when a public token is present. See [coverage](https://docs.mapbox.com/data/tilesets/reference/mapbox-satellite/), [attribution](https://docs.mapbox.com/help/dive-deeper/attribution/) and [pricing](https://www.mapbox.com/pricing). A local file cannot keep credentials secret. Never put a secret token or your customized JS in a public release. The service can incur charges.

In the **local** JS file the `access` settings allow eligible users to enable [Stadia](https://docs.stadiamaps.com/authentication/) Outdoors, Alidade Smooth and Alidade Satellite, [Thunderforest](https://www.thunderforest.com/docs/apikeys/) Outdoors, [Jawg](https://www.jawg.io/docs/apidocs/maps/) Terrain, [CARTO](https://www.carto.com/basemaps/) Voyager and Positron with or without labels. Use only a key and plan approved for this type of client. Local keys are readable. Never publish your edited file.

[Esri](https://goto.arcgis.com/termsofuse/viewsummary) World Imagery and World Topo Map require appropriate licensing. Do not enable the [German OSM service](https://www.fossgis.de/arbeitsgruppen/osm-server/nutzungsbedingungen/) without prior permission, or the [standard OSM service](https://operations.osmfoundation.org/policies/tiles/) without a compliant client or explicit permission. The flags only expose layers. They cannot change browser request headers or grant permission.

## Place search

[Nominatim](https://nominatim.org/) receives the submitted place name or address and your IP address. Keep personal or confidential information out of searches. Search results use data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) under the ODbL.

See the [public server policy](https://operations.osmfoundation.org/policies/nominatim/). The limit of one request per second applies across all users of the application. Each panel can limit only its own traffic. For a larger deployment, use a service that can handle the combined traffic.

To switch providers, set `nominatim` under `access` to a trusted HTTPS Nominatim-compatible search URL. The service must accept requests from the local panel. An empty value disables online lookup. Restart Picasa after changes. If a service is unavailable, you can still enter coordinates.

## Language

Picasa translates its own controls. Additional panel messages use English or Czech. To override automatic detection, set `language` under `access` to `'en'` or `'cs'`.

## Credits

The project [license](LICENSE) covers project contributions. Original Google material, Leaflet, logos and map data retain their respective rights and terms. The release ZIP includes the Leaflet license. Picasa itself and its original image assets are not included.
