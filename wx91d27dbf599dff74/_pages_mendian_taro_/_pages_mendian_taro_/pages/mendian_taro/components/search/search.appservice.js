$gwx23_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_29 || [];
function gz$gwx23_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search'])
Z([[7],[3,'showClose']])
Z([[7],[3,'showSuggest']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_29=true;
var x=['./pages/mendian_taro/components/search/search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_29_1()
var bEK=_n('view')
_rz(z,bEK,'class',0,e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,1,e,s,gg)){oFK.wxVkey=1
}
var xGK=_v()
_(bEK,xGK)
if(_oz(z,2,e,s,gg)){xGK.wxVkey=1
}
oFK.wxXCkey=1
xGK.wxXCkey=1
_(r,bEK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/search/search.wxml'] = [$gwx23_XC_29, './pages/mendian_taro/components/search/search.wxml'];else __wxAppCode__['pages/mendian_taro/components/search/search.wxml'] = $gwx23_XC_29( './pages/mendian_taro/components/search/search.wxml' );
	;__wxRoute = "pages/mendian_taro/components/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/search/search.js";define("pages/mendian_taro/components/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{suggestList:{type:Array,value:[]}},data:{showSuggest:!1,darkWords:"",keyWords:"",isFocus:!1},ready:function(){var t=this;this.$setTimeout(function(){t.setData({isFocus:!0})},0)},methods:{onKeyInput:function(t){var s=t.detail.value.trim();this.triggerEvent("input",{value:s}),s?this.setData({keyWords:s,showClose:!0,showSuggest:!0}):this.setData({keyWords:"",showClose:!1,showSuggest:!1})},clearInput:function(){this.setData({keyWords:"",showClose:!1,showSuggest:!1}),this.triggerEvent("input",{value:""})},onSearch:function(t){var s=this.data,e=s.keyWords,o=s.darkWords,a=!1;!e&&o&&(e=o,a=!0),e&&(this.triggerEvent("search",{value:e,isDarkWord:a,type:t,needClearSort:!0}),this.setData({keyWords:e,showSuggest:!1,showClose:!1}))},onSearchKey:function(t){this.onSearch()},onFocus:function(){this.data.keyWords&&this.setData({showClose:!0,showSuggest:!1}),this.triggerEvent("focus")},selectKey:function(t){var s=this;console.log(t.target.dataset.key);var e=t.target.dataset.key;this.setData({keyWords:e,isFocus:!1}),this.$setTimeout(function(){s.onSearch("suggest")},50)}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/search/search.js'});require("pages/mendian_taro/components/search/search.js");