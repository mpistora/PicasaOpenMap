# PicasaOpenMap

The PC photo management application **[Picasa](https://cs.wikipedia.org/wiki/Picasa)** was [discontinued by Google in 2016](https://googlephotos.blogspot.com/2016/02/moving-on-from-picasa.html). Nevertheless, it still has many users who appreciate its functions and have not found an equivalent replacement.

The application has a **Places** panel for displaying a map with photo positions and the ability to write GPS coordinates to photos ([geotagging](https://web.archive.org/web/20121217081400/http://support.google.com/picasa/answer/161869?hl=en&ref_topic=1689810)). It is implemented as a [WebView control](https://learn.microsoft.com/en-us/windows/communitytoolkit/controls/wpf-winforms/webview), which displays the local HTML page `C:\Program Files (x86)\Google\Picasa3\runtime\geotag\geopanelscript_v3.html` using Internet Explorer technology. The **[Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)** was used here to display Google Maps. However, this API stopped supporting Internet Explorer as of version [3.48](https://developers.google.com/maps/documentation/javascript/releases#3.48.1).
For several years, functionality was maintained by:
* setting a newer version of the embedded IE in the registries for picasa3.exe
* setting the use of an older version of the API in the HTML page
* setting the use of a different library for tags

This is described variously on the web, e.g. at:
* https://www.picxl.de/picasa3-maps-fehlerbehebung/
* https://www.mysysadmintips.com/google-picasa-3-maps-module-no-longer-works-object-error/

Once the last version of the API that still supported Internet Explorer disappeared from Google's servers, it stopped working completely.

From the above modifications, it can be seen that the HTML page and JavaScript are in the Picasa installation, the files are in the folder `C:\Program Files (x86)\Google\Picasa3\runtime\geotag`:
* `geopanelscript_v3.html`
* `picasa_geopanel_bin_v3.js`

So it is theoretically possible to modify them to work without the Google Maps JavaScript API.

At first, I considered using the JavaScript API for the great [Mapy.cz](https://mapy.cz/). However, it turned out that Mapy.cz switched to the REST API and various JavaScript map libraries can be [used](https://developer.mapy.cz/js-api/prechod-z-js-sdk-na-nove-rest-api/). And that the most common choice for simple solutions is **[Leaflet](https://leafletjs.com/)**.

Another complication is that not only Google Maps, but also Mapy.cz, require a registered client, identified in queries using the API key.\
For the source of map tiles, I chose the basic [**OpenStreetMap**](https://www.openstreetmap.org/), which is freely available.

The JavaScript library was in compressed form, but after reformatting it is readable. It is non-trivial and moreover old JavaScript, which I had no experience with. [ChatGPT](https://chatgpt.com/) helped me a little. I commented out the original lines with `google.maps` and added new ones for Leaflet.
I revived the basic functionality for:
* displaying tags of selected photos in the map
* displaying a preview of a photo after clicking on a tag
* selecting a photo in Picasa after clicking on a preview of a photo next to a tag

I did not revive the options for searching for a place, writing coordinates to photos, moving to another place and deleting coordinates, i.e. "geotagging". Today it is not as important as in the days of Picasa, because we take pictures with our mobile phones and the coordinates are in the photos from the moment they were created. But it could probably be fine-tuned. Someone can try it.

## Update for version 2.0

Someone did! [ClaudiaLev](https://github.com/mpistora/PicasaOpenMap/discussions/9) shared a working version in the discussion. I used it as the starting point for version 2.0. With help from [ChatGPT 6.3 Astra](https://chatgpt.com/), I have now restored all the original geotagging functions of the **Places** panel. You can search for a place, add GPS coordinates to photos, move photos on the map and remove their coordinates.

Thanks also to [ai7](https://github.com/mpistora/PicasaOpenMap/pull/6) for OpenTopoMap and the scale, [AureLPhotog](https://github.com/mpistora/PicasaOpenMap/pull/12) for improvements to the green pin and communication with Picasa, and [opedromandrade](https://github.com/mpistora/PicasaOpenMap/pull/11) for working independently on search and geotagging.

## Installation

I use Picasa for Windows `3.9.141.259`. Close Picasa before replacing any files. You may need administrator rights to copy files into Program Files.

1. Download **PicasaOpenMap-2.0.zip** from [Releases](https://github.com/mpistora/PicasaOpenMap/releases). The automatic **Source code** downloads omit Leaflet.
2. Back up the entire `C:\Program Files (x86)\Google\Picasa3\runtime\geotag` folder.
3. Extract the contents of the ZIP directly into that folder. Replace matching files and keep Picasa’s original image files. Check that `leaflet.js`, `leaflet.css`, `mapbox.svg` and the `images` folder are next to `geopanelscript_v3.html` and `picasa_geopanel_bin_v3.js`.
4. If you have already set up Internet Explorer emulation for Picasa, keep that setting. Otherwise, open `regedit.exe` and go to `HKEY_CURRENT_USER\SOFTWARE\Microsoft\Internet Explorer\Main\FeatureControl\FEATURE_BROWSER_EMULATION`. Create a **DWORD (32-bit)** value named `picasa3.exe` and set it to **11001** in decimal (`2AF9` in hexadecimal). You can also use [Picasa3FEATURE_BROWSER_EMULATION.reg](https://github.com/mpistora/PicasaOpenMap/releases/download/v1.0/Picasa3FEATURE_BROWSER_EMULATION.reg).
5. Start Picasa and open the **Places** panel. Try geotagging a few copies of your photos first.

## Using the map

- Open a folder to see all its geotagged photos. If you change the selection after zooming in, the map keeps your zoom whenever all the pins still fit.
- Click a pin to preview the photos at that location. Click the preview to select them in Picasa. Click **Erase location info** below the preview to remove the GPS coordinates from all photos represented by that pin.
- To add a location, select photos and drag the green pin from its button onto the map. You can also click the button and then click the destination, or drag photos from Picasa onto the map.
- To change a location, drag an existing pin. A pin can represent several photos. Check the count before clicking **OK**. Choose **Cancel** to leave the coordinates unchanged.
- Use the layers button at the top right to choose a map or turn on **Fade map**. PicasaOpenMap remembers both settings when possible.

## Searching for a place

Enter a place name, address or coordinates such as `50.087, 14.421` in Picasa’s address box. Check the pin and click **OK** to assign the location. **Cancel** leaves the map there without changing your photos.

To move the map only and keep your zoom, type `@Praha`. Place names and addresses go to [Nominatim](https://nominatim.org/). Coordinates are read locally.

## Future

I have kept [Leaflet 1.9.4](https://leafletjs.com/download.html) in the installation folder because Picasa still uses Internet Explorer. You need an Internet connection for map tiles and address searches. See [Map sources and settings](MAPS.md) for providers, credits and optional layers.

If you want to improve the panel, try `leaflet-src.js` for easier reading and `C:\Windows\System32\F12\IEChooser.exe` for debugging. See also the [testing checklist](TESTING.md).

## Sample screenshots

**Ischia, Italy.** The Places panel shows 54 locations in one album.

![The Places panel with photo pins along the coast of Ischia](sample/ischia.webp)

**Prague, Czechia.** After a search for `Praha`, Picasa asks whether to place the selected photo at the green pin.

![The Places panel with the search result for Praha and the confirmation dialog](sample/praha.webp)
