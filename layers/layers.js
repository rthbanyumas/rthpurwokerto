ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([12147536.324783, -837475.529846, 12171612.525879, -822053.697946]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_RTHdiKPPurwokerto_PT_2 = new ol.format.GeoJSON();
var features_RTHdiKPPurwokerto_PT_2 = format_RTHdiKPPurwokerto_PT_2.readFeatures(json_RTHdiKPPurwokerto_PT_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RTHdiKPPurwokerto_PT_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RTHdiKPPurwokerto_PT_2.addFeatures(features_RTHdiKPPurwokerto_PT_2);
var lyr_RTHdiKPPurwokerto_PT_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RTHdiKPPurwokerto_PT_2, 
                style: style_RTHdiKPPurwokerto_PT_2,
                popuplayertitle: 'RTH di KP Purwokerto_PT',
                interactive: true,
                title: '<img src="styles/legend/RTHdiKPPurwokerto_PT_2.png" /> RTH di KP Purwokerto_PT'
            });
var format_RTHdiKPPurwokerto_LN_3 = new ol.format.GeoJSON();
var features_RTHdiKPPurwokerto_LN_3 = format_RTHdiKPPurwokerto_LN_3.readFeatures(json_RTHdiKPPurwokerto_LN_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RTHdiKPPurwokerto_LN_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RTHdiKPPurwokerto_LN_3.addFeatures(features_RTHdiKPPurwokerto_LN_3);
var lyr_RTHdiKPPurwokerto_LN_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RTHdiKPPurwokerto_LN_3, 
                style: style_RTHdiKPPurwokerto_LN_3,
                popuplayertitle: 'RTH di KP Purwokerto_LN',
                interactive: true,
                title: '<img src="styles/legend/RTHdiKPPurwokerto_LN_3.png" /> RTH di KP Purwokerto_LN'
            });
var format_KPPurwokerto_4 = new ol.format.GeoJSON();
var features_KPPurwokerto_4 = format_KPPurwokerto_4.readFeatures(json_KPPurwokerto_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KPPurwokerto_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KPPurwokerto_4.addFeatures(features_KPPurwokerto_4);
var lyr_KPPurwokerto_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KPPurwokerto_4, 
                style: style_KPPurwokerto_4,
                popuplayertitle: 'KP Purwokerto',
                interactive: false,
                title: '<img src="styles/legend/KPPurwokerto_4.png" /> KP Purwokerto'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GoogleSatelliteHybrid_1.setVisible(true);lyr_RTHdiKPPurwokerto_PT_2.setVisible(true);lyr_RTHdiKPPurwokerto_LN_3.setVisible(true);lyr_KPPurwokerto_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GoogleSatelliteHybrid_1,lyr_RTHdiKPPurwokerto_PT_2,lyr_RTHdiKPPurwokerto_LN_3,lyr_KPPurwokerto_4];
lyr_RTHdiKPPurwokerto_PT_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'JNSRTH': 'JNSRTH', 'ARRTH': 'ARRTH', 'FCODE': 'FCODE', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'REMARK': 'REMARK', 'LONGITUDE': 'LONGITUDE', 'LATITUDE': 'LATITUDE', 'radius_m': 'radius_m', });
lyr_RTHdiKPPurwokerto_LN_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'JNSRTH': 'JNSRTH', 'ARRTH': 'ARRTH', 'FCODE': 'FCODE', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'REMARK': 'REMARK', });
lyr_KPPurwokerto_4.set('fieldAliases', {'Id': 'Id', 'BWP': 'BWP', 'LUAS': 'LUAS', });
lyr_RTHdiKPPurwokerto_PT_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'JNSRTH': 'TextEdit', 'ARRTH': 'TextEdit', 'FCODE': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'REMARK': 'TextEdit', 'LONGITUDE': 'TextEdit', 'LATITUDE': 'TextEdit', 'radius_m': 'TextEdit', });
lyr_RTHdiKPPurwokerto_LN_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'JNSRTH': 'TextEdit', 'ARRTH': 'TextEdit', 'FCODE': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'REMARK': 'TextEdit', });
lyr_KPPurwokerto_4.set('fieldImages', {'Id': 'Range', 'BWP': 'TextEdit', 'LUAS': 'Range', });
lyr_RTHdiKPPurwokerto_PT_2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'JNSRTH': 'inline label - always visible', 'ARRTH': 'inline label - always visible', 'FCODE': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'METADATA': 'inline label - always visible', 'SRS_ID': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'LONGITUDE': 'inline label - always visible', 'LATITUDE': 'inline label - always visible', 'radius_m': 'inline label - always visible', });
lyr_RTHdiKPPurwokerto_LN_3.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'JNSRTH': 'no label', 'ARRTH': 'no label', 'FCODE': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'REMARK': 'no label', });
lyr_KPPurwokerto_4.set('fieldLabels', {'Id': 'no label', 'BWP': 'no label', 'LUAS': 'no label', });
lyr_KPPurwokerto_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});