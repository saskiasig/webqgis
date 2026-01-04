var wms_layers = [];

var format_tujuh_0 = new ol.format.GeoJSON();
var features_tujuh_0 = format_tujuh_0.readFeatures(json_tujuh_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tujuh_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tujuh_0.addFeatures(features_tujuh_0);
var lyr_tujuh_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tujuh_0, 
                style: style_tujuh_0,
                popuplayertitle: 'tujuh',
                interactive: true,
    title: 'tujuh<br />\
    <img src="styles/legend/tujuh_0_0.png" /> Bukan Pertanian<br />\
    <img src="styles/legend/tujuh_0_1.png" /> Pertanian Lahan Basah<br />\
    <img src="styles/legend/tujuh_0_2.png" /> Pertanian Lahan Kering<br />\
    <img src="styles/legend/tujuh_0_3.png" /> Pertanian Tanaman Tahunan/Perkebunan<br />\
    <img src="styles/legend/tujuh_0_4.png" /> <br />' });

lyr_tujuh_0.setVisible(true);
var layersList = [lyr_tujuh_0];
lyr_tujuh_0.set('fieldAliases', {'kesesuaian': 'kesesuaian', });
lyr_tujuh_0.set('fieldImages', {'kesesuaian': 'TextEdit', });
lyr_tujuh_0.set('fieldLabels', {'kesesuaian': 'no label', });
lyr_tujuh_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});