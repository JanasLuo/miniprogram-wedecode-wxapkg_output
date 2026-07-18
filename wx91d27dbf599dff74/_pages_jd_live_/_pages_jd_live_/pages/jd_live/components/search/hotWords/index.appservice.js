$gwx83_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_36 || [];
function gz$gwx83_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'wordsList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_36=true;
var x=['./pages/jd_live/components/search/hotWords/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_36_1()
var cLI=_v()
_(r,cLI)
if(_oz(z,0,e,s,gg)){cLI.wxVkey=1
}
cLI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/hotWords/index.wxml'] = [$gwx83_XC_36, './pages/jd_live/components/search/hotWords/index.wxml'];else __wxAppCode__['pages/jd_live/components/search/hotWords/index.wxml'] = $gwx83_XC_36( './pages/jd_live/components/search/hotWords/index.wxml' );
	;__wxRoute = "pages/jd_live/components/search/hotWords/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/search/hotWords/index.js";define("pages/jd_live/components/search/hotWords/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component"),t=require("../../../api/common"),o=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../utils/mping")),r=require("../../../behaviors/exposureBP");new e.JDComponent({behaviors:[r.exposureBPAfterAction],data:{wordsList:[]},lifetimes:{attached:function(){},ready:function(){this.getHotWords()},detached:function(){}},methods:{getHotWords:function(){var e=this;(0,t.getLiveSearchHotWordToM)().then(function(o){var r=o.code,i=o.subCode,a=o.data;r===t.SUCCESS_CODE&&i===t.SUCCESS_CODE&&e.setData({wordsList:a},function(){e.createExposureBP(".hot-words-item","exposureHotWord")})})},exposureHotWord:function(e){var t=e.dataset,r=t.idx,i=t.item;o.default.exposure({eventId:"WJDLive_Search_HotWord_Expo",payload:{text:i,position:r}})},onTap:function(e){var t=e.currentTarget.dataset,r=t.item,i=t.idx;this.triggerEvent("search",{word:r}),o.default.click({eventId:"WJDLive_Search_HotWord",payload:{keyword:r,position:i},event:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/search/hotWords/index.js'});require("pages/jd_live/components/search/hotWords/index.js");