$gwx18_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_13 || [];
function gz$gwx18_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_13=true;
var x=['./modules/trails/pages/addphoto/addphoto.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_13";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/addphoto/addphoto.wxml'] = [$gwx18_XC_13, './modules/trails/pages/addphoto/addphoto.wxml'];else __wxAppCode__['modules/trails/pages/addphoto/addphoto.wxml'] = $gwx18_XC_13( './modules/trails/pages/addphoto/addphoto.wxml' );
	;__wxRoute = "modules/trails/pages/addphoto/addphoto";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/addphoto/addphoto.js";define("modules/trails/pages/addphoto/addphoto.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/slicedToArray"),e=r(require("../../TrailsModel")),i=r(require("../../Canvas2Img")),n=function(t){if(t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var e=o();if(e&&e.has(t))return e.get(t);var i={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in t)if(Object.prototype.hasOwnProperty.call(t,a)){var r=n?Object.getOwnPropertyDescriptor(t,a):null;r&&(r.get||r.set)?Object.defineProperty(i,a,r):i[a]=t[a]}i.default=t,e&&e.set(t,i);return i}(require("../../shareImageContext")),a=require("../../utils");function o(){if("function"!=typeof WeakMap)return null;var t=new WeakMap;return o=function(){return t},t}function r(t){return t&&t.__esModule?t:{default:t}}var s=function(t){var e=new Date(1e3*parseInt(t,10)),i=e.getFullYear(),n=e.getMonth()+1,o=e.getDate(),r=e.getHours(),s=e.getMinutes();return"".concat(i,"年 ").concat(n,"月").concat(o,"日 ").concat((0,a.zeroize)(r),":").concat((0,a.zeroize)(s))};Page({data:{subkey:e.default.getMapKey(),sliderValue:0,showMask:!1,dis:[],percent:[0],markers:[],MNPI:1,MFPI:10,time:500},onLoad:function(t){var e=getCurrentPages();this.detailPage=e[e.length-2],this.setData({photoTempUrl:t.photoTempUrl,sid:t.sid}),this.getTravelInfo(),this.CUT_CANVAS=new i.default({id:"picture-crop-canvas",width:100,height:100})},pictureCrop:function(t){var e=this;return new Promise((function(i,a){wx.getImageInfo({src:t,success:function(o){setTimeout((function(){e.CUT_CANVAS.compose(n.pictureCrop,{path:t,width:o.width,height:o.height}).then((function(t){setTimeout((function(){i(t)}),800)}),a)}),700)},fail:a})}))},getMapContext:function(){return this.mapContext||(this.mapContext=wx.createMapContext("addphotomap")),this.mapContext},sliderChange:function(t){for(var e,i,n,a,o,r,u,d=t.detail.value,c=this.data.percent,l=this.data.content.points,h=this.data.markers,p=l[0].time,g=[],m=0;m<c.length-1;m+=1)if(e=c[m],i=c[m+1],d>=e&&d<=i){n=l[m],a=l[m+1];var f=(d-e)/(i-e);p=(o=n.time)+f*(a.time-o),p=Math.floor(p),r=n.longitude+f*(a.longitude-n.longitude),u=n.latitude+f*(a.latitude-n.latitude);break}c.length<2&&(p=l[0].time,r=l[0].longitude,u=l[0].latitude),g.push({longitude:r,latitude:u}),h[0].longitude=r,h[0].latitude=u,this.translate(g,this.data.time),this.setData({formatTime:s(p),cTS:p})},translate:function(t){this.getMapContext().translateMarker({markerId:0,autoRotate:!1,duration:100,destination:{latitude:t[t.length-1].latitude,longitude:t[t.length-1].longitude}})},confirmAddPhoto:function(){wx.showLoading({title:"数据上传中",mask:!0}),this.BOOK=new e.default,this.uploadPicture()},uploadPicture:function(){var e=t(this.data.markers,1)[0],i=e.longitude,n=e.latitude;i=parseFloat(i).toFixed(6),n=parseFloat(n).toFixed(6);var a=this.data.photoTempUrl,o={sid:this.data.sid,time:this.data.cTS,pos:"".concat(i,",").concat(n)};this.BOOK.upPicture(a,o).then((function(){wx.showToast({title:"图片上传成功",icon:"success",duration:2e3,success:function(){setTimeout((function(){wx.navigateBack()}),2500)}})})).catch((function(t){wx.hideLoading();var e=""!==t.errMsg?t.errMsg:"错误码：".concat(t.errCode);wx.showToast({title:e,image:"https://static.img.tai.qq.com/mp/trails/fail.png",duration:2e3,success:function(){setTimeout(wx.navigateBack,2500)}})}))},setTimeAndAddress:function(t,i){var n=this;e.default.getUserAddress({longitude:t,latitude:i}).then((function(t){n.setData({address:t.addr})}))},initMarkers:function(t,e,i){var n=t,a=e.y,o=e.x,r={iconPath:"https://static.img.tai.qq.com/mp/trails/book_start_marker.png",latitude:a,longitude:o,width:44,height:44},s={iconPath:"https://static.img.tai.qq.com/mp/trails/book_end_marker.png",latitude:i.y,longitude:i.x,width:44,height:44},u={id:0,iconPath:n,latitude:a,longitude:o,width:50,height:50},d=this.data.markers;return d.push(u,r,s),this.setData({markers:d}),!0},initPoints:function(t,e,i){var n=t.pop();t.push(n.x&&n.y&&n.t?n:i);var a=[],o=0,r=null,s=t.map((function(t){if(r){var e=function(t,e){var i=1e4*e.x-1e4*t.x,n=1e4*e.y-1e4*t.y;return isNaN(i)||isNaN(n)?0:Math.sqrt(Math.pow(i,2)+Math.pow(n,2))}(r,t);o+=e,a.push(e)}return r=t,{longitude:t.x,latitude:t.y,time:t.t}})),u=[0],d=0;return a.forEach((function(t){d+=t/o*100,u.push(d)})),u.pop(),u.push(100),{points:s,distence:a,totalLenght:o,percent:u}},prepareTrack:function(t){var e=Object.assign({t:t.begin_time},t.begin_pos),i=Object.assign({t:t.end_time},t.end_pos),n=this.initPoints(t.points,e,i),a=t.points;this.initMarkers(this.data.photoTempUrl,a[0],a[a.length-1]),Object.assign(t,{points:n.points});var o=[{points:n.points,color:"#244cb8",width:6},{points:n.points,color:"#3876fd",width:4}];this.setData({sliderValue:0,content:t,startTime:t.begin_time,endTime:t.end_time,totalTime:t.total_time,beginPos:e,endPos:i,address:t.begin_addr,startLongitude:t.begin_pos.x,startLatitude:t.begin_pos.y,polyline:o,sumDis:n.totalLenght,percent:n.percent,formatTime:s(t.begin_time),cTS:t.begin_time}),this.getMapContext().includePoints({padding:[100,50,100,50],points:t.include_points})},getTravelInfo:function(){var t=this.detailPage.data.content;this.prepareTrack(t)},tmsAutoReport:!0,tmsReportEvents:[{name:"sliderChange",type:"bind:change"},{name:"confirmAddPhoto",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/addphoto/addphoto.js'});require("modules/trails/pages/addphoto/addphoto.js");