$gwx34_XC_108=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_108 || [];
function gz$gwx34_XC_108_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_108_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_108_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_108_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hotel-component-connectWifi|caster-hotel'])
Z([[9],[[9],[[9],[[8],'roomNo',[[7],[3,'roomNo']]],[[8],'os',[[7],[3,'os']]]],[[8],'osVersion',[[7],[3,'osVersion']]]],[[8],'lowApp',[[7],[3,'lowApp']]]])
Z([[7],[3,'lowApp']])
Z([[7],[3,'os']])
Z([[7],[3,'osVersion']])
Z([[7],[3,'roomNo']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_108_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_108_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_108=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_108=true;
var x=['./hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_108_1()
var xOBB=_mz(z,'service',['case',0,'context',1,'lowApp',1,'os',2,'osVersion',3,'roomNo',4],[],e,s,gg)
_(r,xOBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_108";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_108();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index.wxml'] = [$gwx34_XC_108, './hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index.wxml'] = $gwx34_XC_108( './hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index.js";define("hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/typeof"),t=require("../../components/configs/casterEvent"),n=function(t,n){if(!n&&t&&t.__esModule)return t;if(null===t||"object"!==e(t)&&"function"!=typeof t)return{default:t};var r=i(n);if(r&&r.has(t))return r.get(t);var o={},s=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var c in t)if("default"!==c&&Object.prototype.hasOwnProperty.call(t,c)){var a=s?Object.getOwnPropertyDescriptor(t,c):null;a&&(a.get||a.set)?Object.defineProperty(o,c,a):o[c]=t[c]}o.default=t,r&&r.set(t,o);return o}(require("../../components/configs/utils"));function i(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return(i=function(e){return e?n:t})(e)}Component({properties:{roomNo:{type:[Number,String]},poiId:{type:[Number,String]},partnerId:{type:[Number,String]},lowApp:{type:Boolean},wifiList:{type:Array}},data:{os:n.getSystemInfo().platform,osVersion:n.getOsVersion()},attached:function(){t.casterEvent.on("connect-success",this.connectSuccess.bind(this)),t.casterEvent.on("connect-wifi-module-loaded",this.moduleLoaded.bind(this))},getWifiListPromise:null,methods:{moduleLoaded:function(){console.log(this.data.wifiList),t.casterEvent.emit("set-network-wifi-list",this.data.wifiList),t.casterEvent.emit("initiate-connect")},connectSuccess:function(){},getWifiList:function(){}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index.js'});require("hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/wifi-service/index.js");