var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ADMINISTRASI_LN_50K_1 = new ol.format.GeoJSON();
var features_ADMINISTRASI_LN_50K_1 = format_ADMINISTRASI_LN_50K_1.readFeatures(json_ADMINISTRASI_LN_50K_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASI_LN_50K_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASI_LN_50K_1.addFeatures(features_ADMINISTRASI_LN_50K_1);
var lyr_ADMINISTRASI_LN_50K_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASI_LN_50K_1, 
                style: style_ADMINISTRASI_LN_50K_1,
                popuplayertitle: 'ADMINISTRASI_LN_50K',
                interactive: true,
                title: '<img src="styles/legend/ADMINISTRASI_LN_50K_1.png" /> ADMINISTRASI_LN_50K'
            });
var format_Clipped_2 = new ol.format.GeoJSON();
var features_Clipped_2 = format_Clipped_2.readFeatures(json_Clipped_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Clipped_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Clipped_2.addFeatures(features_Clipped_2);
var lyr_Clipped_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Clipped_2, 
                style: style_Clipped_2,
                popuplayertitle: 'Clipped',
                interactive: true,
                title: '<img src="styles/legend/Clipped_2.png" /> Clipped'
            });
var format_Garis_LN_KABKOTA_3 = new ol.format.GeoJSON();
var features_Garis_LN_KABKOTA_3 = format_Garis_LN_KABKOTA_3.readFeatures(json_Garis_LN_KABKOTA_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Garis_LN_KABKOTA_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Garis_LN_KABKOTA_3.addFeatures(features_Garis_LN_KABKOTA_3);
var lyr_Garis_LN_KABKOTA_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Garis_LN_KABKOTA_3, 
                style: style_Garis_LN_KABKOTA_3,
                popuplayertitle: 'Garis_LN_KABKOTA',
                interactive: true,
                title: '<img src="styles/legend/Garis_LN_KABKOTA_3.png" /> Garis_LN_KABKOTA'
            });
var format_Garis_LN_4 = new ol.format.GeoJSON();
var features_Garis_LN_4 = format_Garis_LN_4.readFeatures(json_Garis_LN_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Garis_LN_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Garis_LN_4.addFeatures(features_Garis_LN_4);
var lyr_Garis_LN_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Garis_LN_4, 
                style: style_Garis_LN_4,
                popuplayertitle: 'Garis_LN',
                interactive: true,
                title: '<img src="styles/legend/Garis_LN_4.png" /> Garis_LN'
            });
var format_ADMINISTRASIKECAMATAN_AR_50K_5 = new ol.format.GeoJSON();
var features_ADMINISTRASIKECAMATAN_AR_50K_5 = format_ADMINISTRASIKECAMATAN_AR_50K_5.readFeatures(json_ADMINISTRASIKECAMATAN_AR_50K_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIKECAMATAN_AR_50K_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIKECAMATAN_AR_50K_5.addFeatures(features_ADMINISTRASIKECAMATAN_AR_50K_5);
var lyr_ADMINISTRASIKECAMATAN_AR_50K_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIKECAMATAN_AR_50K_5, 
                style: style_ADMINISTRASIKECAMATAN_AR_50K_5,
                popuplayertitle: 'ADMINISTRASIKECAMATAN_AR_50K',
                interactive: true,
    title: 'ADMINISTRASIKECAMATAN_AR_50K<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_0.png" /> BUKITRAYA<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_1.png" /> LIMAPULUH<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_2.png" /> MARPOYAN DAMAI<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_3.png" /> PAYUNGSEKAKI<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_4.png" /> PEKANBARUKOTA<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_5.png" /> RUMBAI<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_6.png" /> RUMBAI PESISIR<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_7.png" /> SAIL<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_8.png" /> SENAPELAN<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_9.png" /> SUKAJADI<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_10.png" /> TAMPAN<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_11.png" /> TENAYANRAYA<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_5_12.png" /> <br />' });
var format_amenity_school_Pekanbaru_6 = new ol.format.GeoJSON();
var features_amenity_school_Pekanbaru_6 = format_amenity_school_Pekanbaru_6.readFeatures(json_amenity_school_Pekanbaru_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_amenity_school_Pekanbaru_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_amenity_school_Pekanbaru_6.addFeatures(features_amenity_school_Pekanbaru_6);
var lyr_amenity_school_Pekanbaru_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_amenity_school_Pekanbaru_6, 
                style: style_amenity_school_Pekanbaru_6,
                popuplayertitle: 'amenity_school_Pekanbaru',
                interactive: true,
    title: 'amenity_school_Pekanbaru<br />\
    <img src="styles/legend/amenity_school_Pekanbaru_6_0.png" /> <br />\
    <img src="styles/legend/amenity_school_Pekanbaru_6_1.png" /> yellow<br />' });
var format_school_pekanbaru_7 = new ol.format.GeoJSON();
var features_school_pekanbaru_7 = format_school_pekanbaru_7.readFeatures(json_school_pekanbaru_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_school_pekanbaru_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_school_pekanbaru_7.addFeatures(features_school_pekanbaru_7);
var lyr_school_pekanbaru_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_school_pekanbaru_7, 
                style: style_school_pekanbaru_7,
                popuplayertitle: 'school_pekanbaru',
                interactive: true,
                title: '<img src="styles/legend/school_pekanbaru_7.png" /> school_pekanbaru'
            });
var format_sekolahamenity_school_pekanbaru_8 = new ol.format.GeoJSON();
var features_sekolahamenity_school_pekanbaru_8 = format_sekolahamenity_school_pekanbaru_8.readFeatures(json_sekolahamenity_school_pekanbaru_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sekolahamenity_school_pekanbaru_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sekolahamenity_school_pekanbaru_8.addFeatures(features_sekolahamenity_school_pekanbaru_8);
var lyr_sekolahamenity_school_pekanbaru_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sekolahamenity_school_pekanbaru_8, 
                style: style_sekolahamenity_school_pekanbaru_8,
                popuplayertitle: 'sekolah — amenity_school_pekanbaru',
                interactive: true,
                title: '<img src="styles/legend/sekolahamenity_school_pekanbaru_8.png" /> sekolah — amenity_school_pekanbaru'
            });
