$gwx_XC_160=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_160 || [];
function gz$gwx_XC_160_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_160_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_160_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_160_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'onSearchTap'])
Z([[7],[3,'keyword']])
Z([[2,'>'],[[6],[[7],[3,'history']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_160_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_160_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_160=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_160=true;
var x=['./pages/search/search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_160_1()
var cHSB=_n('view')
_rz(z,cHSB,'class',0,e,s,gg)
var oJSB=_mz(z,'search-bar',['bind:search',1,'keyword',1],[],e,s,gg)
oJSB.rawAttr={"model:keyword":"{{keyword}}",};_(cHSB,oJSB)
var hISB=_v()
_(cHSB,hISB)
if(_oz(z,3,e,s,gg)){hISB.wxVkey=1
}
hISB.wxXCkey=1
_(r,cHSB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_160";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_160();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/search.wxml'] = [$gwx_XC_160, './pages/search/search.wxml'];else __wxAppCode__['pages/search/search.wxml'] = $gwx_XC_160( './pages/search/search.wxml' );
	;__wxRoute = "pages/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/search.js";define("pages/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/toConsumableArray");Page({data:{keyword:"",history:[]},onLoad:function(){var t=wx.getStorageSync("search_history")||[];this.setData({history:t})},search:function(t){wx.navigateTo({url:"/pages/coachSearch/coachSearch?keyword="+t})},onSearchTap:function(){var t=this.data.keyword;t&&(this.addToHistory(t),this.search(t))},addToHistory:function(o){var a=wx.getStorageSync("search_history")||[];a.unshift(o),a=t(new Set(a)),wx.setStorageSync("search_history",a),this.setData({history:a})},clearHistory:function(){wx.setStorageSync("search_history",[]),this.setData({history:[]})},onHistoryTap:function(t){var o=t.currentTarget.dataset.keyword;this.setData({keyword:o}),this.onSearchTap()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/search/search.js'});require("pages/search/search.js");