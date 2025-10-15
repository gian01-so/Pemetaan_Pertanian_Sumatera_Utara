var wms_layers = [];


        var lyr_Googleroad_0 = new ol.layer.Tile({
            'title': 'Google road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_PemetaanPertanianSumateraUtara_2 = new ol.format.GeoJSON();
var features_PemetaanPertanianSumateraUtara_2 = format_PemetaanPertanianSumateraUtara_2.readFeatures(json_PemetaanPertanianSumateraUtara_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PemetaanPertanianSumateraUtara_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PemetaanPertanianSumateraUtara_2.addFeatures(features_PemetaanPertanianSumateraUtara_2);
var lyr_PemetaanPertanianSumateraUtara_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PemetaanPertanianSumateraUtara_2, 
                style: style_PemetaanPertanianSumateraUtara_2,
                popuplayertitle: 'Pemetaan Pertanian Sumatera Utara',
                interactive: true,
    title: 'Pemetaan Pertanian Sumatera Utara<br />\
    <img src="styles/legend/PemetaanPertanianSumateraUtara_2_0.png" /> Daerah pertanian relatif tertinggal<br />\
    <img src="styles/legend/PemetaanPertanianSumateraUtara_2_1.png" /> Daerah pertanian berkembang<br />\
    <img src="styles/legend/PemetaanPertanianSumateraUtara_2_2.png" /> Daerah pertanian potensial<br />\
    <img src="styles/legend/PemetaanPertanianSumateraUtara_2_3.png" /> Daerah pertanian maju dan tumbuh pesat<br />' });

lyr_Googleroad_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_PemetaanPertanianSumateraUtara_2.setVisible(true);
var layersList = [lyr_Googleroad_0,lyr_OSMStandard_1,lyr_PemetaanPertanianSumateraUtara_2];
lyr_PemetaanPertanianSumateraUtara_2.set('fieldAliases', {'nmkab': 'Kabupaten/Kota', 'nmprov': 'Provinsi', 'sumber': 'sumber', 'kodekab': 'Kode Kabupaten/Kota', 'Kategori LQ': 'Kategori LQ', 'Kuadran Tipologi Klassen': 'Kuadran Tipologi Klassen', 'Tanaman Pangan': 'Tanaman Pangan', 'Tanaman Hortikultura (Sayuran dan Buahan)': 'Tanaman Hortikultura (Sayuran dan Buahan)', 'Tanaman Hortikultura (Biofarmaka)': 'Tanaman Hortikultura (Biofarmaka)', 'Tanaman Hortikultura (Tanaman Hias)': 'Tanaman Hortikultura (Tanaman Hias)', 'Tanaman Perkebunan': 'Tanaman Perkebunan', 'Peternakan': 'Peternakan', 'Perikanan': 'Perikanan', });
lyr_PemetaanPertanianSumateraUtara_2.set('fieldImages', {'nmkab': 'TextEdit', 'nmprov': 'TextEdit', 'sumber': 'Hidden', 'kodekab': 'Hidden', 'Kategori LQ': 'TextEdit', 'Kuadran Tipologi Klassen': 'TextEdit', 'Tanaman Pangan': 'TextEdit', 'Tanaman Hortikultura (Sayuran dan Buahan)': 'TextEdit', 'Tanaman Hortikultura (Biofarmaka)': 'TextEdit', 'Tanaman Hortikultura (Tanaman Hias)': 'TextEdit', 'Tanaman Perkebunan': 'TextEdit', 'Peternakan': 'TextEdit', 'Perikanan': 'TextEdit', });
lyr_PemetaanPertanianSumateraUtara_2.set('fieldLabels', {'nmkab': 'inline label - always visible', 'nmprov': 'hidden field', 'Kategori LQ': 'inline label - always visible', 'Kuadran Tipologi Klassen': 'inline label - always visible', 'Tanaman Pangan': 'inline label - always visible', 'Tanaman Hortikultura (Sayuran dan Buahan)': 'inline label - always visible', 'Tanaman Hortikultura (Biofarmaka)': 'inline label - always visible', 'Tanaman Hortikultura (Tanaman Hias)': 'inline label - always visible', 'Tanaman Perkebunan': 'inline label - always visible', 'Peternakan': 'inline label - always visible', 'Perikanan': 'inline label - always visible', });
lyr_PemetaanPertanianSumateraUtara_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});