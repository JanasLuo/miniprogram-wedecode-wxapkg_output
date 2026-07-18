$gwx36_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_4 || [];
function gz$gwx36_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_4=true;
var x=['./pages/visual/sub-package/components/ocr/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/sub-package/components/ocr/index.wxml'] = [$gwx36_XC_4, './pages/visual/sub-package/components/ocr/index.wxml'];else __wxAppCode__['pages/visual/sub-package/components/ocr/index.wxml'] = $gwx36_XC_4( './pages/visual/sub-package/components/ocr/index.wxml' );
	;__wxRoute = "pages/visual/sub-package/components/ocr/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/sub-package/components/ocr/index.js";define("pages/visual/sub-package/components/ocr/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("./_behavior")),r=e(require("./_yuvBehavior"));getApp().MovieComponent({behaviors:[(0,t.default)(),r.default],properties:{targetContent:String},data:{theme:"light"},lifetimes:{detached:function(){wx.offThemeChange&&wx.offThemeChange()},ready:function(){var e=this;this.setData({theme:wx.getSystemInfoSync().theme||"light"}),wx.onThemeChange&&wx.onThemeChange((function(t){var r=t.theme;e.setData({theme:r})}))}},methods:{init:function(){this.initGL()},render:function(e){this.triggerEvent("monitor",{ocrData:this.data}),this.gl,this.renderGL(e);var t=e.camera;if(t){this.camera.matrixAutoUpdate=!1,this.camera.matrixWorldInverse.fromArray(t.viewMatrix),this.camera.matrixWorld.getInverse(this.camera.matrixWorldInverse);var r=t.getProjectionMatrix(.001,1e3);this.camera.projectionMatrix.fromArray(r),this.camera.projectionMatrixInverse.getInverse(this.camera.projectionMatrix)}this.renderer.autoClearColor=!1,this.renderer.render(this.scene,this.camera),this.renderer.state.setCullFace(this.THREE.CullFaceNone)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/sub-package/components/ocr/index.js'});require("pages/visual/sub-package/components/ocr/index.js");