$gwx35_XC_210=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_210 || [];
function gz$gwx35_XC_210_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_210_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_210_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_210_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([[7],[3,'nearbyAttractions']])
Z(z[0])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_210_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_210_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_210=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_210=true;
var x=['./hotel/pages/poi/pages/popular_nearby_attractions/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_210_1()
var eNMC=_v()
_(r,eNMC)
var bOMC=function(xQMC,oPMC,oRMC,gg){
var cTMC=_n('ticket-recommend')
_rz(z,cTMC,'poiInfo',3,xQMC,oPMC,gg)
_(oRMC,cTMC)
return oRMC
}
eNMC.wxXCkey=4
_2z(z,1,bOMC,e,s,gg,eNMC,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_210";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_210();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/poi/pages/popular_nearby_attractions/index.wxml'] = [$gwx35_XC_210, './hotel/pages/poi/pages/popular_nearby_attractions/index.wxml'];else __wxAppCode__['hotel/pages/poi/pages/popular_nearby_attractions/index.wxml'] = $gwx35_XC_210( './hotel/pages/poi/pages/popular_nearby_attractions/index.wxml' );
	;__wxRoute = "hotel/pages/poi/pages/popular_nearby_attractions/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/poi/pages/popular_nearby_attractions/index.js";define("hotel/pages/poi/pages/popular_nearby_attractions/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js");(0,require("../../../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js").monitorPage)({data:{nearbyAttractions:[],iPhoneX:null===(e=a.Nifty.Core.env.getDiviceInfo())||void 0===e?void 0:e.isIphoneX},onLoad:function(e){var t,o;a.Nifty.Core.lx.lxLog({event_type:"pv",val_bid:"c_hotel_poidetail_hotpoilistnearby"});var n=[];i.hideShareMenu(),i.setNavigationBarTitle({title:"附近人气景点"});var r=e.poiId,l=e.cityId,d=e.lat,s=e.lng;if(console.log(e),!(r&&l&&d&&s))return i.showToast({title:"非法请求",icon:"error",duration:2e3}),void i.navigateBack();var p,v,c="hotel_"+e.poiId+"_"+e.lat+"_"+e.lng+"_"+e.cityId;null!==(t=getApp())&&void 0!==t&&null!==(o=t.globalData)&&void 0!==o&&o.cacheData&&(n=null===(p=getApp())||void 0===p||null===(v=p.globalData)||void 0===v?void 0:v.cacheData[c]);this.setData({nearbyAttractions:n})}},t);
},{isPage:true,isComponent:true,currentFile:'hotel/pages/poi/pages/popular_nearby_attractions/index.js'});require("hotel/pages/poi/pages/popular_nearby_attractions/index.js");