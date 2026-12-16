# Testing the Places panel

Use disposable copies of JPEG files and a backup of the installation. Record the Windows version, Picasa build, browser emulation setting, panel dimensions and active layer.

| Action | Expected result |
| --- | --- |
| Open a folder with one tagged photo, then several at the same spot | The location is visible. Automatic zoom is at most 15. |
| Manually zoom to 18, add a nearby photo, then remove it | Zoom stays at 18 if the pins fit. |
| Pan the pins off-screen and change the selection | The view moves back without zooming out if possible. |
| Add a photo hundreds of kilometres away | Both locations appear. |
| Switch between a city folder and a multi-country trip, including after saving a move | All locations appear without a manual zoom change. |
| Switch to untagged photos and back, hide and reopen Places, resize the panel | No stale pins or exceptions. The new set fits. |
| Click a pin, then the preview | Picasa selects the corresponding photos. |
| Use the green button for two photos, adjust and cancel | No file changes. Repeat with OK, then check GPS metadata outside Picasa. |
| Drag photos to the map, then drag an existing pin | Test Cancel and OK separately. Confirm the correct files and coordinates. |
| Erase a tag on a copy | Check the GPS metadata and verify unrelated photos did not change. |
| Search by coordinates and by place name | Check pin, adjust, cancel, repeat with OK. Switch folders before a slow response arrives. |
| Switch layers | Check map, credits, scale and pins. Check the last selected layer after restarting Picasa. |

The browser bridge sends marker batches through beginAddingMarkers, addMarker and endAddingMarkers. Its last call carries a fit hint. No folder identifier was found. The panel uses shared checksums or positions to detect related selections. Coincident pins can overlap. An empty batch clears the selection history.

## Version 2.0 checks

1. In a populated folder, search for a place using Picasa's address box. Verify the number of photos, the Nominatim credit and the tip on Cancel. Cancel should leave the map in the new area without changing the files. Try the same search prefixed with `@` at zoom 11. The zoom should stay at 11 and no edit should start.
2. Verify that only Picasa's own address box is present. Try `@50.087, 14.421` with photos selected. Check the centre and zoom. If Picasa forwards a search with zero selected photos, only the map should move. An empty album may send no search at all.
3. Try a repeated query on a test endpoint and switch folders during a slow search. A late result must leave the new view and the photos unchanged.
4. Test no match, service outage and disabled online lookup. Coordinates still work. Try another location by name after HTTP 429 on a test endpoint. Further requests should stop for that session.
5. Search for a long address with multiple photos selected. Resize the panel. Check text wrapping and button visibility. On a very small panel the thumbnail can shrink or disappear. Pan and zoom with the dialog open and check its position against the pin.
6. Drag the green pin straight from its button. Release it on the map. Confirmation should open immediately at the drop point without a second click, even if the thumbnail is missing or delayed. Cancel and check that a late thumbnail cannot reopen the dialog. Repeat on a copy, confirm once with OK and check coordinates. Test Esc while dragging, releasing over a control and the original two-click method.
7. Change the base map and enable Fade map. Close all Picasa windows, relaunch and check both settings. Turn off fading and retry. If writing preferences is blocked, verify that the map still works and no storage warning appears. Leave security settings unchanged.
8. Check the English and Czech labels, including Fade map and the Cancel tooltip. Test the default maps and the optional Czech aerial layer. Verify credits and scale while switching providers.


## Development

Keep the panel scripts compatible with ES5. Download the [Leaflet 1.9.4 distribution](https://leafletjs.com/install.html). Place `leaflet.js`, `leaflet.css` and its `images` directory alongside the panel files. Include Leaflet’s license when distributing. Keep the original Picasa image files in place.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Only a green pin, no controls | Check the registry value, the active Picasa installation and the extracted paths. The two panel files and both Leaflet files belong side by side. |
| An error mentions an undefined Google object | Check whether Picasa is still loading an older HTML or JS file. Close the program completely before replacing both files. |
| Controls and pins, blank background | Switch layers. Check Internet access, TLS and provider availability. A working browser on the same PC does not guarantee that the embedded browser can reach the same server. |
| Broken icons | Restore original Picasa images and the ZIP's images folder. |
| Place lookup fails | Check Internet access and the configured search service. In a folder containing photos, try `@Praha` in the address box. Try coordinates if the service fails. |

When [reporting an issue](https://github.com/mpistora/PicasaOpenMap/issues), include Windows and Picasa versions, the active layer and the steps to reproduce it. Remove personal data from screenshots.
