$gwx_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_31 || [];
function gz$gwx_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_31=true;
var x=['./modules/car/components/letter-pad/letter-pad.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_31_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/letter-pad/letter-pad.wxml'] = [$gwx_XC_31, './modules/car/components/letter-pad/letter-pad.wxml'];else __wxAppCode__['modules/car/components/letter-pad/letter-pad.wxml'] = $gwx_XC_31( './modules/car/components/letter-pad/letter-pad.wxml' );
	;__wxRoute = "modules/car/components/letter-pad/letter-pad";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/letter-pad/letter-pad.js";define("modules/car/components/letter-pad/letter-pad.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/slicedToArray");Component({properties:{letters:{type:Array,observer:function(t){this.setData({letters:t},this.queryFixedHeight)}}},data:{letters:[],lettersPosition:[],letter:""},methods:{queryFixedHeight:function(){var t=this,e=this.createSelectorQuery();e.selectAll(".key").boundingClientRect(),e.exec((function(e){t.setData({lettersPosition:e[0]})}))},letterClick:function(t){var e=this,r=t.currentTarget.dataset.letter;this.setData({letter:r}),this.triggerEvent("letter-click",{letter:r},{}),setTimeout((function(){e.setData({letter:""})}),800)},letterTouchMove:function(e){var r=e.touches;if(r.length>1)return"";var i=t(r,1)[0].clientY,n=this.data,s=n.lettersPosition,l=n.letter,a=s.filter((function(t){if(i>=t.top&&i<=t.bottom&&t.dataset.letter!==l)return t;return!1})),o=a.length?a[0].dataset.letter:"";o&&(this.setData({letter:o}),this.triggerEvent("letter-click",{letter:o}))},letterTouchEnd:function(){var t=this;setTimeout((function(){t.setData({letter:""})}),800)}},tmsAutoReport:!0,tmsReportEvents:[{name:"letterTouchEnd",type:"catch:touchend"},{name:"letterClick",type:"bind:tap"}],tmsComponentName:"letter-pad"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/letter-pad/letter-pad.js'});require("modules/car/components/letter-pad/letter-pad.js");