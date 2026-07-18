$gwx7_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_38 || [];
function gz$gwx7_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_38=true;
var x=['./pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_38_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock.wxml'] = [$gwx7_XC_38, './pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock.wxml'];else __wxAppCode__['pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock.wxml'] = $gwx7_XC_38( './pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock.wxml' );
	;__wxRoute = "pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock.js";define("pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock"],{4078:function(n,e,t){t.r(e);var o={inject:["hqBridge"],props:{market:{type:String,default:""},type:{type:String,default:""}},data:function(){return{guideText:{hs:"暂无此类新股/债，提前开户不错过",hk:"不用香港卡，开A股户就能买港股ETF",us:"不用境外卡，开A股户就能买美股ETF"}}},computed:{isMp:function(){return"mp"===this.hqBridge.ENV}},methods:{gotoOpenAccount:function(){this.hqBridge.busEmit("daxinCalendarYijiandaxin","apply");var n="IZW00p000a002";this.isMp&&(n="Inq00p000b122"),this.type?this.hqBridge.report("hq.daxin_calendar_hstab.".concat({pendingSubscription:"pending_subscription",availableSubscription:"available_subscription",pendingGoPublic:"pending_go_public"}[this.type],"_tab_apply_button_click"),{fchannel_id_fm_i:n}):this.market&&this.hqBridge.report("hq.daxin_calendar_".concat(this.market,"tab.apply_button_click"),{fchannel_id_fm_i:n})}}},c=(t("f754"),t("2877")),a=Object(c.a)(o,(function(){this.$createElement;this._self._c}),[],!1,null,"61ef1fbc",null);e.default=a.exports},dee7:function(n,e,t){},f754:function(n,e,t){var o=t("dee7");t.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock-create-component",{"/pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock-create-component":function(n,e,t){t("543d").createComponent(t("4078"))}},[["/pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock.js'});require("pages/market/stock-hq-dxpage/components/common/no-data-block/NoAccountOpenedBlock.js");