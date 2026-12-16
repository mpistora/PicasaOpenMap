/* PicasaOpenMap 2.0 | https://github.com/mpistora/PicasaOpenMap
 * Based on the Places panel port by Martin Pistora, ai7 and ClaudiaLev (#9).
 * Includes add-place, pointer tracking and notification code from AureLPhotog (#12).
 * Keep ES5 for the Picasa WebBrowser control. See LICENSE and README.
 */
var picasa = picasa || {};
picasa.initLog =
  picasa.initLog ||
  function () {
    picasa.log =
      'undefined' !== typeof console && null !== console ?
      function (a) {
        window.console.log(a);
      } :
      function () {};
  };
function showError(error) {
  var el = document.getElementById('errorDiv');
  el.innerText = 'PicasaOpenMap: ' + (error.message || error);
  el.style.display = 'block';
  return false;
}
picasa.initLog();

L.LatLng.prototype.toUrlValue = function (precision) {
  precision = precision || 6;
  return this.lat.toFixed(precision) + ',' + this.wrap().lng.toFixed(precision);
};
var picasaInfoWindow$style = function (a, b, d, c) {
    this.bottomImage_ = a;
    this.bottomImageSize_ = b;
    this.styleClass_ = d;
    this.infoWindowOffsetX_ = c;
    this.browserAdjustment_ = 0;
    a = navigator.userAgent.toLowerCase();
    b = 5; -
    1 < a.indexOf('macintosh') && (b = 4); -
    1 < a.indexOf('msie') && 1 > a.indexOf('opera') && (b = 0);
    this.browserAdjustment_ = b;

  };

var picasaInfoWindow$window = L.Layer.extend({

  initialize: function (a, b) {
    this.doc_ = a;
    this.style_ = b;
    this.infoWindowWidth_ = 180;
    this.isIE_ = this.visible_ = !1;
    this.autoPanning_ = !0;

    this.infoWindowOffset_ = L.point(0, 0);
    var d = navigator.userAgent.toLowerCase();
    this.isIE_ = -1 < d.indexOf('msie') && 1 > d.indexOf('opera');
    this.infoWindowDiv_ = this.createInfoWindowDiv(this.infoWindowWidth_);
    this.bottomImageDiv_ = this.createInfoWindowDiv(this.style_.bottomImageSize_.width);
    
    L.setOptions(this, { pane: 'popupPane' });
  },

  AttachToMap: function (a) {
    null != this.map_ &&
      this.DetachFromMap();
    this.map_ = a;

    this.addTo(a);

  },

    DetachFromMap: function () {
    this.setShow(!1);

    this.remove();
    this.map_ = null;

  },

  onAdd: function () {

    // Keep the bubble above the controls even on a very narrow map.
    var a = this.anchor_ = L.DomUtil.create('div','pom-bubble-anchor',this.map_.getContainer());

    a.appendChild(this.infoWindowDiv_);

    a.appendChild(this.bottomImageDiv_);

    L.DomEvent.disableClickPropagation(this.infoWindowDiv_);
    L.DomEvent.disableScrollPropagation(this.infoWindowDiv_);
    
    this.map_.on('move zoomend viewreset', this.draw, this);

  },

  createInfoWindowDiv: function (a) {
    var b = this.doc_.createElement('div');
    b.style.position = 'absolute';
    b.style.width = a + 'px';
    b.style.zIndex = 1000;
    return b;

  },

  setPosition: function (a, b, d) {
    a.style.left = b + 'px';
    a.style.bottom = d + 'px';

  },

  onRemove: function () {
    this.infoWindowDiv_ &&
      this.infoWindowDiv_.parentNode &&
      this.infoWindowDiv_.parentNode.removeChild(this.infoWindowDiv_);
    this.bottomImageDiv_ &&
      this.bottomImageDiv_.parentNode &&
      this.bottomImageDiv_.parentNode.removeChild(this.bottomImageDiv_);
    if (this.anchor_) L.DomUtil.remove(this.anchor_);
    this.anchor_ = null;
    this.visible_ = !1;

    this.map_.off('move zoomend viewreset', this.draw, this);

  },

  copy: function () {
    return new picasaInfoWindow$window(this.doc_, this.style_);

  },

  draw: function () {
    if (this.visible_) {

      var a = this.map_.latLngToContainerPoint(this.markerPoint_);
      this.setPosition(
        this.bottomImageDiv_,
        a.x + this.infoWindowOffset_.x,
        -a.y + this.infoWindowOffset_.y - this.style_.browserAdjustment_
      );
      this.setPosition(
        this.infoWindowDiv_,
        a.x + this.infoWindowOffset_.x + this.style_.infoWindowOffsetX_,
        -a.y + this.infoWindowOffset_.y + this.style_.bottomImageSize_.height - 1
      );
    }

  },

  openInfoWindowOnMarker: function (a, b) {

    var d = L.point(a.getIcon().options.iconAnchor),

      c = L.point(5, 1);
    this.openInfoWindow(

      a.getLatLng(),
      b,

      L.point(d.x - c.x, d.y - c.y)
    );

  },

    openInfoWindow: function (a, b, d) {
    this.infoWindowDiv_ &&

      ((this.infoWindowOffset_ = d || L.point(0, 0)),
        (this.markerPoint_ = a),
        (a = []),
        a.push('<div class="'),
        a.push(this.style_.styleClass_),
        a.push('"><nobr>'),
        a.push(b),
        a.push('</nobr></div>'),
        (this.infoWindowDiv_.innerHTML = a.join('')),
        (a = []),
        a.push('<img src="'),
        a.push(this.style_.bottomImage_),
        a.push('" width="'),
        a.push(this.style_.bottomImageSize_.width.toString()),
        a.push('" height="'),
        a.push(this.style_.bottomImageSize_.height.toString()),
        a.push('">'),
        (this.bottomImageDiv_.innerHTML = a.join('')),

        this.setShow(!0),
        this.draw());

  },

  setShow: function (a) {
    this.visible_ = a;
    this.infoWindowDiv_ &&
      ((this.infoWindowDiv_.style.display = a ? '' : 'none'),
        (this.bottomImageDiv_.style.display = a ? '' : 'none'));

  },

  isHidden: function () {
    return !this.visible_;

  },

  setAutoPanning: function (a) {
    this.autoPanning_ = a;

  }
});
window['picasaInfoWindow.remove'] = picasaInfoWindow$window.prototype.remove;
window['picasaInfoWindow.copy'] = picasaInfoWindow$window.prototype.copy;
window['picasaInfoWindow.draw'] = picasaInfoWindow$window.prototype.draw;
window['picasaInfoWindow.setShow'] = picasaInfoWindow$window.prototype.setShow;
window['picasaInfoWindow.setAutoPanning'] = picasaInfoWindow$window.prototype.setAutoPanning;
var tcSearchTip = 'Search for these photos in Picasa',
  tcEraseButton = 'Erase location info',
  tcEraseTip = 'Erase map coordinates(i.e., GPS information) from these photos',
  tcCloseTip = 'Close this window',
  tcPhotoHere = '1 photo here:',
  tcPhotosHere = '%d photos here:',
  tcMovePhoto = 'Move photo here?',
  tcMovePhotos = 'Move %d photos here?',
  tcPutPhoto = 'Put photo here?',
  tcPutPhotos = 'Put %d photos here?',
  tcOk = 'OK',
  tcCancel = 'Cancel';
