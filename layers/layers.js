var wms_layers = [];

var format_prov_lambprovincia_0 = new ol.format.GeoJSON();
var features_prov_lambprovincia_0 = format_prov_lambprovincia_0.readFeatures(json_prov_lambprovincia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_prov_lambprovincia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_prov_lambprovincia_0.addFeatures(features_prov_lambprovincia_0);
var lyr_prov_lambprovincia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_prov_lambprovincia_0, 
                style: style_prov_lambprovincia_0,
                popuplayertitle: 'prov_lamb — provincia',
                interactive: true,
                title: '<img src="styles/legend/prov_lambprovincia_0.png" /> prov_lamb — provincia'
            });
var format_Distri_Lambayequedistrito_lamb_1 = new ol.format.GeoJSON();
var features_Distri_Lambayequedistrito_lamb_1 = format_Distri_Lambayequedistrito_lamb_1.readFeatures(json_Distri_Lambayequedistrito_lamb_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Distri_Lambayequedistrito_lamb_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distri_Lambayequedistrito_lamb_1.addFeatures(features_Distri_Lambayequedistrito_lamb_1);
var lyr_Distri_Lambayequedistrito_lamb_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distri_Lambayequedistrito_lamb_1, 
                style: style_Distri_Lambayequedistrito_lamb_1,
                popuplayertitle: 'Distri_Lambayeque — distrito_lamb',
                interactive: true,
                title: '<img src="styles/legend/Distri_Lambayequedistrito_lamb_1.png" /> Distri_Lambayeque — distrito_lamb'
            });
var format_distrito_2 = new ol.format.GeoJSON();
var features_distrito_2 = format_distrito_2.readFeatures(json_distrito_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_distrito_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_distrito_2.addFeatures(features_distrito_2);
var lyr_distrito_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_distrito_2, 
                style: style_distrito_2,
                popuplayertitle: 'distrito',
                interactive: true,
    title: 'distrito<br />\
    <img src="styles/legend/distrito_2_0.png" /> CHOCHOPE<br />\
    <img src="styles/legend/distrito_2_1.png" /> ILLIMO<br />\
    <img src="styles/legend/distrito_2_2.png" /> JAYANCA<br />\
    <img src="styles/legend/distrito_2_3.png" /> LAMBAYEQUE<br />\
    <img src="styles/legend/distrito_2_4.png" /> MOCHUMI<br />\
    <img src="styles/legend/distrito_2_5.png" /> MORROPE<br />\
    <img src="styles/legend/distrito_2_6.png" /> MOTUPE<br />\
    <img src="styles/legend/distrito_2_7.png" /> OLMOS<br />\
    <img src="styles/legend/distrito_2_8.png" /> PACORA<br />\
    <img src="styles/legend/distrito_2_9.png" /> SALAS<br />\
    <img src="styles/legend/distrito_2_10.png" /> SAN JOSE<br />\
    <img src="styles/legend/distrito_2_11.png" /> TUCUME<br />\
    <img src="styles/legend/distrito_2_12.png" /> <br />' });
var format_capa_iiee_3 = new ol.format.GeoJSON();
var features_capa_iiee_3 = format_capa_iiee_3.readFeatures(json_capa_iiee_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_capa_iiee_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_capa_iiee_3.addFeatures(features_capa_iiee_3);
var lyr_capa_iiee_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_capa_iiee_3, 
                style: style_capa_iiee_3,
                popuplayertitle: 'capa_iiee',
                interactive: true,
                title: '<img src="styles/legend/capa_iiee_3.png" /> capa_iiee'
            });

lyr_prov_lambprovincia_0.setVisible(false);lyr_Distri_Lambayequedistrito_lamb_1.setVisible(false);lyr_distrito_2.setVisible(true);lyr_capa_iiee_3.setVisible(false);
var layersList = [lyr_prov_lambprovincia_0,lyr_Distri_Lambayequedistrito_lamb_1,lyr_distrito_2,lyr_capa_iiee_3];
lyr_prov_lambprovincia_0.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_Distri_Lambayequedistrito_lamb_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'Nombre del distrito', 'NOMBPROV': 'Nombre de la provincia', 'NOMBDEP': 'Nnombre del deparatamento', 'FECHA': 'FECHA', 'NOM_CAP': 'nombre de la capital', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'mapas': 'mapas', });
lyr_distrito_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'Nombre del distrito', 'NOMBPROV': 'Nombre de la provincia', 'NOMBDEP': 'Nnombre del deparatamento', 'FECHA': 'FECHA', 'NOM_CAP': 'nombre de la capital', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'mapas': 'mapas', });
lyr_capa_iiee_3.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_prov_lambprovincia_0.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', });
lyr_Distri_Lambayequedistrito_lamb_1.set('fieldImages', {'fid': '', 'OBJECTID': '', 'IDDIST': '', 'IDDPTO': '', 'IDPROV': '', 'NOMBDIST': '', 'NOMBPROV': '', 'NOMBDEP': '', 'FECHA': '', 'NOM_CAP': '', 'SHAPE_LENG': '', 'SHAPE_AREA': '', 'SHAPE_LE_1': '', 'SHAPE_AR_1': '', 'AREA_MINAM': '', 'mapas': '', });
lyr_distrito_2.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'IDDIST': 'Hidden', 'IDDPTO': 'Hidden', 'IDPROV': 'Hidden', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'TextEdit', 'FECHA': 'DateTime', 'NOM_CAP': 'TextEdit', 'SHAPE_LENG': 'Hidden', 'SHAPE_AREA': 'Hidden', 'SHAPE_LE_1': 'Hidden', 'SHAPE_AR_1': 'Hidden', 'AREA_MINAM': 'TextEdit', 'mapas': 'ExternalResource', });
lyr_capa_iiee_3.set('fieldImages', {'fid': '', 'Código Modular': '', 'Anexo': '', 'Nombre de SS.EE.': '', 'Ubigeo': '', 'Departamento': '', 'Provincia': '', 'Distrito': '', 'Código DRE/UGEL': '', 'DRE / UGEL': '', 'Centro Poblado': '', 'Código Centro Poblado': '', 'Código Local': '', 'Dirección': '', 'Nivel / Modalidad': '', 'Gestion / Dependencia': '', 'Altitud': '', 'Fuente de coordenadas': '', });
lyr_prov_lambprovincia_0.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', });
lyr_Distri_Lambayequedistrito_lamb_1.set('fieldLabels', {'fid': 'inline label - visible with data', 'OBJECTID': 'no label', 'IDDIST': 'hidden field', 'IDDPTO': 'no label', 'IDPROV': 'no label', 'NOMBDIST': 'no label', 'NOMBPROV': 'no label', 'NOMBDEP': 'no label', 'FECHA': 'no label', 'NOM_CAP': 'no label', 'SHAPE_LENG': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LE_1': 'no label', 'SHAPE_AR_1': 'no label', 'AREA_MINAM': 'no label', 'mapas': 'no label', });
lyr_distrito_2.set('fieldLabels', {'NOMBDIST': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'NOMBDEP': 'header label - always visible', 'FECHA': 'header label - always visible', 'NOM_CAP': 'header label - always visible', 'AREA_MINAM': 'header label - always visible', 'mapas': 'header label - always visible', });
lyr_capa_iiee_3.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'header label - always visible', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_capa_iiee_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});