var format_Sekolah_9 = new ol.format.GeoJSON();
var features_Sekolah_9 = format_Sekolah_9.readFeatures(json_Sekolah_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sekolah_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sekolah_9.addFeatures(features_Sekolah_9);
var lyr_Sekolah_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sekolah_9, 
                style: style_Sekolah_9,
                popuplayertitle: 'Sekolah',
                interactive: true,
                title: '<img src="styles/legend/Sekolah_9.png" /> Sekolah'
            });
var format_amenity_school_Pekanbaru_10 = new ol.format.GeoJSON();
var features_amenity_school_Pekanbaru_10 = format_amenity_school_Pekanbaru_10.readFeatures(json_amenity_school_Pekanbaru_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_amenity_school_Pekanbaru_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_amenity_school_Pekanbaru_10.addFeatures(features_amenity_school_Pekanbaru_10);
var lyr_amenity_school_Pekanbaru_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_amenity_school_Pekanbaru_10, 
                style: style_amenity_school_Pekanbaru_10,
                popuplayertitle: 'amenity_school_Pekanbaru',
                interactive: true,
                title: '<img src="styles/legend/amenity_school_Pekanbaru_10.png" /> amenity_school_Pekanbaru'
            });
var format_sekolah_pknbaruamenity_school_pekanbaru_11 = new ol.format.GeoJSON();
var features_sekolah_pknbaruamenity_school_pekanbaru_11 = format_sekolah_pknbaruamenity_school_pekanbaru_11.readFeatures(json_sekolah_pknbaruamenity_school_pekanbaru_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sekolah_pknbaruamenity_school_pekanbaru_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sekolah_pknbaruamenity_school_pekanbaru_11.addFeatures(features_sekolah_pknbaruamenity_school_pekanbaru_11);
var lyr_sekolah_pknbaruamenity_school_pekanbaru_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sekolah_pknbaruamenity_school_pekanbaru_11, 
                style: style_sekolah_pknbaruamenity_school_pekanbaru_11,
                popuplayertitle: 'sekolah_pknbaru — amenity_school_pekanbaru',
                interactive: true,
                title: '<img src="styles/legend/sekolah_pknbaruamenity_school_pekanbaru_11.png" /> sekolah_pknbaru — amenity_school_pekanbaru'
            });
var format_Sekolah_pku_12 = new ol.format.GeoJSON();
var features_Sekolah_pku_12 = format_Sekolah_pku_12.readFeatures(json_Sekolah_pku_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sekolah_pku_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sekolah_pku_12.addFeatures(features_Sekolah_pku_12);
var lyr_Sekolah_pku_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sekolah_pku_12, 
                style: style_Sekolah_pku_12,
                popuplayertitle: 'Sekolah_pku',
                interactive: true,
                title: '<img src="styles/legend/Sekolah_pku_12.png" /> Sekolah_pku'
            });
var format_PENDIDIKAN_PT_13 = new ol.format.GeoJSON();
var features_PENDIDIKAN_PT_13 = format_PENDIDIKAN_PT_13.readFeatures(json_PENDIDIKAN_PT_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PENDIDIKAN_PT_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PENDIDIKAN_PT_13.addFeatures(features_PENDIDIKAN_PT_13);
var lyr_PENDIDIKAN_PT_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PENDIDIKAN_PT_13, 
                style: style_PENDIDIKAN_PT_13,
                popuplayertitle: 'PENDIDIKAN_PT',
                interactive: true,
                title: '<img src="styles/legend/PENDIDIKAN_PT_13.png" /> PENDIDIKAN_PT'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_ADMINISTRASI_LN_50K_1.setVisible(true);lyr_Clipped_2.setVisible(true);lyr_Garis_LN_KABKOTA_3.setVisible(true);lyr_Garis_LN_4.setVisible(true);lyr_ADMINISTRASIKECAMATAN_AR_50K_5.setVisible(true);lyr_amenity_school_Pekanbaru_6.setVisible(true);lyr_school_pekanbaru_7.setVisible(true);lyr_sekolahamenity_school_pekanbaru_8.setVisible(true);lyr_Sekolah_9.setVisible(true);lyr_amenity_school_Pekanbaru_10.setVisible(true);lyr_sekolah_pknbaruamenity_school_pekanbaru_11.setVisible(true);lyr_Sekolah_pku_12.setVisible(true);lyr_PENDIDIKAN_PT_13.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_ADMINISTRASI_LN_50K_1,lyr_Clipped_2,lyr_Garis_LN_KABKOTA_3,lyr_Garis_LN_4,lyr_ADMINISTRASIKECAMATAN_AR_50K_5,lyr_amenity_school_Pekanbaru_6,lyr_school_pekanbaru_7,lyr_sekolahamenity_school_pekanbaru_8,lyr_Sekolah_9,lyr_amenity_school_Pekanbaru_10,lyr_sekolah_pknbaruamenity_school_pekanbaru_11,lyr_Sekolah_pku_12,lyr_PENDIDIKAN_PT_13];