function Size(width, height) {
  this.width = width;
  this.height = height;
};
var picasa$geoPanelClass = function (a, b, d, c, e) {
  this.map_ = a;
  this.geocoder_ = e;
  this.searchMarkerOptions_ = {
    icon: d,
    draggable: !0
  };

  this.allMarkers_ = L.featureGroup();
  this.MarkerPicasaData_ = [];
  this.regularMarkerOptions_ = {
    icon: b,
    draggable: !0
  };

  this.panSize_ = new Size(0, 0);
  this.infoWindow_ = c;

  a = L.popup().setLatLng(L.latLng(0, 0));
  a.draw = function () {};

  this.hiddenOverlay_ = a;
  this.infoWindow_ &&
    (this.infoWindow_.DetachFromMap(), this.infoWindow_.AttachToMap(this.map_));
};
picasa$geoPanelClass.prototype.searchMarker_ = null;
picasa$geoPanelClass.prototype.searchMarkerPicasaData_ = null;
picasa$geoPanelClass.prototype.SetMarkerPicasaData = function (a, b) {
  if (this.searchMarker_ === a) return (this.searchMarkerPicasaData_ = b), !0;

  var d = this.allMarkers_.hasLayer(a) ? this.allMarkers_.getLayerId(a) : -1;
  if (-1 === d)
    return (
      !1
    );
  this.MarkerPicasaData_[d] = b;
  return !0;
};
picasa$geoPanelClass.prototype.GetMarkerPicasaData = function (a) {
  if (this.searchMarker_ === a) return this.searchMarkerPicasaData_;
  if (null === a) return null;

  var b = this.allMarkers_.hasLayer(a) ? this.allMarkers_.getLayerId(a) : -1;
  if (-1 === b)
    return null;
  return this.MarkerPicasaData_[b];
};
picasa$geoPanelClass.prototype.currBounds_ = null;
picasa$geoPanelClass.prototype.timeoutID_ = 0;
picasa$geoPanelClass.prototype.panning_ = !1;
// null means the native host has not sent a selection count yet.
picasa$geoPanelClass.prototype.currNumSelected_ = null;
picasa.geoPanelData = null;
var picasa$markerData = function (a, b, d, c, e) {
  this.checksum_ = a;
  this.index_ = b;
  this.thumburl_ = d;
  this.original_latlng_ = c;
  this.num_photos_ = e;
};
picasa$markerData.prototype.MarkerMoved = function (a) {
  return null === this.original_latlng_ ? !0 : !this.original_latlng_.equals(a);
};
// Only the layer name and the fade flag belong in persistent storage.
picasa.viewSettings = function () {
  var key='PicasaOpenMap.view.v1', path='HKCU\\Software\\PicasaOpenMap\\View';
  var value=null, store=null, shell=null, saved={};
  try {
    store=window.localStorage;
    value=store.getItem(key);
  } catch(e) { store=null; }
  // IE's WebBrowser control normally has no Web Storage for file: documents.
  if (!store && location.protocol==='file:' && document.documentMode) {
    try {
      shell=new ActiveXObject('WScript.Shell');
      value=shell.RegRead(path);
    } catch(e) {} // First run, or Windows has disabled this interface.
  }
  try {
    var obj=JSON.parse(value);
    if (obj && typeof obj.layer==='string' && typeof obj.fade==='boolean') saved=obj;
  } catch(e) {}
  return {
    saved:saved,
    save:function (name,faded) {
      var text=JSON.stringify({layer:name,fade:!!faded});
      try {
        if (store) {
          store.setItem(key,text);
          return store.getItem(key)===text;
        }
        if (shell) {
          shell.RegWrite(path,text,'REG_SZ');
          return shell.RegRead(path)===text;
        }
      } catch(e) {}
      return false;
    }
  };
};

// Both gestures finish here. The photo selection is written only on OK.
picasa.placePin = function (mk, position) {
  var g=picasa.geoPanelData;
  if (!mk || g.searchMarker_!==mk) return;
  picasa.stopFollowing_();
  mk.setLatLng(position);
  picasa.setMarkerClickThrough_(mk,false);
  picasa.openMarkerInfoWindow(mk);
};

// A toolbar drop supplies its own destination. Picasa's optional reply
// supplies only the thumbnail, never a second marker or a new dialog.
picasa.dropPin = function (position) {
  var g=picasa.geoPanelData;
  if (g.currNumSelected_===0) return;
  var mk=picasa.createSearchMarker(position,'','','');
  if (!mk) return;
  mk.toolbarDrop_=true;
  g.pinRequestWasDrop_=true;
  picasa.placePin(mk,position);
  // Let the browser finish the mouse gesture before requesting the preview.
  setTimeout(function () {
    if (g.pendingMarker_===mk && g.searchMarker_===mk && g.pinRequestWasDrop_) {
      picasa.notifyPicasa('addMarker',true);
    }
  },0);
};

picasa.receiveDropPreview = function (g, url) {
  var mk=g.searchMarker_, data=g.searchMarkerPicasaData_;
  if (!mk || !mk.toolbarDrop_ || g.pendingMarker_!==mk || !url || !data || data.thumburl_) return;
  data.thumburl_=url;
  if (!g.infoWindow_.visible_) return;
  var box=g.infoWindow_.infoWindowDiv_, button=box.querySelector('.pom-popup button');
  if (!button || box.querySelector('.info_window_thumb')) return;
  var wrap=L.DomUtil.create('div','info_window_thumb');
  var image=L.DomUtil.create('img','',wrap);
  wrap.style.display='none';
  button.parentNode.insertBefore(wrap,button);
  image.onload=function () {
    if (g.pendingMarker_===mk && box.contains(image)) {
      wrap.style.display='';
      picasa.fitBubble(g);
    }
  };
  image.src=picasa.thumbnailUrl(url);
};

picasa.bindPinDrag = function(map) {
  var button=document.getElementById('addMarkerDiv'), el=map.getContainer();
  var icon=document.getElementById('addMarker');
  icon.draggable=false;
  icon.title=picasa.cs?'Klikněte nebo přetáhněte špendlík na mapu':'Click or drag the pin onto the map';
  function overControl(ev,win) {
    // Mouse capture can make elementFromPoint report the source button in IE.
    var controls=el.querySelectorAll('.leaflet-control'), i;
    function inside(node) {
      var r=node.getBoundingClientRect();
      return ev.clientX>=r.left && ev.clientX<r.right && ev.clientY>=r.top && ev.clientY<r.bottom;
    }
    for (i=0;i<controls.length;i++) if (inside(controls[i])) return true;
    return win.visible_ && inside(win.infoWindowDiv_);
  }
  L.DomEvent.on(button,'mousedown',function(e) {
    if (e.button!==0) return;
    var g=picasa.geoPanelData;
    if (!g || g.cancelDrag_) return;
    L.DomEvent.preventDefault(e);
    var start=map.mouseEventToContainerPoint(e), ghost=null;
    function move(ev) {
      var p=map.mouseEventToContainerPoint(ev);
      if (!ghost && p.distanceTo(start)<4) return;
      if (!ghost) {
        ghost=L.DomUtil.create('img','pom-moving-pin',el);
        ghost.src='mm_20_green.png';
        ghost.alt='';
        ghost.draggable=false;
      }
      ghost.style.left=Math.round(p.x-6)+'px';
      ghost.style.top=Math.round(p.y-20)+'px';
      L.DomEvent.preventDefault(ev);
    }
    function cleanup() {
      document.removeEventListener('mousemove',move,true);
      document.removeEventListener('mouseup',up,true);
      document.removeEventListener('pointerup',pointerUp,true);
      document.removeEventListener('keydown',key,true);
      window.removeEventListener('blur',cleanup,false);
      if (ghost && ghost.parentNode) ghost.parentNode.removeChild(ghost);
      g.cancelDrag_=null;
    }
    function key(ev){if(ev.keyCode===27) cleanup();}
    function pointerUp(ev) {
      if (ghost && ev.pointerType==='mouse') up(ev);
    }
    function up(ev) {
      if (ev.button!==0 || g.cancelDrag_!==cleanup) return;
      cleanup();
      if (!ghost) return; // Normal click: keep Picasa's original button handler.
      function swallow(click) {
        click.stopPropagation();
        click.preventDefault();
      }
      document.addEventListener('click',swallow,true);
      setTimeout(function(){document.removeEventListener('click',swallow,true);},0);
      var p=map.mouseEventToContainerPoint(ev), size=map.getSize();
      if (p.x<0 || p.y<0 || p.x>=size.x || p.y>=size.y || overControl(ev,g.infoWindow_)) return;
      picasa.dropPin(map.containerPointToLatLng(p));
    }
    g.cancelDrag_=cleanup;
    document.addEventListener('mousemove',move,true);
    document.addEventListener('mouseup',up,true);
    document.addEventListener('pointerup',pointerUp,true);
    document.addEventListener('keydown',key,true);
    window.addEventListener('blur',cleanup,false);
  });
};

