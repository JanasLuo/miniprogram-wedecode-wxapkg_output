$gwx7_XC_100=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_100 || [];
function gz$gwx7_XC_100_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_100_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_100_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_100_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'subText']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_100_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_100_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_100=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_100=true;
var x=['./pages/market/wzq-hq-page/components/etfEntry.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_100_1()
var oHW=_v()
_(r,oHW)
if(_oz(z,0,e,s,gg)){oHW.wxVkey=1
}
oHW.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_100";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_100();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/wzq-hq-page/components/etfEntry.wxml'] = [$gwx7_XC_100, './pages/market/wzq-hq-page/components/etfEntry.wxml'];else __wxAppCode__['pages/market/wzq-hq-page/components/etfEntry.wxml'] = $gwx7_XC_100( './pages/market/wzq-hq-page/components/etfEntry.wxml' );
	;__wxRoute = "pages/market/wzq-hq-page/components/etfEntry";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/wzq-hq-page/components/etfEntry.js";define("pages/market/wzq-hq-page/components/etfEntry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/wzq-hq-page/components/etfEntry"],{8615:function(e,t,n){n.r(t);var o=n("ed09"),a=n("9051"),i=Object(o.defineComponent)({components:{},props:{premoteMixin:{type:Object,default:function(){return{}}}},setup:function(e){var t=Object(o.ref)("中金财富ETF投研"),n=Object(o.ref)(null),i=function(e){var t,o,a,i,l,r=((null==e||null===(t=e.DataDistribute)||void 0===t||null===(o=t.HqEtfEntry)||void 0===o||null===(a=o.premote)||void 0===a?void 0:a.ad_list)||[])[0]||{},c=r.links,u=r.texts,p={};try{p=JSON.parse((null==r?void 0:r.component_param)||"{}")}catch(e){}n.value={material_pic:null===(i=p)||void 0===i||null===(l=i.component_content)||void 0===l?void 0:l.material_pic,link:null==c?void 0:c.target_link,sub_text:null==u?void 0:u.sub_text}};i(e.premoteMixin),Object(o.watch)((function(){return e.premoteMixin}),(function(e){i(e)}));var l=Object(o.computed)((function(){var e;return null==n||null===(e=n.value)||void 0===e?void 0:e.sub_text})),r=Object(o.computed)((function(){var e;return(null==n||null===(e=n.value)||void 0===e?void 0:e.material_pic)||"https://st.gtimg.com/wuji/pics/wzq_operation_test/3HB3jrg5.png"}));return{entryData:n,mainTitle:t,subText:l,materialPic:r,handleData:i,viewDetail:function(){var e;a.e.report("hq.market.etf_entry_click");var t=null===(e=n.value)||void 0===e?void 0:e.link;t&&(t="https://wzq.tenpay.com/mp/v2/index.html#".concat(t),a.e.routeTo({url:"/pages/additional/webview/index?url=".concat(encodeURIComponent(t))}))}}}}),l=(n("96d85"),n("2877")),r=Object(l.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,"28e34a20",null);t.default=r.exports},"96d85":function(e,t,n){var o=n("9a03");n.n(o).a},"9a03":function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/wzq-hq-page/components/etfEntry-create-component",{"/pages/market/wzq-hq-page/components/etfEntry-create-component":function(e,t,n){n("543d").createComponent(n("8615"))}},[["/pages/market/wzq-hq-page/components/etfEntry-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/wzq-hq-page/components/etfEntry.js'});require("pages/market/wzq-hq-page/components/etfEntry.js");