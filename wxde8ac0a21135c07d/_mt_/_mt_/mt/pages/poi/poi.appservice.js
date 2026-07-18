$gwx16_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_54 || [];
function gz$gwx16_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_54=true;
var x=['./mt/pages/poi/poi.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_54_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/poi/poi.wxml'] = [$gwx16_XC_54, './mt/pages/poi/poi.wxml'];else __wxAppCode__['mt/pages/poi/poi.wxml'] = $gwx16_XC_54( './mt/pages/poi/poi.wxml' );
	;__wxRoute = "mt/pages/poi/poi";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/poi/poi.js";define("mt/pages/poi/poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/handle-poi-jump.js"),a=require("../../../utils/pt-report.js"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),i=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o=require("../../../utils/lx.js"),r=require("../../utils/commonPoi.js"),d=getApp();i({extraData:{poiId:""},data:{utm_source:""},onLoad:function(e){var a=this;if("embedded"!==d.globalData.apiCategory&&"nativeFunctionalized"!==d.globalData.apiCategory||this.setData({embedded:!0,offModal:!0}),t.showLoading({title:"加载中..."}),e.scene&&!e.id){var i=decodeURIComponent(e.scene).split("_"),s=i.length;e.id=i[0],1==s?this.data.utm_source="pyqfx":2==i.length?o.setUTM({utm_source:i[1]}):i[2]&&o.setUTM({utm_source:i[2]})}this.extraData.poiId=e.id,r.validatePoiid.call(this,e.id),r.getAllPoiInfo.call(this,!0).then((function(t){var i=t&&t.data||{};if(-2===i.code&&"not login"===i.message&&(d.globalData.token||d.login()),t&&t.data&&-1===t.data.code&&console.error("request allpoiinfo error",t),t&&t.data&&t.data.data){var o=(t.data.data.baseInfo||{}).showType;a.handleDiscriminate(o,e)}}))},handleDiscriminate:function(i,o){(0,a.recordAction)("poi-transit-click",{type:"navigate"});var d=o||{},s=d.id,n=d.propagateData,c=d.movieid,l=d.source,u=d.query,p=u?"&".concat(r.formatUrl(u)):"";switch(t.hideLoading(),i){case"food":case"shopping":case"travel":e.gotoPoi[i]({id:s,query:p});break;case"hotel":e.gotoPoi[i]({id:s,propagateData:n,query:p});break;case"cinema":e.gotoPoi[i]({id:s,movieid:c,query:p});break;case"OverseaHotel":e.gotoPoi[i]({id:s,propagateData:n,query:p});break;case"zhenguo":e.gotoPoi[i]({id:s,source:l,query:p});break;default:t.redirectTo({url:"/gcpoi/pages/index?id=".concat(s).concat(p)})}}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/poi/poi.js'});require("mt/pages/poi/poi.js");