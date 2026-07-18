$gwx34_XC_101=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_101 || [];
function gz$gwx34_XC_101_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_101_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_101_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_101_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tip'])
Z([[7],[3,'tips']])
Z([3,'image'])
Z([[6],[[7],[3,'tip']],[3,'image']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_101_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_101_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_101=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_101=true;
var x=['./hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_101_1()
var fKAB=_v()
_(r,fKAB)
var cLAB=function(oNAB,hMAB,cOAB,gg){
var lQAB=_mz(z,'image',['class',2,'src',1],[],oNAB,hMAB,gg)
_(cOAB,lQAB)
return cOAB
}
fKAB.wxXCkey=4
_2z(z,1,cLAB,e,s,gg,fKAB,'tip','index','')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_101";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_101();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index.wxml'] = [$gwx34_XC_101, './hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index.wxml'] = $gwx34_XC_101( './hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index.js";define("hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../configs/casterEvent");Component({properties:{unfindWeakPageVisible:{type:Boolean,default:!1,observer:function(e){e&&this.triggerEvent("unfindWeakMV",{button_name:"去查找"})}}},data:{tips:[{title:"第一步：",text:"打开【设置】\n进入【无线局域网】",image:"https://p0.meituan.net/ingee/5fd5dcc8bb8b1b30128b5d2cbc87439044892.png"},{title:"第二步：",text:"打开开关，短暂等待搜索到附近的Wi-Fi列表",image:"https://p0.meituan.net/ingee/4f41a7371ac00a08ca30a87eee57c16b68702.png"},{title:"第三步：",text:"返回本应用后，自动连接",image:"https://p0.meituan.net/ingee/edabe04799191a8907b23a4dd3ee0cad62769.png"}]},methods:{triggerUnfindWeakPage:function(){this.triggerEvent("trigger-unfind-weak-page"),this.triggerEvent("unfindWeakMC",{button_name:"关闭"})},getMobileWifiList:function(){var t=this;this.triggerEvent("unfindWeakMC",{button_name:"去查找"});var n=!1;e.casterEvent.emit("attempt-connect-by-strength",!0),e.casterEvent.on("pageHide",(function(){!function i(){n||t.triggerEvent("trigger-unfind-weak-page"),n=!0,e.casterEvent.off("pageHide",i)}()}))}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index.js'});require("hotel-roomService/pkg/customer/roomCard/wifi/components/unfind-weak-page/index.js");