$gwx30_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_12 || [];
function gz$gwx30_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModule']])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_12=true;
var x=['./pages/common-components/quick-nav/quick-nav.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_12_1()
var oLD=_v()
_(r,oLD)
if(_oz(z,0,e,s,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common-components/quick-nav/quick-nav.wxml'] = [$gwx30_XC_12, './pages/common-components/quick-nav/quick-nav.wxml'];else __wxAppCode__['pages/common-components/quick-nav/quick-nav.wxml'] = $gwx30_XC_12( './pages/common-components/quick-nav/quick-nav.wxml' );
	;__wxRoute = "pages/common-components/quick-nav/quick-nav";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common-components/quick-nav/quick-nav.js";define("pages/common-components/quick-nav/quick-nav.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../bases/component.js"),e=require("../../../common/navigator.js"),a=require("../../../common/biz.js");new t.JDComponent({properties:{bottom:{type:Number,value:100},wxappPageUrl:String},data:{showModule:!1,fold:!0,showMask:!1,navSets:[]},attached:function(){var t=this,e=this.properties.wxappPageUrl;e&&(0,a.getPPMS)("30728").then(function(a){if(a&&a.length){var o=null;a.some(function(t){if(t.pageName===e)return o=t,!0}),o&&o.navSets.length&&(o.navSets.forEach(function(e){e.wxappImg=t.utils.getImg(e.wxappImg)}),t.setData({showModule:!0,navSets:o.navSets}))}}).catch(function(t){return console.error(t)})},methods:{toggleStatus:function(){var t=this,e=this.data.fold,a={fold:!e};e?(this.setData({showMask:!0}),setTimeout(function(){t.setData(a)},100)):(this.setData(a),setTimeout(function(){t.setData({showMask:!1})},100))},navTo:function(t){var a=this;setTimeout(function(){return a.toggleStatus()},500),(0,e.goto)("/pages/h5/index",{url:t.currentTarget.dataset.tourl})}}});
},{isPage:false,isComponent:true,currentFile:'pages/common-components/quick-nav/quick-nav.js'});require("pages/common-components/quick-nav/quick-nav.js");