import './style.css';
import 'leaflet/dist/leaflet.css';
import Beginleaflet from './src/Beginleaflet';

const leaflet = new Beginleaflet();

const map =leaflet.int('map',33.4,44,12)
leaflet.addTo(map,'https://tile.openstreetmap.org/tiles/{z}/{x}/{y}.png',19
)
import L from 'leaflet';
import {map} from "leaflet/src/map/index.js";
//////////////////////////////






let button1=doc.getElementById('change');
button1.addEventListener('click', function () {

    button1.innerHTML = 'Change OnClick';
})