lyr_ADMINISTRASI_LN_50K_1.set('fieldAliases', {});
lyr_Clipped_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'ref:NPSN': 'ref:NPSN', 'official_name': 'official_name', 'denomination': 'denomination', 'sport': 'sport', 'leisure': 'leisure', 'email': 'email', 'barrier': 'barrier', 'phone': 'phone', 'addr:unit': 'addr:unit', 'internet_access': 'internet_access', 'landuse': 'landuse', 'opening_hours': 'opening_hours', 'addr:subdistrict': 'addr:subdistrict', 'addr:province': 'addr:province', 'addr:district': 'addr:district', 'addr:full': 'addr:full', 'building': 'building', 'type:id': 'type:id', 'capacity:persons': 'capacity:persons', 'building:walls': 'building:walls', 'building:structure': 'building:structure', 'building:roof': 'building:roof', 'building:levels': 'building:levels', 'access:roof': 'access:roof', 'wikidata': 'wikidata', 'short_name:ms': 'short_name:ms', 'short_name:id': 'short_name:id', 'short_name': 'short_name', 'school:type_idn': 'school:type_idn', 'name:ms': 'name:ms', 'name:id': 'name:id', 'addr:place': 'addr:place', 'postal_code': 'postal_code', 'website': 'website', 'religion': 'religion', 'operator:type': 'operator:type', 'operator': 'operator', 'grades': 'grades', 'education': 'education', 'addr:street': 'addr:street', 'addr:postcode': 'addr:postcode', 'addr:housenumber': 'addr:housenumber', 'addr:city': 'addr:city', 'type': 'type', 'name': 'name', });
lyr_Garis_LN_KABKOTA_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'ADMIN1': 'ADMIN1', 'ADMIN2': 'ADMIN2', 'KARKTR': 'KARKTR', 'KLBADM': 'KLBADM', 'PJGBTS': 'PJGBTS', 'STSBTS': 'STSBTS', 'TIPLOK': 'TIPLOK', 'TIPTBT': 'TIPTBT', 'UUPP': 'UUPP', 'WADKC1': 'WADKC1', 'WADKC2': 'WADKC2', 'WAKBK1': 'WAKBK1', 'WAKBK2': 'WAKBK2', 'WAKLD1': 'WAKLD1', 'WAKLD2': 'WAKLD2', 'WAPRO1': 'WAPRO1', 'WAPRO2': 'WAPRO2', 'RuleID': 'RuleID', 'Override': 'Override', 'Shape_Leng': 'Shape_Leng', });
lyr_Garis_LN_4.set('fieldAliases', {'KARKTR': 'KARKTR', 'STSBTS': 'STSBTS', 'FCODE': 'FCODE', 'KELAS': 'KELAS', 'UUPP': 'UUPP', 'LOKASI': 'LOKASI', 'REMARK': 'REMARK', 'NAMOBJ': 'NAMOBJ', 'ADMIN1': 'ADMIN1', 'ADMIN2': 'ADMIN2', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'WAKLD1': 'WAKLD1', 'WAKLD2': 'WAKLD2', 'WADKC1': 'WADKC1', 'WADKC2': 'WADKC2', 'WAKBK1': 'WAKBK1', 'WAKBK2': 'WAKBK2', 'WAPRO1': 'WAPRO1', 'WAPRO2': 'WAPRO2', 'TIPTBT': 'TIPTBT', 'PJGBTS': 'PJGBTS', 'KLBADM': 'KLBADM', 'TIPLOK': 'TIPLOK', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_5.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_amenity_school_Pekanbaru_6.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'ref': 'ref', 'horse': 'horse', 'name:ms': 'name:ms', 'education': 'education', 'door': 'door', 'locked': 'locked', 'access': 'access', 'material': 'material', 'colour': 'colour', 'grades': 'grades', 'addr:unit': 'addr:unit', 'addr:province': 'addr:province', 'entrance': 'entrance', 'tourism': 'tourism', 'religion': 'religion', 'denomination': 'denomination', 'barrier': 'barrier', 'website': 'website', 'phone': 'phone', 'operator': 'operator', 'fax': 'fax', 'old_name': 'old_name', 'int_name': 'int_name', 'wikidata': 'wikidata', 'short_name': 'short_name', 'school:type_idn': 'school:type_idn', 'operator:type': 'operator:type', 'designation': 'designation', 'addr:street': 'addr:street', 'addr:housenumber': 'addr:housenumber', 'addr:housename': 'addr:housename', 'name:id': 'name:id', 'name': 'name', 'addr:suburb': 'addr:suburb', 'addr:subdistrict': 'addr:subdistrict', 'addr:postcode': 'addr:postcode', 'addr:district': 'addr:district', 'addr:country': 'addr:country', 'addr:city': 'addr:city', });
lyr_school_pekanbaru_7.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'ref': 'ref', 'horse': 'horse', 'name:ms': 'name:ms', 'education': 'education', 'door': 'door', 'locked': 'locked', 'access': 'access', 'material': 'material', 'colour': 'colour', 'grades': 'grades', 'addr:unit': 'addr:unit', 'addr:province': 'addr:province', 'entrance': 'entrance', 'tourism': 'tourism', 'religion': 'religion', 'denomination': 'denomination', 'barrier': 'barrier', 'website': 'website', 'phone': 'phone', 'operator': 'operator', 'fax': 'fax', 'old_name': 'old_name', 'int_name': 'int_name', 'wikidata': 'wikidata', 'short_name': 'short_name', 'school:type_idn': 'school:type_idn', 'operator:type': 'operator:type', 'designation': 'designation', 'addr:street': 'addr:street', 'addr:housenumber': 'addr:housenumber', 'addr:housename': 'addr:housename', 'name:id': 'name:id', 'name': 'name', 'addr:suburb': 'addr:suburb', 'addr:subdistrict': 'addr:subdistrict', 'addr:postcode': 'addr:postcode', 'addr:district': 'addr:district', 'addr:country': 'addr:country', 'addr:city': 'addr:city', });
lyr_sekolahamenity_school_pekanbaru_8.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'ref': 'ref', 'horse': 'horse', 'name:ms': 'name:ms', 'education': 'education', 'door': 'door', 'locked': 'locked', 'access': 'access', 'material': 'material', 'colour': 'colour', 'grades': 'grades', 'addr:unit': 'addr:unit', 'addr:province': 'addr:province', 'entrance': 'entrance', 'tourism': 'tourism', 'religion': 'religion', 'denomination': 'denomination', 'barrier': 'barrier', 'website': 'website', 'phone': 'phone', 'operator': 'operator', 'fax': 'fax', 'old_name': 'old_name', 'int_name': 'int_name', 'wikidata': 'wikidata', 'short_name': 'short_name', 'school:type_idn': 'school:type_idn', 'operator:type': 'operator:type', 'designation': 'designation', 'addr:street': 'addr:street', 'addr:housenumber': 'addr:housenumber', 'addr:housename': 'addr:housename', 'name:id': 'name:id', 'name': 'name', 'addr:suburb': 'addr:suburb', 'addr:subdistrict': 'addr:subdistrict', 'addr:postcode': 'addr:postcode', 'addr:district': 'addr:district', 'addr:country': 'addr:country', 'addr:city': 'addr:city', });
lyr_Sekolah_9.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'ref': 'ref', 'horse': 'horse', 'name_ms': 'name_ms', 'education': 'education', 'door': 'door', 'locked': 'locked', 'access': 'access', 'material': 'material', 'colour': 'colour', 'grades': 'grades', 'addr_unit': 'addr_unit', 'addr_provi': 'addr_provi', 'entrance': 'entrance', 'tourism': 'tourism', 'religion': 'religion', 'denominati': 'denominati', 'barrier': 'barrier', 'website': 'website', 'phone': 'phone', 'operator': 'operator', 'fax': 'fax', 'old_name': 'old_name', 'int_name': 'int_name', 'wikidata': 'wikidata', 'short_name': 'short_name', 'school_typ': 'school_typ', 'operator_t': 'operator_t', 'designatio': 'designatio', 'addr_stree': 'addr_stree', 'addr_house': 'addr_house', 'addr_hou_1': 'addr_hou_1', 'name_id': 'name_id', 'name': 'name', 'addr_subur': 'addr_subur', 'addr_subdi': 'addr_subdi', 'addr_postc': 'addr_postc', 'addr_distr': 'addr_distr', 'addr_count': 'addr_count', 'addr_city': 'addr_city', });
lyr_amenity_school_Pekanbaru_10.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'ref:NPSN': 'ref:NPSN', 'official_name': 'official_name', 'denomination': 'denomination', 'sport': 'sport', 'leisure': 'leisure', 'email': 'email', 'barrier': 'barrier', 'phone': 'phone', 'addr:unit': 'addr:unit', 'internet_access': 'internet_access', 'landuse': 'landuse', 'opening_hours': 'opening_hours', 'addr:subdistrict': 'addr:subdistrict', 'addr:province': 'addr:province', 'addr:district': 'addr:district', 'addr:full': 'addr:full', 'building': 'building', 'type:id': 'type:id', 'capacity:persons': 'capacity:persons', 'building:walls': 'building:walls', 'building:structure': 'building:structure', 'building:roof': 'building:roof', 'building:levels': 'building:levels', 'access:roof': 'access:roof', 'wikidata': 'wikidata', 'short_name:ms': 'short_name:ms', 'short_name:id': 'short_name:id', 'short_name': 'short_name', 'school:type_idn': 'school:type_idn', 'name:ms': 'name:ms', 'name:id': 'name:id', 'addr:place': 'addr:place', 'postal_code': 'postal_code', 'website': 'website', 'religion': 'religion', 'operator:type': 'operator:type', 'operator': 'operator', 'grades': 'grades', 'education': 'education', 'addr:street': 'addr:street', 'addr:postcode': 'addr:postcode', 'addr:housenumber': 'addr:housenumber', 'addr:city': 'addr:city', 'type': 'type', 'name': 'name', });
lyr_sekolah_pknbaruamenity_school_pekanbaru_11.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'ref:NPSN': 'ref:NPSN', 'official_name': 'official_name', 'denomination': 'denomination', 'sport': 'sport', 'leisure': 'leisure', 'email': 'email', 'barrier': 'barrier', 'phone': 'phone', 'addr:unit': 'addr:unit', 'internet_access': 'internet_access', 'landuse': 'landuse', 'opening_hours': 'opening_hours', 'addr:subdistrict': 'addr:subdistrict', 'addr:province': 'addr:province', 'addr:district': 'addr:district', 'addr:full': 'addr:full', 'building': 'building', 'type:id': 'type:id', 'capacity:persons': 'capacity:persons', 'building:walls': 'building:walls', 'building:structure': 'building:structure', 'building:roof': 'building:roof', 'building:levels': 'building:levels', 'access:roof': 'access:roof', 'wikidata': 'wikidata', 'short_name:ms': 'short_name:ms', 'short_name:id': 'short_name:id', 'short_name': 'short_name', 'school:type_idn': 'school:type_idn', 'name:ms': 'name:ms', 'name:id': 'name:id', 'addr:place': 'addr:place', 'postal_code': 'postal_code', 'website': 'website', 'religion': 'religion', 'operator:type': 'operator:type', 'operator': 'operator', 'grades': 'grades', 'education': 'education', 'addr:street': 'addr:street', 'addr:postcode': 'addr:postcode', 'addr:housenumber': 'addr:housenumber', 'addr:city': 'addr:city', 'type': 'type', 'name': 'name', });
lyr_Sekolah_pku_12.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'ref_NPSN': 'ref_NPSN', 'official_n': 'official_n', 'denominati': 'denominati', 'sport': 'sport', 'leisure': 'leisure', 'email': 'email', 'barrier': 'barrier', 'phone': 'phone', 'addr_unit': 'addr_unit', 'internet_a': 'internet_a', 'landuse': 'landuse', 'opening_ho': 'opening_ho', 'addr_subdi': 'addr_subdi', 'addr_provi': 'addr_provi', 'addr_distr': 'addr_distr', 'addr_full': 'addr_full', 'building': 'building', 'type_id': 'type_id', 'capacity_p': 'capacity_p', 'building_w': 'building_w', 'building_s': 'building_s', 'building_r': 'building_r', 'building_l': 'building_l', 'access_roo': 'access_roo', 'wikidata': 'wikidata', 'short_name': 'short_name', 'short_na_1': 'short_na_1', 'short_na_2': 'short_na_2', 'school_typ': 'school_typ', 'name_ms': 'name_ms', 'name_id': 'name_id', 'addr_place': 'addr_place', 'postal_cod': 'postal_cod', 'website': 'website', 'religion': 'religion', 'operator_t': 'operator_t', 'operator': 'operator', 'grades': 'grades', 'education': 'education', 'addr_stree': 'addr_stree', 'addr_postc': 'addr_postc', 'addr_house': 'addr_house', 'addr_city': 'addr_city', 'type': 'type', 'name': 'name', });
lyr_PENDIDIKAN_PT_13.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'LUAS': 'LUAS', 'KATPDK': 'KATPDK', 'JLPDDK': 'JLPDDK', 'FGGPDK': 'FGGPDK', 'REMARK': 'REMARK', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'JJGPDF': 'JJGPDF', 'JNSPDL': 'JNSPDL', });
lyr_ADMINISTRASI_LN_50K_1.set('fieldImages', {});
lyr_Clipped_2.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'ref:NPSN': 'TextEdit', 'official_name': 'TextEdit', 'denomination': 'TextEdit', 'sport': 'TextEdit', 'leisure': 'TextEdit', 'email': 'TextEdit', 'barrier': 'TextEdit', 'phone': 'TextEdit', 'addr:unit': 'TextEdit', 'internet_access': 'TextEdit', 'landuse': 'TextEdit', 'opening_hours': 'TextEdit', 'addr:subdistrict': 'TextEdit', 'addr:province': 'TextEdit', 'addr:district': 'TextEdit', 'addr:full': 'TextEdit', 'building': 'TextEdit', 'type:id': 'TextEdit', 'capacity:persons': 'TextEdit', 'building:walls': 'TextEdit', 'building:structure': 'TextEdit', 'building:roof': 'TextEdit', 'building:levels': 'TextEdit', 'access:roof': 'TextEdit', 'wikidata': 'TextEdit', 'short_name:ms': 'TextEdit', 'short_name:id': 'TextEdit', 'short_name': 'TextEdit', 'school:type_idn': 'TextEdit', 'name:ms': 'TextEdit', 'name:id': 'TextEdit', 'addr:place': 'TextEdit', 'postal_code': 'TextEdit', 'website': 'TextEdit', 'religion': 'TextEdit', 'operator:type': 'TextEdit', 'operator': 'TextEdit', 'grades': 'TextEdit', 'education': 'TextEdit', 'addr:street': 'TextEdit', 'addr:postcode': 'TextEdit', 'addr:housenumber': 'TextEdit', 'addr:city': 'TextEdit', 'type': 'TextEdit', 'name': 'TextEdit', });
lyr_Garis_LN_KABKOTA_3.set('fieldImages', {'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'ADMIN1': '', 'ADMIN2': '', 'KARKTR': '', 'KLBADM': '', 'PJGBTS': '', 'STSBTS': '', 'TIPLOK': '', 'TIPTBT': '', 'UUPP': '', 'WADKC1': '', 'WADKC2': '', 'WAKBK1': '', 'WAKBK2': '', 'WAKLD1': '', 'WAKLD2': '', 'WAPRO1': '', 'WAPRO2': '', 'RuleID': '', 'Override': '', 'Shape_Leng': '', });
lyr_Garis_LN_4.set('fieldImages', {'KARKTR': 'Range', 'STSBTS': 'Range', 'FCODE': 'TextEdit', 'KELAS': 'Range', 'UUPP': 'TextEdit', 'LOKASI': 'Range', 'REMARK': 'TextEdit', 'NAMOBJ': 'TextEdit', 'ADMIN1': 'TextEdit', 'ADMIN2': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'WAKLD1': 'TextEdit', 'WAKLD2': 'TextEdit', 'WADKC1': 'TextEdit', 'WADKC2': 'TextEdit', 'WAKBK1': 'TextEdit', 'WAKBK2': 'TextEdit', 'WAPRO1': 'TextEdit', 'WAPRO2': 'TextEdit', 'TIPTBT': 'Range', 'PJGBTS': 'TextEdit', 'KLBADM': 'Range', 'TIPLOK': 'Range', 'SHAPE_Leng': 'TextEdit', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_5.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_amenity_school_Pekanbaru_6.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'ref': 'TextEdit', 'horse': 'TextEdit', 'name:ms': 'TextEdit', 'education': 'TextEdit', 'door': 'TextEdit', 'locked': 'TextEdit', 'access': 'TextEdit', 'material': 'TextEdit', 'colour': 'TextEdit', 'grades': 'TextEdit', 'addr:unit': 'TextEdit', 'addr:province': 'TextEdit', 'entrance': 'TextEdit', 'tourism': 'TextEdit', 'religion': 'TextEdit', 'denomination': 'TextEdit', 'barrier': 'TextEdit', 'website': 'TextEdit', 'phone': 'TextEdit', 'operator': 'TextEdit', 'fax': 'TextEdit', 'old_name': 'TextEdit', 'int_name': 'TextEdit', 'wikidata': 'TextEdit', 'short_name': 'TextEdit', 'school:type_idn': 'TextEdit', 'operator:type': 'TextEdit', 'designation': 'TextEdit', 'addr:street': 'TextEdit', 'addr:housenumber': 'TextEdit', 'addr:housename': 'TextEdit', 'name:id': 'TextEdit', 'name': 'TextEdit', 'addr:suburb': 'TextEdit', 'addr:subdistrict': 'TextEdit', 'addr:postcode': 'TextEdit', 'addr:district': 'TextEdit', 'addr:country': 'TextEdit', 'addr:city': 'TextEdit', });
lyr_school_pekanbaru_7.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'amenity': '', 'ref': '', 'horse': '', 'name:ms': '', 'education': '', 'door': '', 'locked': '', 'access': '', 'material': '', 'colour': '', 'grades': '', 'addr:unit': '', 'addr:province': '', 'entrance': '', 'tourism': '', 'religion': '', 'denomination': '', 'barrier': '', 'website': '', 'phone': '', 'operator': '', 'fax': '', 'old_name': '', 'int_name': '', 'wikidata': '', 'short_name': '', 'school:type_idn': '', 'operator:type': '', 'designation': '', 'addr:street': '', 'addr:housenumber': '', 'addr:housename': '', 'name:id': '', 'name': '', 'addr:suburb': '', 'addr:subdistrict': '', 'addr:postcode': '', 'addr:district': '', 'addr:country': '', 'addr:city': '', });
lyr_sekolahamenity_school_pekanbaru_8.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'amenity': '', 'ref': '', 'horse': '', 'name:ms': '', 'education': '', 'door': '', 'locked': '', 'access': '', 'material': '', 'colour': '', 'grades': '', 'addr:unit': '', 'addr:province': '', 'entrance': '', 'tourism': '', 'religion': '', 'denomination': '', 'barrier': '', 'website': '', 'phone': '', 'operator': '', 'fax': '', 'old_name': '', 'int_name': '', 'wikidata': '', 'short_name': '', 'school:type_idn': '', 'operator:type': '', 'designation': '', 'addr:street': '', 'addr:housenumber': '', 'addr:housename': '', 'name:id': '', 'name': '', 'addr:suburb': '', 'addr:subdistrict': '', 'addr:postcode': '', 'addr:district': '', 'addr:country': '', 'addr:city': '', });
lyr_Sekolah_9.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'amenity': '', 'ref': '', 'horse': '', 'name_ms': '', 'education': '', 'door': '', 'locked': '', 'access': '', 'material': '', 'colour': '', 'grades': '', 'addr_unit': '', 'addr_provi': '', 'entrance': '', 'tourism': '', 'religion': '', 'denominati': '', 'barrier': '', 'website': '', 'phone': '', 'operator': '', 'fax': '', 'old_name': '', 'int_name': '', 'wikidata': '', 'short_name': '', 'school_typ': '', 'operator_t': '', 'designatio': '', 'addr_stree': '', 'addr_house': '', 'addr_hou_1': '', 'name_id': '', 'name': '', 'addr_subur': '', 'addr_subdi': '', 'addr_postc': '', 'addr_distr': '', 'addr_count': '', 'addr_city': '', });
lyr_amenity_school_Pekanbaru_10.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'ref:NPSN': 'TextEdit', 'official_name': 'TextEdit', 'denomination': 'TextEdit', 'sport': 'TextEdit', 'leisure': 'TextEdit', 'email': 'TextEdit', 'barrier': 'TextEdit', 'phone': 'TextEdit', 'addr:unit': 'TextEdit', 'internet_access': 'TextEdit', 'landuse': 'TextEdit', 'opening_hours': 'TextEdit', 'addr:subdistrict': 'TextEdit', 'addr:province': 'TextEdit', 'addr:district': 'TextEdit', 'addr:full': 'TextEdit', 'building': 'TextEdit', 'type:id': 'TextEdit', 'capacity:persons': 'TextEdit', 'building:walls': 'TextEdit', 'building:structure': 'TextEdit', 'building:roof': 'TextEdit', 'building:levels': 'TextEdit', 'access:roof': 'TextEdit', 'wikidata': 'TextEdit', 'short_name:ms': 'TextEdit', 'short_name:id': 'TextEdit', 'short_name': 'TextEdit', 'school:type_idn': 'TextEdit', 'name:ms': 'TextEdit', 'name:id': 'TextEdit', 'addr:place': 'TextEdit', 'postal_code': 'TextEdit', 'website': 'TextEdit', 'religion': 'TextEdit', 'operator:type': 'TextEdit', 'operator': 'TextEdit', 'grades': 'TextEdit', 'education': 'TextEdit', 'addr:street': 'TextEdit', 'addr:postcode': 'TextEdit', 'addr:housenumber': 'TextEdit', 'addr:city': 'TextEdit', 'type': 'TextEdit', 'name': 'TextEdit', });
lyr_sekolah_pknbaruamenity_school_pekanbaru_11.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'ref:NPSN': 'TextEdit', 'official_name': 'TextEdit', 'denomination': 'TextEdit', 'sport': 'TextEdit', 'leisure': 'TextEdit', 'email': 'TextEdit', 'barrier': 'TextEdit', 'phone': 'TextEdit', 'addr:unit': 'TextEdit', 'internet_access': 'TextEdit', 'landuse': 'TextEdit', 'opening_hours': 'TextEdit', 'addr:subdistrict': 'TextEdit', 'addr:province': 'TextEdit', 'addr:district': 'TextEdit', 'addr:full': 'TextEdit', 'building': 'TextEdit', 'type:id': 'TextEdit', 'capacity:persons': 'TextEdit', 'building:walls': 'TextEdit', 'building:structure': 'TextEdit', 'building:roof': 'TextEdit', 'building:levels': 'TextEdit', 'access:roof': 'TextEdit', 'wikidata': 'TextEdit', 'short_name:ms': 'TextEdit', 'short_name:id': 'TextEdit', 'short_name': 'TextEdit', 'school:type_idn': 'TextEdit', 'name:ms': 'TextEdit', 'name:id': 'TextEdit', 'addr:place': 'TextEdit', 'postal_code': 'TextEdit', 'website': 'TextEdit', 'religion': 'TextEdit', 'operator:type': 'TextEdit', 'operator': 'TextEdit', 'grades': 'TextEdit', 'education': 'TextEdit', 'addr:street': 'TextEdit', 'addr:postcode': 'TextEdit', 'addr:housenumber': 'TextEdit', 'addr:city': 'TextEdit', 'type': 'TextEdit', 'name': 'TextEdit', });
lyr_Sekolah_pku_12.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'amenity': 'TextEdit', 'ref_NPSN': 'TextEdit', 'official_n': 'TextEdit', 'denominati': 'TextEdit', 'sport': 'TextEdit', 'leisure': 'TextEdit', 'email': 'TextEdit', 'barrier': 'TextEdit', 'phone': 'TextEdit', 'addr_unit': 'TextEdit', 'internet_a': 'TextEdit', 'landuse': 'TextEdit', 'opening_ho': 'TextEdit', 'addr_subdi': 'TextEdit', 'addr_provi': 'TextEdit', 'addr_distr': 'TextEdit', 'addr_full': 'TextEdit', 'building': 'TextEdit', 'type_id': 'TextEdit', 'capacity_p': 'TextEdit', 'building_w': 'TextEdit', 'building_s': 'TextEdit', 'building_r': 'TextEdit', 'building_l': 'TextEdit', 'access_roo': 'TextEdit', 'wikidata': 'TextEdit', 'short_name': 'TextEdit', 'short_na_1': 'TextEdit', 'short_na_2': 'TextEdit', 'school_typ': 'TextEdit', 'name_ms': 'TextEdit', 'name_id': 'TextEdit', 'addr_place': 'TextEdit', 'postal_cod': 'TextEdit', 'website': 'TextEdit', 'religion': 'TextEdit', 'operator_t': 'TextEdit', 'operator': 'TextEdit', 'grades': 'TextEdit', 'education': 'TextEdit', 'addr_stree': 'TextEdit', 'addr_postc': 'TextEdit', 'addr_house': 'TextEdit', 'addr_city': 'TextEdit', 'type': 'TextEdit', 'name': 'TextEdit', });
lyr_PENDIDIKAN_PT_13.set('fieldImages', {'NAMOBJ': 'TextEdit', 'LUAS': 'TextEdit', 'KATPDK': 'Range', 'JLPDDK': 'Range', 'FGGPDK': 'Range', 'REMARK': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'JJGPDF': 'Range', 'JNSPDL': 'Range', });
lyr_ADMINISTRASI_LN_50K_1.set('fieldLabels', {});
lyr_Clipped_2.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'ref:NPSN': 'no label', 'official_name': 'no label', 'denomination': 'no label', 'sport': 'no label', 'leisure': 'no label', 'email': 'no label', 'barrier': 'no label', 'phone': 'no label', 'addr:unit': 'no label', 'internet_access': 'no label', 'landuse': 'no label', 'opening_hours': 'no label', 'addr:subdistrict': 'no label', 'addr:province': 'no label', 'addr:district': 'no label', 'addr:full': 'no label', 'building': 'no label', 'type:id': 'no label', 'capacity:persons': 'no label', 'building:walls': 'no label', 'building:structure': 'no label', 'building:roof': 'no label', 'building:levels': 'no label', 'access:roof': 'no label', 'wikidata': 'no label', 'short_name:ms': 'no label', 'short_name:id': 'no label', 'short_name': 'no label', 'school:type_idn': 'no label', 'name:ms': 'no label', 'name:id': 'no label', 'addr:place': 'no label', 'postal_code': 'no label', 'website': 'no label', 'religion': 'no label', 'operator:type': 'no label', 'operator': 'no label', 'grades': 'no label', 'education': 'no label', 'addr:street': 'no label', 'addr:postcode': 'no label', 'addr:housenumber': 'no label', 'addr:city': 'no label', 'type': 'no label', 'name': 'no label', });
lyr_Garis_LN_KABKOTA_3.set('fieldLabels', {'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'ADMIN1': 'no label', 'ADMIN2': 'no label', 'KARKTR': 'no label', 'KLBADM': 'no label', 'PJGBTS': 'no label', 'STSBTS': 'no label', 'TIPLOK': 'no label', 'TIPTBT': 'no label', 'UUPP': 'no label', 'WADKC1': 'no label', 'WADKC2': 'no label', 'WAKBK1': 'no label', 'WAKBK2': 'no label', 'WAKLD1': 'no label', 'WAKLD2': 'no label', 'WAPRO1': 'no label', 'WAPRO2': 'no label', 'RuleID': 'no label', 'Override': 'no label', 'Shape_Leng': 'no label', });
lyr_Garis_LN_4.set('fieldLabels', {'KARKTR': 'no label', 'STSBTS': 'no label', 'FCODE': 'no label', 'KELAS': 'no label', 'UUPP': 'no label', 'LOKASI': 'no label', 'REMARK': 'no label', 'NAMOBJ': 'no label', 'ADMIN1': 'no label', 'ADMIN2': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'WAKLD1': 'no label', 'WAKLD2': 'no label', 'WADKC1': 'no label', 'WADKC2': 'no label', 'WAKBK1': 'no label', 'WAKBK2': 'no label', 'WAPRO1': 'no label', 'WAPRO2': 'no label', 'TIPTBT': 'no label', 'PJGBTS': 'no label', 'KLBADM': 'no label', 'TIPLOK': 'no label', 'SHAPE_Leng': 'no label', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_5.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_amenity_school_Pekanbaru_6.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'ref': 'no label', 'horse': 'no label', 'name:ms': 'no label', 'education': 'no label', 'door': 'no label', 'locked': 'no label', 'access': 'no label', 'material': 'no label', 'colour': 'no label', 'grades': 'no label', 'addr:unit': 'no label', 'addr:province': 'no label', 'entrance': 'no label', 'tourism': 'no label', 'religion': 'no label', 'denomination': 'no label', 'barrier': 'no label', 'website': 'no label', 'phone': 'no label', 'operator': 'no label', 'fax': 'no label', 'old_name': 'no label', 'int_name': 'no label', 'wikidata': 'no label', 'short_name': 'no label', 'school:type_idn': 'no label', 'operator:type': 'no label', 'designation': 'no label', 'addr:street': 'no label', 'addr:housenumber': 'no label', 'addr:housename': 'no label', 'name:id': 'no label', 'name': 'no label', 'addr:suburb': 'no label', 'addr:subdistrict': 'no label', 'addr:postcode': 'no label', 'addr:district': 'no label', 'addr:country': 'no label', 'addr:city': 'no label', });
lyr_school_pekanbaru_7.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'ref': 'no label', 'horse': 'no label', 'name:ms': 'no label', 'education': 'no label', 'door': 'no label', 'locked': 'no label', 'access': 'no label', 'material': 'no label', 'colour': 'no label', 'grades': 'no label', 'addr:unit': 'no label', 'addr:province': 'no label', 'entrance': 'no label', 'tourism': 'no label', 'religion': 'no label', 'denomination': 'no label', 'barrier': 'no label', 'website': 'no label', 'phone': 'no label', 'operator': 'no label', 'fax': 'no label', 'old_name': 'no label', 'int_name': 'no label', 'wikidata': 'no label', 'short_name': 'no label', 'school:type_idn': 'no label', 'operator:type': 'no label', 'designation': 'no label', 'addr:street': 'no label', 'addr:housenumber': 'no label', 'addr:housename': 'no label', 'name:id': 'no label', 'name': 'no label', 'addr:suburb': 'no label', 'addr:subdistrict': 'no label', 'addr:postcode': 'no label', 'addr:district': 'no label', 'addr:country': 'no label', 'addr:city': 'no label', });
lyr_sekolahamenity_school_pekanbaru_8.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'ref': 'no label', 'horse': 'no label', 'name:ms': 'no label', 'education': 'no label', 'door': 'no label', 'locked': 'no label', 'access': 'no label', 'material': 'no label', 'colour': 'no label', 'grades': 'no label', 'addr:unit': 'no label', 'addr:province': 'no label', 'entrance': 'no label', 'tourism': 'no label', 'religion': 'no label', 'denomination': 'no label', 'barrier': 'no label', 'website': 'no label', 'phone': 'no label', 'operator': 'no label', 'fax': 'no label', 'old_name': 'no label', 'int_name': 'no label', 'wikidata': 'no label', 'short_name': 'no label', 'school:type_idn': 'no label', 'operator:type': 'no label', 'designation': 'no label', 'addr:street': 'no label', 'addr:housenumber': 'no label', 'addr:housename': 'no label', 'name:id': 'no label', 'name': 'no label', 'addr:suburb': 'no label', 'addr:subdistrict': 'no label', 'addr:postcode': 'no label', 'addr:district': 'no label', 'addr:country': 'no label', 'addr:city': 'no label', });
lyr_Sekolah_9.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'ref': 'no label', 'horse': 'no label', 'name_ms': 'no label', 'education': 'no label', 'door': 'no label', 'locked': 'no label', 'access': 'no label', 'material': 'no label', 'colour': 'no label', 'grades': 'no label', 'addr_unit': 'no label', 'addr_provi': 'no label', 'entrance': 'no label', 'tourism': 'no label', 'religion': 'no label', 'denominati': 'no label', 'barrier': 'no label', 'website': 'no label', 'phone': 'no label', 'operator': 'no label', 'fax': 'no label', 'old_name': 'no label', 'int_name': 'no label', 'wikidata': 'no label', 'short_name': 'no label', 'school_typ': 'no label', 'operator_t': 'no label', 'designatio': 'no label', 'addr_stree': 'no label', 'addr_house': 'no label', 'addr_hou_1': 'no label', 'name_id': 'no label', 'name': 'no label', 'addr_subur': 'no label', 'addr_subdi': 'no label', 'addr_postc': 'no label', 'addr_distr': 'no label', 'addr_count': 'no label', 'addr_city': 'no label', });
lyr_amenity_school_Pekanbaru_10.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'ref:NPSN': 'no label', 'official_name': 'no label', 'denomination': 'no label', 'sport': 'no label', 'leisure': 'no label', 'email': 'no label', 'barrier': 'no label', 'phone': 'no label', 'addr:unit': 'no label', 'internet_access': 'no label', 'landuse': 'no label', 'opening_hours': 'no label', 'addr:subdistrict': 'no label', 'addr:province': 'no label', 'addr:district': 'no label', 'addr:full': 'no label', 'building': 'no label', 'type:id': 'no label', 'capacity:persons': 'no label', 'building:walls': 'no label', 'building:structure': 'no label', 'building:roof': 'no label', 'building:levels': 'no label', 'access:roof': 'no label', 'wikidata': 'no label', 'short_name:ms': 'no label', 'short_name:id': 'no label', 'short_name': 'no label', 'school:type_idn': 'no label', 'name:ms': 'no label', 'name:id': 'no label', 'addr:place': 'no label', 'postal_code': 'no label', 'website': 'no label', 'religion': 'no label', 'operator:type': 'no label', 'operator': 'no label', 'grades': 'no label', 'education': 'no label', 'addr:street': 'no label', 'addr:postcode': 'no label', 'addr:housenumber': 'no label', 'addr:city': 'no label', 'type': 'no label', 'name': 'no label', });
lyr_sekolah_pknbaruamenity_school_pekanbaru_11.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'ref:NPSN': 'no label', 'official_name': 'no label', 'denomination': 'no label', 'sport': 'no label', 'leisure': 'no label', 'email': 'no label', 'barrier': 'no label', 'phone': 'no label', 'addr:unit': 'no label', 'internet_access': 'no label', 'landuse': 'no label', 'opening_hours': 'no label', 'addr:subdistrict': 'no label', 'addr:province': 'no label', 'addr:district': 'no label', 'addr:full': 'no label', 'building': 'no label', 'type:id': 'no label', 'capacity:persons': 'no label', 'building:walls': 'no label', 'building:structure': 'no label', 'building:roof': 'no label', 'building:levels': 'no label', 'access:roof': 'no label', 'wikidata': 'no label', 'short_name:ms': 'no label', 'short_name:id': 'no label', 'short_name': 'no label', 'school:type_idn': 'no label', 'name:ms': 'no label', 'name:id': 'no label', 'addr:place': 'no label', 'postal_code': 'no label', 'website': 'no label', 'religion': 'no label', 'operator:type': 'no label', 'operator': 'no label', 'grades': 'no label', 'education': 'no label', 'addr:street': 'no label', 'addr:postcode': 'no label', 'addr:housenumber': 'no label', 'addr:city': 'no label', 'type': 'no label', 'name': 'no label', });
lyr_Sekolah_pku_12.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'ref_NPSN': 'no label', 'official_n': 'no label', 'denominati': 'no label', 'sport': 'no label', 'leisure': 'no label', 'email': 'no label', 'barrier': 'no label', 'phone': 'no label', 'addr_unit': 'no label', 'internet_a': 'no label', 'landuse': 'no label', 'opening_ho': 'no label', 'addr_subdi': 'no label', 'addr_provi': 'no label', 'addr_distr': 'no label', 'addr_full': 'no label', 'building': 'no label', 'type_id': 'no label', 'capacity_p': 'no label', 'building_w': 'no label', 'building_s': 'no label', 'building_r': 'no label', 'building_l': 'no label', 'access_roo': 'no label', 'wikidata': 'no label', 'short_name': 'no label', 'short_na_1': 'no label', 'short_na_2': 'no label', 'school_typ': 'no label', 'name_ms': 'no label', 'name_id': 'no label', 'addr_place': 'no label', 'postal_cod': 'no label', 'website': 'no label', 'religion': 'no label', 'operator_t': 'no label', 'operator': 'no label', 'grades': 'no label', 'education': 'no label', 'addr_stree': 'no label', 'addr_postc': 'no label', 'addr_house': 'no label', 'addr_city': 'no label', 'type': 'no label', 'name': 'no label', });
lyr_PENDIDIKAN_PT_13.set('fieldLabels', {'NAMOBJ': 'no label', 'LUAS': 'no label', 'KATPDK': 'no label', 'JLPDDK': 'no label', 'FGGPDK': 'no label', 'REMARK': 'no label', 'FCODE': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'JJGPDF': 'no label', 'JNSPDL': 'no label', });
lyr_PENDIDIKAN_PT_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});