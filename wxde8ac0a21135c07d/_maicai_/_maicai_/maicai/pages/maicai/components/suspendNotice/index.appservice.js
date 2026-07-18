$gwx61_XC_130=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_130 || [];
function gz$gwx61_XC_130_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_130_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_130_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_130_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleTap'])
Z([3,'suspend-notice-layout'])
Z([[7],[3,'backgroundStyle']])
Z([[6],[[7],[3,'suspendNotice']],[3,'imgUrl']])
Z([3,'display:block;'])
Z([[9],[[8],'width',[1,'702rpx']],[[8],'height',[1,'100%']]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_130_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_130_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_130=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_130=true;
var x=['./maicai/pages/maicai/components/suspendNotice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_130_1()
var oL7B=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var lM7B=_mz(z,'bitc-image',['src',3,'styleStr',1,'webpConf',2],[],e,s,gg)
_(oL7B,lM7B)
_(r,oL7B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_130";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_130();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/maicai/components/suspendNotice/index.wxml'] = [$gwx61_XC_130, './maicai/pages/maicai/components/suspendNotice/index.wxml'];else __wxAppCode__['maicai/pages/maicai/components/suspendNotice/index.wxml'] = $gwx61_XC_130( './maicai/pages/maicai/components/suspendNotice/index.wxml' );
	;__wxRoute = "maicai/pages/maicai/components/suspendNotice/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/maicai/components/suspendNotice/index.js";define("maicai/pages/maicai/components/suspendNotice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor").getApp;require("../../../../utils/component.js")(new function(){this.methods={handleTap:function(){var t,r=(this.data.suspendNotice||{}).jumpUrl,o=void 0===r?"":r;o&&(null===(t=e())||void 0===t||t.$router.goto(o))}},this.properties={suspendNotice:{type:Object,value:{}},atmosphere:{type:Object,value:{},observer:function(e){if(null==e?void 0:e.currentlyClosedBgPic){var t="background:top / 100% 100% no-repeat url("+e.currentlyClosedBgPic+"@_750w_1e_1l_75Q);";this.setData({backgroundStyle:t})}}}},this.data={backgroundStyle:""}});
},{isPage:false,isComponent:true,currentFile:'maicai/pages/maicai/components/suspendNotice/index.js'});require("maicai/pages/maicai/components/suspendNotice/index.js");