// Lay out the whole bubble after its thumbnail loads. Keep address text together.
picasa.fitBubble = function (g) {
  var map=g.map_, win=g.infoWindow_, box=win.infoWindowDiv_;
  var size=map.getSize();
  if (!win.visible_ || !size.x || !size.y || !box.firstChild) return;
  var tight=size.x<286, margin=tight?6:60, address=box.querySelector('.pom-address');
  var width=Math.min(address?310:194,Math.max(96,size.x-2*margin));
  var foot=Math.max(22,Math.min(map.attributionControl.getContainer().offsetHeight+8,Math.floor(size.y/4)));
  var frame=box.firstChild, img=frame.querySelector('.info_window_thumb img');
  box.style.width=width+'px';
  win.style_.infoWindowOffsetX_=-Math.round(width/2);
  frame.style.maxHeight='none';
  if (address) address.style.font='';
  if (img) {
    img.parentNode.style.display='';
    img.style.maxWidth=Math.min(170,width-12)+'px';
    img.style.maxHeight='105px';
  }
  // Prefer the space below the toolbar on narrow panels. A tall confirmation
  // can overlap the toolbar if the panel is too short to show both.
  var top=tight?Math.max(8,Math.min(124,size.y-foot-44-frame.offsetHeight)):8;
  var room=Math.max(68,size.y-top-foot-44);
  if (address && frame.offsetHeight>room+70) address.style.font='11px/1.15 Arial';
  if (img && frame.offsetHeight>room) {
    img.style.maxHeight=Math.max(26,img.offsetHeight-(frame.offsetHeight-room)-2)+'px';
    if (address && frame.offsetHeight>room) img.parentNode.style.display='none';
  }
  frame.style.maxHeight=room+'px';
  win.draw();
  var p=map.latLngToContainerPoint(win.markerPoint_);
  var left=p.x+win.infoWindowOffset_.x+win.style_.infoWindowOffsetX_;
  var dx=left<margin?left-margin:Math.max(0,left+width+margin-size.x);
  var dy=Math.min(0,p.y-top-box.offsetHeight-44) || Math.max(0,p.y+foot-size.y);
  if (dx || dy) map.panBy([dx,dy],{animate:false});
};

