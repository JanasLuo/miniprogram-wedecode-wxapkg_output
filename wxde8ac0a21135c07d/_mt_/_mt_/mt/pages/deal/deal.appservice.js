$gwx16_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_46 || [];
function gz$gwx16_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_46=true;
var x=['./mt/pages/deal/deal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_46_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/deal/deal.wxml'] = [$gwx16_XC_46, './mt/pages/deal/deal.wxml'];else __wxAppCode__['mt/pages/deal/deal.wxml'] = $gwx16_XC_46( './mt/pages/deal/deal.wxml' );
	;__wxRoute = "mt/pages/deal/deal";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/deal/deal.js";define("mt/pages/deal/deal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,d=require("../../../config.js"),t=require("../../../utils/util.js"),i=require("../../../npm/@dp/adu_track/index.js"),n=getApp();e({data:{ad_source:""},onLoad:function(e){var d=e.id,t=e.shopId;d?(this.adTrack(e),this.loadPageData(d,t)):a.navigateBack()},loadPageData:function(e,i){n.showLoading();var o=this;t.request(t.formatUrl(d.dealApi2,{id:e})).then((function(d){t.hideLoading(o),n.hideLoading();var r=d&&d.data;if(r&&r.data&&r.data.data){var c,s=r.data.data[0];c=s&&"food"==s.channel?"/food/pages/mt/deal/deal?d=".concat(e).concat(i?"&p="+i:""):"/gc/pages/deal/dealdetail/dealdetail?dealid=".concat(e).concat(i?"&shopId="+i:""),a.redirectTo({url:c})}})).catch((function(){n.hideLoading(),t.hideLoading(o),n.showErrTip("数据读取失败,请重试")}))},adTrack:function(a){var e=this,d=a.id,t=a.ad_source,o={env:"product",ishttp:!1};"union"==t&&n.getOpenId().then((function(n){i.init(a,{mtaddeal_id:d,pageName:"tuandetail",openid:n},o),e.setData({ad_source:t})}))}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/deal/deal.js'});require("mt/pages/deal/deal.js");