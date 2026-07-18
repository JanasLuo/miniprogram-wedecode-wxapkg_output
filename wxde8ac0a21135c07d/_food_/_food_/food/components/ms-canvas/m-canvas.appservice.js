$gwx53_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_5 || [];
function gz$gwx53_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_5=true;
var x=['./food/components/ms-canvas/m-canvas.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/components/ms-canvas/m-canvas.wxml'] = [$gwx53_XC_5, './food/components/ms-canvas/m-canvas.wxml'];else __wxAppCode__['food/components/ms-canvas/m-canvas.wxml'] = $gwx53_XC_5( './food/components/ms-canvas/m-canvas.wxml' );
	;__wxRoute = "food/components/ms-canvas/m-canvas";__wxRouteBegin = true;__wxAppCurrentFile__="food/components/ms-canvas/m-canvas.js";define("food/components/ms-canvas/m-canvas.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../common/index.js");Component({properties:{canvasConfig:{type:Object,observer:"observerCanvas"},outfile:{type:Object}},data:{imagePath:"",cav:null},methods:{observerCanvas:function(t){var e=this;console.log("observerCanvas"),console.log(t),t&&t.length&&this.excute().then((function(){e.trigger()})).catch((function(t){console.log("oberver canvas error: ",t)}))},excute:function(){var e=this;this.setData({cav:new t.WXCanvas("m_canvas",this,.5)});var a=this.data.cav;return a.draw(this.data.canvasConfig).catch((function(t){e.close(),console.log(t)})).then((function(){var t=e.data.outfile,i=t.x,n=void 0===i?0:i,o=t.y,s=void 0===o?0:o,r=t.width,c=void 0===r?750:r,v=t.height,h=void 0===v?1056:v,l=t.filetype,u=void 0===l?"jpg":l,g=t.quality,d=void 0===g?1:g;return a.saveTempFile({x:n,y:s,width:c,height:h,destWidth:c/2,destHeight:h/2,fileType:u,quality:d})})).then((function(t){e.setData({imagePath:t})}))},trigger:function(){this.triggerEvent("savecanvas",{url:this.data.imagePath},{bubbles:!0})}}});
},{isPage:false,isComponent:true,currentFile:'food/components/ms-canvas/m-canvas.js'});require("food/components/ms-canvas/m-canvas.js");