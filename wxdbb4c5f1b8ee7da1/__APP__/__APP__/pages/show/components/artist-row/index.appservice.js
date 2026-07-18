$gwx_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_69 || [];
function gz$gwx_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_69=true;
var x=['./pages/show/components/artist-row/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_69_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/artist-row/index.wxml'] = [$gwx_XC_69, './pages/show/components/artist-row/index.wxml'];else __wxAppCode__['pages/show/components/artist-row/index.wxml'] = $gwx_XC_69( './pages/show/components/artist-row/index.wxml' );
	;__wxRoute = "pages/show/components/artist-row/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/components/artist-row/index.js";define("pages/show/components/artist-row/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{list:{type:Array,value:[]}},observers:{list:function(){this.init()}},data:{artistContent:""},lifetimes:{attached:function(){this.init()}},methods:{init:function(){var t=this;wx.nextTick((function(){wx.createSelectorQuery().in(t).select("#artistContainer").boundingClientRect((function(e){var i=e.width;i>0?t.calculateContent(i-20):t.init()})).exec()}))},calculateContent:function(t){var e=this.data.list,i="",a="",r=wx.createCanvasContext("measureCanvas",this);r.setFontSize(11);var n=!0,s=!1,o=void 0;try{for(var l,h=e[Symbol.iterator]();!(n=(l=h.next()).done);n=!0){var c=l.value,u="",f="";if(!c.highlightVOS)return void this.setData({artistContent:""});var v=!0,d=!1,y=void 0;try{for(var m,x=c.highlightVOS[Symbol.iterator]();!(v=(m=x.next()).done);v=!0){var g=m.value,C=g.celebrityPartName.replace(/\s/g,"");u+=g.isHighlight?'<span class="high">'+C+"</span>":C,f+=C}}catch(t){d=!0,y=t}finally{try{!v&&x.return&&x.return()}finally{if(d)throw y}}var w=i+f+" ",b=a+u+" ",p=r.measureText(w);if(i=w,a=b,p.width>t)break}}catch(t){s=!0,o=t}finally{try{!n&&h.return&&h.return()}finally{if(s)throw o}}if(r.measureText(i).width>t){for(var S=i,O=a;r.measureText(S+" ...").width>t&&S.length>0;)S=S.substring(0,S.lastIndexOf(" ")).trim(),O=O.substring(0,O.lastIndexOf(" ")).trim();this.setData({artistContent:O+" ..."})}else this.setData({artistContent:a.trim()})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/components/artist-row/index.js'});require("pages/show/components/artist-row/index.js");