$gwx61_XC_97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_97 || [];
function gz$gwx61_XC_97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_97_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_97_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_97_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_97_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_97=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_97=true;
var x=['./packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_97_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon.wxml'] = [$gwx61_XC_97, './packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon.wxml'] = $gwx61_XC_97( './packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon.wxml' );
	;__wxRoute = "packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon.js";define("packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("pysq",Object.assign({},require("~/v.js").modules,{pysq:function(e,r,t){t.r(r);var u={props:{currentFreeLevel:{type:Number,value:0},currentPlusLevel:{type:Number,value:0}},data:()=>({}),computed:{iconStyle(){var{currentFreeLevel:e,currentPlusLevel:r}=this;return e?this.getIconBgStyle({currentFreeLevel:e}):r?this.getIconBgStyle({currentPlusLevel:r}):""}},methods:{getPlusIconXByLevel(e){var r=-69*(e-1)-16;return e>9&&(r-=3),r},getFreeIconXByLevel(e){var r=-38*(e-1)-16;return e>9&&(r-=4),r},getIconBgStyle(e){var r=e.currentPlusLevel||this.currentPlusLevel,t=e.currentFreeLevel||this.currentFreeLevel,u=t>0;return r>0?"width: 58px; height: 16px; margin-left: 4px; background-size: 1230% 100%; background-image: url(//b.yzcdn.cn/public_files/43812ce7e311029abc53901dcf8c424f.png);background-position-x: "+this.getPlusIconXByLevel(r)+"px":u?"width: 27px; height: 16px; margin-left: 4px; background-size: 1500% 100%; background-image: url(//b.yzcdn.cn/public_files/683f97b8cccef830558636e173feb4ac.png);background-position-x: "+this.getFreeIconXByLevel(t)+"px":""}},ud:!0},c=t("9ZMt");r.default=c.default.component(u)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon.js'});require("packages/async-core/@y/dt/src/dc/shelf-customer-asset/components/common/LevelIcon.js");