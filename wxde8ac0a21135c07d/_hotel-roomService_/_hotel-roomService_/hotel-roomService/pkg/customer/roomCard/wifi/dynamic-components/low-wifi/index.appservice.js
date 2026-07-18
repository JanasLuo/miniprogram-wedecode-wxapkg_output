$gwx34_XC_106=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_106 || [];
function gz$gwx34_XC_106_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_106_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_106_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_106_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,'blue'])
Z([[7],[3,'isHeaderTop']])
Z([1,'秒连Wi-Fi'])
Z([3,'hotel-component-lowWifi|caster-hotel'])
Z([[9],[[9],[[8],'wifiList',[[7],[3,'wifiList']]],[[8],'refreshText',[[7],[3,'refreshText']]]],[[8],'isHeaderTop',[[7],[3,'isHeaderTop']]]])
Z(z[1])
Z([[7],[3,'refreshText']])
Z([[7],[3,'wifiList']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_106_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_106_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_106=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_106=true;
var x=['./hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_106_1()
var tKBB=_mz(z,'header-bar',['headerBarColor',0,'isHeaderTop',1,'title',1],[],e,s,gg)
_(r,tKBB)
var eLBB=_mz(z,'low-wifi-component',['case',3,'context',1,'isHeaderTop',2,'refreshText',3,'wifiList',4],[],e,s,gg)
_(r,eLBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_106";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_106();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index.wxml'] = [$gwx34_XC_106, './hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index.wxml'] = $gwx34_XC_106( './hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index.js";define("hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),e=require("../../components/configs/casterEvent");Component({properties:{qr:String,wifiList:Array,refreshText:String,isHeaderTop:Boolean},ready:function(){t.hideLoading(),this.triggerEvent("noWifilistMV",{status:"6"})},attached:function(){var r=this;t.showLoading({title:"加载中"}),e.casterEvent.on("refresh",(function(){return r.triggerEvent("refresh")})),e.casterEvent.on("toggle-search-container",(function(){r.triggerEvent("toggleSearchContainer"),r.triggerEvent("noWifilistCopyPwdMC",{button_name:"2",qr:r.data.qr})})),e.casterEvent.on("toggle-copy-dialog",(function(t){r.triggerEvent("toggleCopyDialog",t),r.triggerEvent("noWifilistCopyPwdMC",{button_name:"1",qr:r.data.qr})}))}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index.js'});require("hotel-roomService/pkg/customer/roomCard/wifi/dynamic-components/low-wifi/index.js");