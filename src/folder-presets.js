import {folderA} from './folder-a.js';
import {folderB} from './folder-b.js';
export const folderPresets=[...folderA,...folderB].map(p=>({...p,source:'folder',group:'文件夹参考',font:'auto',composition:p.id,referenceImage:p.referenceImage.startsWith('/public/')?p.referenceImage:'/public'+p.referenceImage,credit:'用户压缩包参考 · 作者未核实'}));

// The Araki reference includes a black surround and an inset paper cover.
const araki=folderPresets.find(p=>p.id==='folder-23');
araki.ratio='1500:1994';
araki.elements=[
 {type:'rect',x:0,y:0,w:1,h:1,color:'fg'},
 {type:'rect',x:.12,y:.092,w:.76,h:.775,color:'bg'},
 ...araki.elements.map(element=>{
  if(!Number.isFinite(element.x)||!Number.isFinite(element.y))return element;
  return {...element,x:.12+element.x*.76,y:.092+element.y*.775,
   w:element.w===undefined?undefined:element.w*.76,h:element.h===undefined?undefined:element.h*.775,
   size:element.size===undefined?undefined:element.size*.76};
 })
];