function picasa_initialize(a, b, d, c, e) {

  picasa.initLog();
  document.getElementById('errorDiv').innerHTML = b;
  document.getElementById('searchErrorDiv').innerHTML = d;
  document.getElementById('addMarker').setAttribute('alt', c);
  try {
    try {
      eval(e);
    } catch (f) {}
    // Set only in a local copy with appropriate service access. Never publish keys.
    var access = {
      czOrtho:false, language:'auto',
      // Use an authorized Nominatim /search endpoint, or leave empty for coordinates only.
      nominatim:'https://nominatim.openstreetmap.org/search',
      mapy:'', mapbox:'', stadia:'', thunderforest:'', jawg:'', carto:'',
      esriLicensed:false, osmDeApproved:false, osmMapnikApproved:false
    };
    // Prefer Picasa's localized strings over the Windows locale.
    var ui=[b,d,c,tcCancel].join(' ');
    picasa.cs=access.language==='cs' || (access.language==='auto' &&
      (/vyhledávání|zkuste prosím|zrušit|umístění/i.test(ui) ||
       (!b && !d && !c && /^cs(-|$)/i.test(navigator.language || navigator.userLanguage || ''))));
    picasa.searchEndpoint=access.nominatim;
    var osmCredit = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
    var layers = {};
    function add(name, url, nativeZoom, credit) {
      layers[name] = L.tileLayer(url, {
        minZoom:-3, minNativeZoom:0, maxNativeZoom:nativeZoom, maxZoom:19,
        attribution:credit
      });
      return layers[name];
    }
    function bkg(name, style) {
      var t = add(name,'https://sgx.geodatenzentrum.de/wmts_topplus_open/tile/1.0.0/'+style+
        '/default/WEBMERCATOR/{matrix}/{y}/{x}.png',18,
        'Kartendarstellung: &copy; BKG '+new Date().getFullYear()+
        ' <a href="https://www.govdata.de/dl-de/by-2-0">dl-de/by-2-0</a> '+
        '<a href="https://sgx.geodatenzentrum.de/web_public/gdz/datenquellen/datenquellen_topplusopen.html">Datenquellen</a>');
      t.options.matrix = function (d) { return d.z < 10 ? '0'+d.z : d.z; };
      return t;
    }
    var first = bkg('TopPlusOpen Color','web');
    bkg('TopPlusOpen Grey','web_grau');
    bkg('TopPlusOpen Light','web_light');
    bkg('TopPlusOpen Light Grey','web_light_grau');
    add('OpenTopoMap','https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',17,
        osmCredit+', SRTM | <a href="https://opentopomap.org">OpenTopoMap</a> (CC BY-SA)');
    var eox = 'https://tiles.maps.eox.at/wmts/1.0.0/';
    var suffix = '/default/g/{z}/{y}/{x}.jpg';
    var link = '<a href="https://maps.eox.at/">EOX::Maps</a>';
    var terrain = link+' | Data '+osmCredit+' and <a href="https://maps.eox.at/#data">others</a>, Rendering &copy; <a href="https://eox.at">EOX</a>';
    add('OpenStreetMap (EOX)',eox+'osm_3857'+suffix,15,link+' | Data '+osmCredit+
        ', Rendering &copy; <a href="https://eox.at">EOX</a> and <a href="https://github.com/mapserver/basemaps">MapServer</a>');
    add('EOX Terrain',eox+'terrain_3857'+suffix,14,terrain);
    add('EOX Terrain Light',eox+'terrain-light_3857'+suffix,14,terrain);
    add('Satellite 2025 (non-commercial)',eox+'s2cloudless-2025_3857'+suffix,14,
        'EOxCloudless <a href="https://cloudless.eox.at">https://cloudless.eox.at</a> by <a href="https://eox.at">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2025) <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>');
    if (access.czOrtho) {
      var cz=add('CZ ortho (ČÚZK)','https://ags.cuzk.gov.cz/arcgis1/rest/services/ORTOFOTO_WM/MapServer/tile/{z}/{y}/{x}',19,
          '<a href="https://geoportal.cuzk.gov.cz/">ČÚZK, 2024–2025</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>');
      cz.options.bounds=L.latLngBounds([48.48,12.05],[51.07,18.89]);
      cz.options.minZoom=6;
    }
    if (access.mapy && access.mapy.trim()) {
      var providerCredit='<a target="_blank" href="https://api.mapy.com/copyright">&copy; Seznam.cz a.s. a další</a>';
      var providerLogo=L.control({position:'bottomleft'});
      providerLogo.onAdd=function(){
        var a=L.DomUtil.create('a');
        a.href='https://mapy.com/';
        a.target='_blank';
        a.innerHTML='<img alt="Mapy.com" height="32" style="height:32px;display:block" src="https://api.mapy.com/img/api/logo.svg">';
        L.DomEvent.disableClickPropagation(a);
        return a;
      };
      var addProviderLayer=function(style,label) {
        var url='https://api.mapy.com/v1/maptiles/'+style+'/256/{z}/{x}/{y}?lang='+
          (picasa.cs?'cs':'en')+'&apikey='+encodeURIComponent(access.mapy.trim());
        var layer=add('Mapy.com '+label,url,19,providerCredit);
        layer.on('add',function(){providerLogo.addTo(h);});
        layer.on('remove',function(){providerLogo.remove();});
      };
      addProviderLayer('outdoor','Outdoor');
      addProviderLayer('aerial','Aerial');
    }
    if (access.mapbox && /^pk\./.test(access.mapbox)) {
      var mb=add('Mapbox Satellite','https://api.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.jpg90?access_token='+encodeURIComponent(access.mapbox),19,
        '<a href="https://www.mapbox.com/">© Mapbox</a> · '+osmCredit+
        ' · © Maxar · <a id="mbFeedback" target="_blank" href="https://apps.mapbox.com/feedback/">Improve this map</a>');
      var brand=L.control({position:'bottomleft'});
      brand.onAdd=function(){
        var a=L.DomUtil.create('a');
        a.href='https://www.mapbox.com/';a.target='_blank';
        a.innerHTML='<img width="85" height="21" src="mapbox.svg" alt="Mapbox">';
        L.DomEvent.disableClickPropagation(a);
        return a;
      };
      function updateFeedback() {
        var a=document.getElementById('mbFeedback'), p=h.getCenter().wrap();
        if(a) a.href='https://apps.mapbox.com/feedback/#/'+p.lng+'/'+p.lat+'/'+h.getZoom();
      }
      mb.on('add',function(){brand.addTo(h);h.on('moveend',updateFeedback);setTimeout(updateFeedback,0);});
      mb.on('remove',function(){h.off('moveend',updateFeedback);brand.remove();});
    }
    if (access.osmMapnikApproved) add('OpenStreetMap Mapnik','https://tile.openstreetmap.org/{z}/{x}/{y}.png',19,osmCredit);
    if (access.osmDeApproved) add('OpenStreetMap DE','https://tile.openstreetmap.de/{z}/{x}/{y}.png',18,osmCredit);
    if (access.esriLicensed) {
      var arc = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
      var tail = '/MapServer/tile/{z}/{y}/{x}';
      add('Esri WorldTopoMap',arc+'World_Topo_Map'+tail,19,'Tiles &copy; Esri, HERE, Garmin, USGS, NGA, EPA, NPS and the GIS User Community');
      add('Esri WorldImagery',arc+'World_Imagery'+tail,19,'Tiles &copy; Esri, Maxar, Earthstar Geographics and the GIS User Community');
    }
    if (access.carto) {
      var carto = 'https://basemaps.cartocdn.com/';
      var ct = '/{z}/{x}/{y}.png?key='+encodeURIComponent(access.carto);
      var cc = osmCredit+', &copy; <a href="https://carto.com/attribution/">CARTO</a>';
      add('CARTO Voyager',carto+'rastertiles/voyager'+ct,19,cc);
      add('CARTO Positron',carto+'light_all'+ct,19,cc);
      add('CARTO Positron (no labels)',carto+'light_nolabels'+ct,19,cc);
    }
    if (access.stadia) {
      var st = 'https://tiles.stadiamaps.com/tiles/';
      var sk = '?api_key='+encodeURIComponent(access.stadia);
      var sc = '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a>, '+osmCredit;
      add('Stadia Outdoors',st+'outdoors/{z}/{x}/{y}.png'+sk,19,sc);
      add('Stadia Alidade Smooth',st+'alidade_smooth/{z}/{x}/{y}.png'+sk,19,sc);
      add('Stadia Alidade Satellite',st+'alidade_satellite/{z}/{x}/{y}.jpg'+sk,19,
        '&copy; CNES, Distribution Airbus DS, &copy; Airbus DS, &copy; PlanetObserver (Contains Copernicus Data) | '+sc);
    }
    if (access.jawg) add('Jawg Terrain','https://tile.jawg.io/jawg-terrain/{z}/{x}/{y}.png?access-token='+encodeURIComponent(access.jawg),19,
      '<a href="https://jawg.io" title="Tiles Courtesy of Jawg Maps">&copy; Jawg Maps</a>, '+osmCredit);
    if (access.thunderforest) add('Thunderforest Outdoors','https://api.thunderforest.com/outdoors/{z}/{x}/{y}.png?apikey='+encodeURIComponent(access.thunderforest),19,
      '&copy; <a href="https://www.thunderforest.com/">Thunderforest</a>, '+osmCredit);
    var h = L.map('map_canvas', {
      zoomControl:false, zoomAnimation:false, fadeAnimation:false, markerZoomAnimation:false,
      minZoom:-3, maxZoom:19, trackResize:true
    });
    var preferences=picasa.viewSettings(), saved=preferences.saved;
    var activeName=Object.prototype.hasOwnProperty.call(layers,saved.layer)?saved.layer:'TopPlusOpen Color';
    first=layers[activeName];
    first.addTo(h);
    picasa.osmAttribution=(picasa.cs?'Hledání':'Search')+' · Nominatim '+osmCredit;
    var fade = L.layerGroup();
    var overlays = {};
    overlays[picasa.cs ? 'Zesvětlit mapu' : 'Fade map'] = fade;
    h.getContainer().style.backgroundColor = '#fff';
    fade.on('add remove', function (ev) {
      h.getPane('tilePane').style.opacity = ev.type === 'add' ? '0.44' : '1';
    });
    var switcher = L.control.layers(layers, overlays).addTo(h);
    var status = L.DomUtil.create('div','tile-warning',switcher.getContainer().querySelector('.leaflet-control-layers-list'));
    var errors = 0;
    h.on('baselayerchange',function () {errors=0;status.innerText='';});
    for (var name in layers) if (Object.prototype.hasOwnProperty.call(layers,name)) {
      layers[name].on('tileerror',function () {
        if (h.hasLayer(this) && ++errors>=3) status.innerText=picasa.cs ? 'Chybí dlaždice. Zkuste jinou mapu.' : 'Missing tiles. Try another map.';
      }).on('tileload',function () {if(h.hasLayer(this)){errors=0;status.innerText='';}});
    }
    if (first.options.bounds) h.setView(first.options.bounds.getCenter(),first.options.minZoom);
    else h.setView([40.979898, -98.261719], 4);
    if (saved.fade) fade.addTo(h);
    h.on('baselayerchange overlayadd overlayremove',function(ev) {
      if (ev.type==='baselayerchange') activeName=ev.name;
      else if(ev.layer!==fade) return;
      preferences.save(activeName,h.hasLayer(fade));
    });
    L.control.zoom().addTo(h);
    L.control.scale({imperial:false}).addTo(h);
    h.on('dragstart zoomstart', function () {
      var g = picasa.geoPanelData;
      if (g && !g.fitting_) g.manualView_ = true;
    });
    h.on('resize', function () {
      var g = picasa.geoPanelData;
      if (g && g.infoWindow_.visible_) return picasa.fitBubble(g);
      if (g && g.viewBounds_ && !g.pendingMarker_ && !g.searchMarker_ && !g.mapOnlyView_) {
        picasa.fitPhotos(g, !g.deferredFit_);
      }
    });
    var AddMarkerControl = L.Control.extend({
      options: { position: 'topleft' },
      onAdd: function () {
        var box = L.DomUtil.create('div', 'leaflet-bar picasa-addmarker');
        var k = document.getElementById('addMarkerDiv');
        k.style.position = 'static';
        k.style.display = 'block';
        box.appendChild(k);
        L.DomEvent.disableClickPropagation(box);
        return box;
      }
    });
    new AddMarkerControl().addTo(h);
    picasa.bindPinDrag(h);
    h.on('click', function (ev) {
      var g = picasa.geoPanelData;
      if (g && g.pendingMarker_ && !g.followMove_) {
        g.pendingMarker_.setLatLng(ev.latlng);
        picasa.handleDragEnd.call(g.pendingMarker_);
      }
    });
    b = L.icon({
      iconUrl: 'mm_20_red.png',
      iconSize: [12, 20],
      iconAnchor: [6, 20],
      popupAnchor: [5, 1],
      shadowUrl: 'mm_20_shadow.png',
      shadowSize: [22, 20]
    });
    d = L.icon({
      iconUrl: 'mm_20_green.png',
      iconSize: [12, 20],
      iconAnchor: [6, 20],
      popupAnchor: [5, 1],
      shadowUrl: 'mm_20_shadow.png',
      shadowSize: [22, 20]
    });
    var k = new picasaInfoWindow$style(
        'bottom_image.gif',

        new Size(24, 24),
        'info_window_bottom_image',
        -50
      ),
      m = new picasaInfoWindow$window(document, k);
    picasa.geoPanelData = new picasa$geoPanelClass(
      h,
      b,
      d,
      m,
      null
    );
    picasa.scriptQueue.scheduleQueueProcessing();
    document.getElementById('errorDiv').style.display = 'none';
    return true;
  } catch (error) { return showError(error); }
}
picasa.resetEdit = function () {
  var g = picasa.geoPanelData;
  if (g.cancelDrag_) g.cancelDrag_();
  g.lookupPending_=false;
  g.pendingQuery_=null;
  if (picasa.cancelLookup) picasa.cancelLookup();
  picasa.searchId = (picasa.searchId || 0) + 1;
  document.getElementById('searchErrorDiv').style.display = 'none';
  document.getElementById('map_canvas').style.opacity = '1';
  var old = g.pendingMarker_;
  if (old && old !== g.searchMarker_) {
    var data = g.GetMarkerPicasaData(old);
    if (data) old.setLatLng(data.original_latlng_).setIcon(g.regularMarkerOptions_.icon);
  }
  g.pendingMarker_ = null;
  g.previewIndex_ = null;
  g.infoWindow_.setShow(false);
  picasa.removeSearchMarker();
};
picasa.handleClick = function () {
  var g = picasa.geoPanelData, data = g.GetMarkerPicasaData(this);
  if (!data) return;
  if (g.pendingMarker_ === this) return picasa.handleDragEnd.call(this);
  picasa.resetEdit();
  if (data.thumburl_) return picasa.openMarkerInfoWindow(this);
  picasa.requestThumb(this,data);
};
picasa.requestThumb = function (marker,data) {
  var g=picasa.geoPanelData;
  var h = document.getElementById('hiddenDiv');
  h.setAttribute('checksum', String(data.checksum_));
  h.setAttribute('latlng', marker.getLatLng().toUrlValue());
  h.setAttribute('markindex', String(data.index_));
  g.previewIndex_ = data.index_;
  picasa.notifyPicasa('hiddenDiv');
};
picasa.handleDragStart = function () {
  var g = picasa.geoPanelData;
  if (g.pendingMarker_ !== this) picasa.resetEdit();
  g.infoWindow_.setShow(false);
};
picasa.handleDragEnd = function () {
  var g=picasa.geoPanelData, data=g.GetMarkerPicasaData(this);
  picasa.openMarkerInfoWindow(this);
  if (data && !data.thumburl_ && this!==g.searchMarker_ && g.previewIndex_!==data.index_)
    picasa.requestThumb(this,data);
};
picasa.escape = function (s) {
  return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
};
picasa.thumbnailUrl = function (value) {
  var url=String(value);
  return /^data:/i.test(url) ? url : url+(url.indexOf('?')<0?'?':'&')+Date.now();
};
picasa.openMarkerInfoWindow = function (marker) {
  var g = picasa.geoPanelData, data = g.GetMarkerPicasaData(marker);
  if (!data) return;
  var adding = marker === g.searchMarker_, moving = !adding && data.MarkerMoved(marker.getLatLng());
  var amount = data.num_photos_ || 1, multi = amount > 1;
  var title = adding ? (multi ? tcPutPhotos : tcPutPhoto) :
    moving ? (multi ? tcMovePhotos : tcMovePhoto) : (multi ? tcPhotosHere : tcPhotoHere);
  var esc = picasa.escape, checksum = esc(data.checksum_);
  var html = '<div class="info_window_title">' + esc(title.replace('%d',amount)) + '</div>';
  if (adding && marker.placeLabel) html = '<div class="pom-address" title="'+esc(marker.placeLabel)+'">'+esc(marker.placeLabel)+'</div>'+html;
  if (data.thumburl_) {
    var url=picasa.thumbnailUrl(data.thumburl_);
    var img = '<img style="max-width:170px;max-height:105px" src="' + esc(url) + '">';
    html += '<div class="info_window_thumb">' + (adding ? img :
      '<a href="showphotos:' + checksum + '" title="' + esc(tcSearchTip) + '">' + img + '</a>') + '</div>';
  }
  if (adding || moving) {
    g.pendingMarker_ = marker;
    if (moving) marker.setIcon(g.searchMarkerOptions_.icon);
    html += '<button onclick="picasa.confirmGeotag()">' + esc(tcOk) + '</button> ' +
      '<button onclick="picasa.cancelMarker()" title="' +
      (marker.searchResult ? (picasa.cs?'Jen mapa bez změny fotky. Příště zkuste @Praha.':'Map only, no photo change. Try @Paris next time.') : esc(tcCancel)) +
      '">' + esc(tcCancel) + '</button>';
  } else {
    g.pendingMarker_ = null;
    marker.setIcon(g.regularMarkerOptions_.icon);
    html += '<button title="' + esc(tcCloseTip) + '" onclick="picasa.cancelMarker()">&#215;</button> ' +
      '<a href="cleargeotag:' + checksum + '" title="' + esc(tcEraseTip) + '">' + esc(tcEraseButton) + '</a>';
  }
  g.infoWindow_.openInfoWindowOnMarker(marker, '<div class="pom-popup">' + html + '</div>');
  var box=g.infoWindow_.infoWindowDiv_, image=box.querySelector('.info_window_thumb img');
  if (image && !image.complete) image.onload=function(){
    if (box.contains(image)) picasa.fitBubble(g);
  };
  picasa.fitBubble(g);
};
picasa.confirmGeotag = function () {
  var g = picasa.geoPanelData, marker = g.pendingMarker_;
  if (!marker) return;
  var data = g.GetMarkerPicasaData(marker);
  if (!data) return;
  g.infoWindow_.setShow(false);
  g.pendingMarker_ = null;
  g.savedPosition_ = marker.getLatLng().toUrlValue();
  if (marker !== g.searchMarker_) {
    data.original_latlng_ = marker.getLatLng();
    marker.setIcon(g.regularMarkerOptions_.icon);
  } else picasa.removeSearchMarker();
  picasa.sendGeotag('geotag:' + data.checksum_ + ',' + g.savedPosition_);
};
picasa.sendGeotag = function (url) {
  window.location.href = url;
};
picasa.cancelMarker = function () {
  var g=picasa.geoPanelData, m=g.pendingMarker_;
  var restore=m && m!==g.searchMarker_;
  picasa.resetEdit();
  if (restore) g.map_.panTo(m.getLatLng(),{animate:false});
};
picasa.beginAddingMarkers = function () {
  var g = picasa.geoPanelData;
  if (!g) return;
  picasa.resetEdit();
  g.mapOnlyView_=false;
  g.viewBounds_ = null;
  g.map_.removeLayer(g.allMarkers_);
  g.allMarkers_.clearLayers();
  g.allMarkers_ = L.featureGroup();
  g.MarkerPicasaData_ = [];
  picasa.picasaIndexToLayer_ = {};
  g.currBounds_ = L.latLngBounds([]);
  g.keys_ = {};
  g.overlap_ = false;
};
picasa.addMarker = function (lat, lng, checksum, count) {
  var g = picasa.geoPanelData;
  if (!g || !g.currBounds_ || lat == null || lng == null ||
      !isFinite(lat) || !isFinite(lng) || Math.abs(lat)>90 || Math.abs(lng)>180) return;
  var pos = L.latLng(+lat, +lng);
  g.currBounds_.extend(pos);
  var key = 'id:' + checksum;
  var point = 'point:' + pos.toUrlValue();
  if (g.previous_ && (g.previous_[key] || g.previous_[point])) g.overlap_ = true;
  if (checksum != null && checksum != -1) g.keys_[key] = true;
  g.keys_[point] = true;
  var marker = L.marker(pos, {icon:g.regularMarkerOptions_.icon, draggable:true});
  g.allMarkers_.addLayer(marker);
  var index = g.allMarkers_.getLayerId(marker);
  picasa.picasaIndexToLayer_[index] = marker;
  g.SetMarkerPicasaData(marker, new picasa$markerData(checksum, index, '', pos, count));
  marker.on('click', picasa.handleClick);
  marker.on('dragstart', picasa.handleDragStart);
  marker.on('dragend', picasa.handleDragEnd);
};

