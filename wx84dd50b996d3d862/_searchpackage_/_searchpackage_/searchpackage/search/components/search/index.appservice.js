$gwx4_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_14 || [];
function gz$gwx4_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindFocus'])
Z([3,'s-input-box'])
Z([[7],[3,'searchStatus']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_14=true;
var x=['./searchpackage/search/components/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_14_1()
var lGE=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,2,e,s,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
_(r,lGE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/search/index.wxml'] = [$gwx4_XC_14, './searchpackage/search/components/search/index.wxml'];else __wxAppCode__['searchpackage/search/components/search/index.wxml'] = $gwx4_XC_14( './searchpackage/search/components/search/index.wxml' );
	;__wxRoute = "searchpackage/search/components/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/search/index.js";define("searchpackage/search/components/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../utils/debounce.js"))&&e.__esModule?e:{default:e};Component({properties:{searchStatus:Boolean,sugList:Array,keyWord:{type:String,value:""},isClose:{type:Boolean,value:!1},searchword:String,searchFocus:{type:Boolean,value:!1}},lifetimes:{attached:function(){this.renderSearchFocus()},detached:function(){this.__renderTimer&&clearTimeout(this.__renderTimer)}},data:{},methods:{renderSearchFocus:function(){var e=this;this.__renderTimer&&clearTimeout(this.__renderTimer),this.__renderTimer=setTimeout((function(){var t=e.data.keyWord;t||(console.log("====>搜索词为空[".concat(t,"]")),e.setData({searchFocus:!0}))}),200)},bindFocus:function(){console.log("bindFocus"),this.data.isClose&&(this.triggerEvent("focus"),wx.hideKeyboard())},bindInput:function(e){var t=e.detail.value;console.log("输入搜索词",t),clearTimeout(""),this.__recordClearEvent||this.triggerEvent("key",{event:"search",value:t})},bindBlur:function(e){this.setData({searchFocus:!1})},bindConfirm:(0,t.default)((function(e){var t=this.data,r=t.keyWord,a=t.searchword;r?this.triggerEvent("search",r):this.triggerEvent("search",a)}),300),clearInput:(0,t.default)((function(){this.data.isClose?this.triggerEvent("clear"):(this.triggerEvent("clear"),this.recordClearFunc(),this.setData({searchFocus:!0}))}),300),searchCancel:(0,t.default)((function(){var e=getCurrentPages(),t=e[e.length-1].data,r=t.isSearching,a=t.searchEnd,i={};r||a||(i={argv:"middle"}),!r&&a&&(i={argv:"resultspage"}),"{}"!=JSON.stringify(i)&&getApp().AH_STAT.Event.stat("evt","click","auto_search_middle_cancel_click",i),1!==e.length?wx.navigateBack():wx.reLaunch({url:"/pages/home/index"})}),300),recordClearFunc:function(){var e=this;this.__recordClearEvent=!0,setTimeout((function(){e.__recordClearEvent=!1}),200)}}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/search/index.js'});require("searchpackage/search/components/search/index.js");