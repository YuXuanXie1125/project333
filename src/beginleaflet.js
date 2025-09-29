class Beginleaflet {
//     初始化leaflet
    init(mapid,latitude,longtitude,zoom){//()里面写参数
        let map = L.map(mapid).setView([latitude,longtitude], zoom);
        //map不同含义：变量名 方法名 字符串
        return map;
    }
    //增加图层
    addTo(map,layerurl,maxZoom){
        L.tileLayer(layerurl, {
            maxZoom: maxZoom,//属性名：参数/变量名，
        }).addTo(map);
        return 'ok';
    }


}