picasa.fitPhotos = function (g, keep) {
  var map = g.map_, bounds = g.viewBounds_, size = map.getSize();
  if (!size.x || !size.y) { g.deferredFit_ = !keep; return; }
  g.deferredFit_ = false;
  map.stop();
  var x = Math.min(20, Math.floor(size.x / 6));
  var top = Math.min(144, Math.floor(size.y / 3));
  var attribution = map.attributionControl.getContainer();
  var bottom = Math.min(Math.max(86, attribution.offsetHeight+12), Math.floor(size.y / 3));
  var nw = map.latLngToContainerPoint(bounds.getNorthWest());
  var se = map.latLngToContainerPoint(bounds.getSouthEast());
  if (keep && nw.x >= x && se.x <= size.x-x && nw.y >= top && se.y <= size.y-bottom) return;
  g.fitting_ = true;
  try {
    map.fitBounds(bounds, {
      paddingTopLeft:[x,top], paddingBottomRight:[x,bottom],
      maxZoom:keep ? map.getZoom() : 15, animate:false
    });
  } finally { g.fitting_ = false; }
};
picasa.endAddingMarkers = function (fitRequested) {
  var g = picasa.geoPanelData;
  if (!g || !g.currBounds_) return;
  var bounds = g.currBounds_;
  g.currBounds_ = null;
  var saved = g.savedPosition_ && g.keys_['point:' + g.savedPosition_];
  g.previous_ = g.keys_;
  g.savedPosition_ = null;
  if (!bounds.isValid()) return;
  g.viewBounds_ = bounds;

  // No folder ID is exposed. Use the original fit hint and shared markers.
  // Never preserve zoom at the expense of a marker outside the viewport.
  var keep = !!(saved || (g.overlap_ && (!fitRequested || g.manualView_)));
  if (!keep) g.manualView_ = false;
  g.map_.invalidateSize({pan:false, animate:false});
  picasa.fitPhotos(g, keep);
  g.allMarkers_.addTo(g.map_);
};
picasa.updateMarker = function (a, b) {
  a = Number(a);
  var d = picasa.picasaIndexToLayer_ && picasa.picasaIndexToLayer_[a];
  if (picasa.geoPanelData.map_ && d) {
    picasa.geoPanelData.GetMarkerPicasaData(d).thumburl_ = b;
    if (picasa.geoPanelData.previewIndex_ === a && (!picasa.geoPanelData.pendingMarker_ || picasa.geoPanelData.pendingMarker_===d)) picasa.openMarkerInfoWindow(d);
  }
};
picasa.handlePanning = function () {
  var g = picasa.geoPanelData;
  if (g.panning_) g.map_.panBy([-g.panSize_.width, -g.panSize_.height], {animate:false});
};
// Leaflet's translated map pane is a separate stacking context below the controls.
// Temporarily move just the moving pin outside it. All controls stay clickable.
picasa.floatPin = function (g, mk) {
  var map=g.map_, el=mk.getElement();
  if (!el) return;
  var parent=el.parentNode, front=document.createElement('div');
  front.className='picasa-floating-pin';
  front.style.cssText='position:absolute;left:0;top:0;z-index:1600;pointer-events:none';
  function align() {
    L.DomUtil.setPosition(front,map.layerPointToContainerPoint(L.point(0,0)));
  }
  map.getContainer().appendChild(front);
  front.appendChild(el);
  align();
  map.on('move viewreset',align);
  g.releasePin_=function(){
    map.off('move viewreset',align);
    if(el.parentNode===front && map.hasLayer(mk)) parent.appendChild(el);
    if(front.parentNode) front.parentNode.removeChild(front);
    picasa.setMarkerClickThrough_(mk,false);
    g.releasePin_=null;
  };
};
picasa.stopFollowing_ = function () {
  var g = picasa.geoPanelData;
  if (!g || !g.map_) return;
  if (g.releasePin_) g.releasePin_();
  g.followMove_ && (g.map_.off('mousemove', g.followMove_), (g.followMove_ = null));
  g.followClick_ && (g.map_.off('click', g.followClick_), (g.followClick_ = null));
  g.panning_ = !1;
  g.panSize_ = new Size(0, 0);
};
picasa.setMarkerClickThrough_ = function (mk, through) {
  var el = mk && mk.getElement ? mk.getElement() : null;
  el && (el.style.pointerEvents = through ? 'none' : '');
};
picasa.newPlaceMarker = function (a, b) {

  var g = picasa.geoPanelData;
  if (!g || !g.map_) return;
  try {
    if (g.pinRequestWasDrop_) return picasa.receiveDropPreview(g,b);
    picasa.stopFollowing_();
    var map = g.map_,
      cont = map.getContainer(),
      x = cont.clientWidth / 2,
      y = cont.clientHeight / 2,
      btn = document.getElementById('addMarkerDiv');
    if (btn && btn.getBoundingClientRect) {
      var r = btn.getBoundingClientRect(),
        mr = cont.getBoundingClientRect();
      x = Math.min(cont.clientWidth-9, r.right - mr.left + 16);
      y = Math.min(cont.clientHeight-3, r.bottom - mr.top);
    }
    var mk = picasa.createSearchMarker(picasa.fromContainerPixelToLatLng(x, y), b, a, '');
    if (!mk) return;

    picasa.setMarkerClickThrough_(mk, !0);
    picasa.floatPin(g,mk);
    g.followMove_ = function (ev) {
      if (g.searchMarker_ !== mk) return picasa.stopFollowing_();
      var ll = ev.latlng;
      mk.setLatLng(ll);
      var w = cont.offsetWidth,
        h = cont.offsetHeight,
        p = ev.containerPoint,
        dx = 0,
        dy = 0;
      if (89 > ll.lat && -89 < ll.lat) {
        dx = 10 > p.x ? 2 : 10 > w - p.x ? -2 : 0;
        dy = 10 > p.y ? 2 : 10 > h - p.y ? -2 : 0;
      }
      0 != dx || 0 != dy ?
        ((g.panSize_ = new Size(dx, dy)), (g.panning_ = !0), picasa.handlePanning()) :
        (g.panning_ = !1);
    };
    g.followClick_ = function (ev) {
      if (g.searchMarker_!==mk) return picasa.stopFollowing_();
      picasa.placePin(mk,ev.latlng);
    };
    map.on('mousemove', g.followMove_);
    map.on('click', g.followClick_);
  } catch (l) { return showError(l); }
};
picasa.removeSearchMarker = function () {
  var g = picasa.geoPanelData;
  if (!g) return;
  picasa.stopFollowing_();
  g.searchMarker_ &&
    (g.map_ && g.map_.removeLayer(g.searchMarker_), // [geotag] setMap(null) does not exist in Leaflet
      g.pendingMarker_ === g.searchMarker_ && (g.pendingMarker_ = null),
      (g.searchMarker_ = null),
      (g.searchMarkerPicasaData_ = null),
      g.infoWindow_ &&
      (g.infoWindow_.DetachFromMap(), g.infoWindow_.AttachToMap(g.map_)));
};
picasa.createSearchMarker = function (a, b, d, c) {
  if (picasa.geoPanelData.map_) {
    picasa.resetEdit();
    var e = {

      draggable: !0,

      icon: picasa.geoPanelData.searchMarkerOptions_.icon,
    };

    picasa.geoPanelData.searchMarker_ = L.marker(a, e).addTo(picasa.geoPanelData.map_);
    a = new picasa$markerData(
      -1,
      -1,
      b,
      a,
      picasa.geoPanelData.currNumSelected_
    );
    picasa.geoPanelData.SetMarkerPicasaData(
      picasa.geoPanelData.searchMarker_,
      a
    );

    picasa.geoPanelData.searchMarker_.addEventListener(
      'click',
      function () {
        picasa.openMarkerInfoWindow(picasa.geoPanelData.searchMarker_, c, d);
      }
    );

    picasa.geoPanelData.searchMarker_.addEventListener(
      'dragstart',
      function () {
        picasa.geoPanelData.infoWindow_.setShow(!1);
      }
    );

    picasa.geoPanelData.searchMarker_.addEventListener(
      'dragend',
      function () {
        picasa.openMarkerInfoWindow(picasa.geoPanelData.searchMarker_, c, d);
      }
    );
    return picasa.geoPanelData.searchMarker_;
  }
};
picasa.fromContainerPixelToLatLng = function (a, b) {

  var d = L.point(a, b),

    c = L.latLng(0, 0);
  picasa.geoPanelData.hiddenOverlay_ &&

    (c = picasa.geoPanelData.map_.containerPointToLatLng(d));
  return c;
};
picasa.fromLatLngToContainerPixel = function (a) {

  var b = L.point(0, 0);
  picasa.geoPanelData.hiddenOverlay_ &&

    (b = picasa.geoPanelData.map_.latLngToContainerPoint(a));
  return b;
};
picasa.beginDragAndDrop = function (a, b, c, d) {
  picasa._dndChecksum = c || '';
  picasa._dndThumburl = d || '';
  if (picasa.geoPanelData.map_) {
    var e = picasa.fromContainerPixelToLatLng(a, b);
    picasa.createSearchMarker(e, picasa._dndThumburl, picasa._dndChecksum, '');
    document.getElementById('map_canvas').style.opacity = '0.3';
  }
};
picasa.updateDragAndDrop = function (a, b) {
  if (picasa.geoPanelData.map_ && picasa.geoPanelData.searchMarker_) {
    var d = picasa.fromContainerPixelToLatLng(a, b);
    picasa.geoPanelData.searchMarker_.setLatLng(d);
  }
};
picasa.endDragAndDrop = function (a, b, d, c, e) {
  document.getElementById('map_canvas').style.opacity = '1';
  if (!picasa.geoPanelData.map_) return;
  if (a) {
    picasa.resetEdit();
    return;
  }
  if (null !== picasa.geoPanelData.searchMarker_) {
    var latlng = picasa.fromContainerPixelToLatLng(b, d);

    var thumburl = e || picasa._dndThumburl || '';
    var checksum = picasa._dndChecksum || '';
    picasa.createSearchMarker(latlng, thumburl, checksum, '');

    picasa.openMarkerInfoWindow(picasa.geoPanelData.searchMarker_, '', c);
  }
};
picasa.setMapType = function () {};
picasa.setNumSelected = function (a) {
  var g=picasa.geoPanelData;
  if (!g || a==null || !/^\d+$/.test(String(a).trim())) return;
  var count=Number(a);
  if (g.currNumSelected_===count) return;
  var first=g.currNumSelected_===null, mk=g.searchMarker_;
  g.currNumSelected_=count;
  if (first && count && mk && mk.toolbarDrop_) {
    g.searchMarkerPicasaData_.num_photos_=count;
    if (g.pendingMarker_===mk && g.infoWindow_.visible_) picasa.openMarkerInfoWindow(mk);
    return;
  }
  if ((g.cancelDrag_ && (!first || !count)) || g.lookupPending_ ||
      (mk && (mk.searchResult || mk.toolbarDrop_))) picasa.resetEdit();
};
picasa.notifyPicasa = function (a, previewOnly) {
  if (picasa.notifying_) return;
  if (a==='addMarker' && picasa.geoPanelData) {
    picasa.geoPanelData.pinRequestWasDrop_=previewOnly===true;
  }
  picasa.notifying_ = !0;
  try {
    var b = window.WebBrowserPicasaPlugin;
    if (b)
      try {
        b.elementEventNotify(a, 'click');
      } catch (d) {
        if (!previewOnly) alert(
          'An exception occurred calling plugin. Error name: ' +
          d.name +
          '. Error message: ' +
          d.message
        );
      }
    var el = document.getElementById(a);
    el && el.click();
  } finally {
    picasa.notifying_ = !1;
  }
};

