$gwx56_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_63 || [];
function gz$gwx56_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapAcrossBanner'])
Z([3,'across-banner'])
Z([[6],[[7],[3,'acrossBanner']],[3,'pic_url']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_63=true;
var x=['./shangou/components/tile-src/components/tile-across-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_63_1()
var cA4=_mz(z,'image',['bind:tap',0,'class',1,'src',1],[],e,s,gg)
_(r,cA4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/tile-src/components/tile-across-banner/index.wxml'] = [$gwx56_XC_63, './shangou/components/tile-src/components/tile-across-banner/index.wxml'];else __wxAppCode__['shangou/components/tile-src/components/tile-across-banner/index.wxml'] = $gwx56_XC_63( './shangou/components/tile-src/components/tile-across-banner/index.wxml' );
	;__wxRoute = "shangou/components/tile-src/components/tile-across-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/tile-src/components/tile-across-banner/index.js";define("shangou/components/tile-src/components/tile-across-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../app.js"));var e=require("../../../../adapter/index.js"),r=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),t=e.wxAPI.navigateTo;Component({properties:{acrossBanner:{type:Object,value:{}}},ready:function(){var e=this;r.createIntersectionObserver&&(this.intersectionObserver=r.createIntersectionObserver(this).relativeToViewport(),this.intersectionObserver.observe(".across-banner",(function(r){var t=e.data.acrossBanner,a=r.intersectionRatio>0;!t.showView&&a&&(e.setData({"acrossBanner.showView":!0}),e.triggerEvent("message",{type:"onAcrossBannerView",payload:t}))})))},pageLifetimes:{hide:function(){this.setData({"acrossBanner.showView":!1})}},methods:{onTapAcrossBanner:function(){var e=this.data.acrossBanner;e.h5_url&&t({url:"/pages/web-view/web-view?redirectUrl=".concat(encodeURIComponent(e.h5_url)),notNeedAdapter:!1}),this.triggerEvent("message",{type:"onAcrossBannerClick",payload:e})}}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/tile-src/components/tile-across-banner/index.js'});require("shangou/components/tile-src/components/tile-across-banner/index.js");