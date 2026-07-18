$gwx65_XC_185=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_185 || [];
function gz$gwx65_XC_185_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_185_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_185_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_185_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_185_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_185_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_185=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_185=true;
var x=['./waimai-mt/pages/transfer/transfer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_185_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_185";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_185();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/transfer/transfer.wxml'] = [$gwx65_XC_185, './waimai-mt/pages/transfer/transfer.wxml'];else __wxAppCode__['waimai-mt/pages/transfer/transfer.wxml'] = $gwx65_XC_185( './waimai-mt/pages/transfer/transfer.wxml' );
	;__wxRoute = "waimai-mt/pages/transfer/transfer";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/transfer/transfer.js";define("waimai-mt/pages/transfer/transfer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../mt-app-adaptor.js").wx,e=require("../../npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../npm/qs/lib/index.js")),n=require("../../npm/wmfe/mp-perf1_0_7-beta_1/index.js"),i=require("../../api/index.js"),o=require("../../utils/warden.config.js"),t=["/pages/index/index","/pages/orders/orders","/pages/mine/mine"],a={pageName:"transfer",onLoad:function(r){var e=this;void 0===r&&(r={});try{this.query=r;var n=this.parseScene(r);n?(0,i.getLongLink)({shortLink:n}).then((function(r){var n=r.longLink;n?e.redirect(n):e.handleError({error:"empty longUrl"})})).catch((function(r){e.handleError({error:r})})):this.handleError({error:"empty query"})}catch(r){this.handleError({error:r})}},parseScene:function(r){if(void 0===r&&(r={}),r.q){var n=decodeURIComponent(r.q);return e.default.parse(n.split("?")[1]||"").scene}return r.scene?decodeURIComponent(r.scene):""},redirect:function(e){var n=this;e=e||"/pages/index/index";for(var i=0;i<t.length;i++){var o=t[i];if(o===e||0===e.indexOf(o+"?"))return void r.reLaunch({url:e})}r.redirectTo({url:e,fail:function(r){n.handleError({error:r,path:e})}})},handleError:function(e){this.logError(e),r.reLaunch({url:"/pages/index/index"})},logError:function(r){void 0===r&&(r={}),r.query=this.query,(0,o.customError)({error_level_sub:"transfer error",content:r})}};(0,n.page)(a);
},{isPage:true,isComponent:true,currentFile:'waimai-mt/pages/transfer/transfer.js'});require("waimai-mt/pages/transfer/transfer.js");