picasa.cs=false;
// Adapted from ClaudiaLev's manual Nominatim search (discussion #9).
// Public server policy: https://operations.osmfoundation.org/policies/nominatim/
// The client limiter works per panel. Enforce the application-wide limit at deployment.
picasa.osmSearch = (function () {
  var cache=[], next=0, blocked=false;
  var publicUrl='https://nominatim.openstreetmap.org/search';
  function parse(body) {
    var data=JSON.parse(body);
    if (!Array.isArray(data)) throw Error('JSON');
    if (!data.length) return null;
    var row=data[0],lat=row.lat,lng=row.lon;
    function valid(n,max) {
      return (typeof n==='number' || (typeof n==='string' && /^-?\d+(?:\.\d+)?$/.test(n))) &&
        isFinite(+n) && Math.abs(+n)<=max;
    }
    if (!valid(lat,90) || !valid(lng,180)) throw Error('Coordinates');
    return [+lat,+lng,String(row.display_name||'').slice(0,320)];
  }
  return function (query,id,done) {
    var endpoint=picasa.searchEndpoint, key=endpoint+'\n'+query, i;
    var req, timer, watchdog, finished=false;
    for (i=0;i<cache.length;i++) if (cache[i][0]===key) return done(cache[i][1],'');
    if (blocked) return done(null,'HTTP 403/429');
    function end(row,reason,abort) {
      if (finished) return;
      finished=true;
      clearTimeout(timer);
      clearTimeout(watchdog);
      if (abort && req) try { req.abort(); } catch(ignore) {}
      picasa.cancelLookup=null;
      req=null;
      if (id!==picasa.searchId || reason==='cancel') return;
      if (!reason) {
        cache.push([key,row]);
        if (cache.length>40) cache.shift();
      }
      done(row,reason);
    }
    picasa.cancelLookup=function(){end(null,'cancel',true);};
    function check() {
      if (finished) return;
      var status,row;
      try {
        if (req.readyState!==4) {timer=setTimeout(check,40);return;}
        status=req.status;
        if (status===403 || status===429) blocked=true;
        if (status===200) row=parse(req.responseText);
      } catch(e) {end(null,'network / JSON');return;}
      if (status!==200) end(null,status?'HTTP '+status:'network');
      else end(row,'');
    }
    function start() {
      if (finished || id!==picasa.searchId) return;
      var remaining=next-Date.now();
      if (remaining>0 && remaining<=1000) {timer=setTimeout(start,remaining);return;}
      var nativeRequest=endpoint!==publicUrl || /\bPicasa(?:OpenMap|3)?\b/i.test(navigator.userAgent);
      try {
        // With a generic file: browser UA, use the Windows HTTP client only
        // when already permitted. Never send an anonymous public API request.
        req=nativeRequest ? new XMLHttpRequest() : new ActiveXObject('Msxml2.ServerXMLHTTP.6.0');
        var url=endpoint+'?format=json&q='+encodeURIComponent(query)+'&limit=1';
        req.open('GET',url,true);
        if (!nativeRequest) {
          req.setRequestHeader('User-Agent','PicasaOpenMap/2.0 (+https://github.com/mpistora/PicasaOpenMap)');
          req.setRequestHeader('Accept-Language',navigator.language||navigator.userLanguage||'en');
        }
        next=Date.now()+1000;
        req.send();
      } catch(e) {end(null,!nativeRequest?'MSXML / '+(e.number||e.name):'XHR',true);return;}
      watchdog=setTimeout(function(){end(null,'timeout',true);},10000);
      check();
    }
    start();
  };
})();
picasa.search = function (query, message, thumb) {
  var g=picasa.geoPanelData;
  if (!g) return;
  query=String(query||'').trim();
  if (g.lookupPending_ && g.pendingQuery_===query) return;
  picasa.resetEdit();
  g.pendingQuery_=query;
  var id=picasa.searchId, cs=picasa.cs;
  var error=document.getElementById('searchErrorDiv');
  var forceMap=query.charAt(0)==='@';
  if (forceMap) query=query.slice(1).trim();
  // A folder may display many pins with no selected photos.
  var mapOnly=forceMap || g.currNumSelected_===0 ||
    (g.currNumSelected_===null && !thumb);
  g.lookupPending_=true;

  function fail(reason) {
    if (id!==picasa.searchId) return;
    g.lookupPending_=false;
    error.innerText=reason+(cs?'\n(Kliknutím zavřete)':'\n(Click to close)');
    error.style.display='block';
  }
  function show(lat,lng,label) {
    if (id!==picasa.searchId) return;
    if (!isFinite(lat) || Math.abs(lat)>90 || !isFinite(lng) || Math.abs(lng)>180)
      return fail(cs?'Neplatné souřadnice.':'Invalid coordinates.');
    g.lookupPending_=false;
    var pos=L.latLng(lat,lng);
    if (mapOnly) {
      g.map_.setView(pos,g.map_.getZoom(),{animate:false,reset:true});
      g.manualView_=true;
      g.mapOnlyView_=true;
      return;
    }
    g.map_.setView(pos,15,{animate:false});
    var marker=picasa.createSearchMarker(pos,thumb||'',message,'');
    id=picasa.searchId;
    marker.placeLabel=label;
    marker.searchResult=true;
    picasa.openMarkerInfoWindow(marker);
  }
  var pair=/^([+-]?\d+(?:\.\d+)?)\s*[,; ]\s*([+-]?\d+(?:\.\d+)?)$/.exec(query);
  if (pair) return show(+pair[1],+pair[2],'');
  if (!query) return fail(cs?'Zadejte název místa.':'Enter a place.');
  if (/^local:/i.test(query)) return fail(cs?'Pro online hledání odeberte „local:“ na začátku dotazu.':
    'Remove the “local:” prefix to search online.');
  if (query.length>250) return fail(cs?'Zkraťte dotaz na 250 znaků.':'Use at most 250 characters.');
  if (!picasa.searchEndpoint) return fail(cs?'Vyhledávání adres je vypnuté. Použijte souřadnice.':
    'Address search is disabled. Try coordinates.');
  picasa.osmSearch(query,id,function(row,reason) {
    if (id!==picasa.searchId) return;
    if (row) {
      if (!g.osmCredited_) {
        g.map_.attributionControl.addAttribution(picasa.osmAttribution);
        g.osmCredited_=true;
      }
      return show(row[0],row[1],(row[2]||query)+' · Nominatim');
    }
    if (reason) return fail((cs?'Nominatim je nedostupný. ':'Nominatim is unavailable. ')+reason+
      (cs?'\nZkuste souřadnice.':'\nTry coordinates.'));
    fail(cs?'Místo nenalezeno. Zkuste doplnit obec nebo stát.':
      'Place not found. Try adding a town or country.');
  });
};
picasa.ScriptQueueClass = (function () {
  var a = function () {
    var a = null,
      d = [];
    this.processQueue = function () {
      a = null;
      if (0 < d.length) {
        var c = d[0];
        d.shift();
        try {

          eval(c);
        } catch (e) { showError(e); }
        this.scheduleQueueProcessing();
      }
    };
    this.push = function (a) {
      a && a.length && (d.push(a), this.scheduleQueueProcessing());
    };
    this.scheduleQueueProcessing = function () {
      if (0 < d.length && !a) {
        var c = this;
        a = setTimeout(function () {
          c.processQueue();
        }, 250);
      }
    };
    this.clear = function () {
      a && clearTimeout(a);
      a = null;
      d = [];
    };
  };
  return a;
})();
picasa.scriptQueue = new picasa.ScriptQueueClass();

function SubmitQueue(a) {
  picasa.scriptQueue.push(a);
}

function StopQueue() {
  picasa.scriptQueue.clear();
}
window.initialize = picasa_initialize;
window.setMapType = picasa.setMapType;
window.setNumSelected = picasa.setNumSelected;
window.beginAddingMarkers = picasa.beginAddingMarkers;
window.addMarker = picasa.addMarker;
window.endAddingMarkers = picasa.endAddingMarkers;
window.updateMarker = picasa.updateMarker;
window.newPlaceMarker = picasa.newPlaceMarker;
window.beginDragAndDrop = picasa.beginDragAndDrop;
window.updateDragAndDrop = picasa.updateDragAndDrop;
window.endDragAndDrop = picasa.endDragAndDrop;
window.notifyPicasa = picasa.notifyPicasa;
window.picasaConfirmGeotag = picasa.confirmGeotag;
window.SubmitQueue = SubmitQueue;
window.search = picasa.search;
window.StopQueue = StopQueue;

