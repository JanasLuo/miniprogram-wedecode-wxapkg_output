$gwx8_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_6 || [];
function gz$gwx8_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'eventWxs']],[3,'onTouchMove']])
Z([3,'onClickOverlay'])
Z([[6],[[7],[3,'eventWxs']],[3,'onLockScrollChange']])
Z([a,[3,'ui-mask container-class '],[[12],[[6],[[7],[3,'wxs']],[3,'buildContainerClass']],[[5],[[5],[[5],[[5],[[5],[[7],[3,'show']]],[[7],[3,'effect']]],[[7],[3,'horizontalCenter']]],[[7],[3,'center']]],[[7],[3,'blur']]]]])
Z([[7],[3,'lockScroll']])
Z([a,[[12],[[6],[[7],[3,'wxs']],[3,'buildContainerStyle']],[[5],[[5],[[7],[3,'zIndex']]],[[7],[3,'duration']]]],[3,';']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_6=true;
var x=['./modules/me/copy-tms-ui/overlay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_6_1()
var cDC=_mz(z,'view',['bind:touchmove',0,'bindtap',1,'change:lockScroll',1,'class',2,'lockScroll',3,'style',4],[],e,s,gg)
var hEC=_n('slot')
_(cDC,hEC)
_(r,cDC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/copy-tms-ui/overlay/index.wxml'] = [$gwx8_XC_6, './modules/me/copy-tms-ui/overlay/index.wxml'];else __wxAppCode__['modules/me/copy-tms-ui/overlay/index.wxml'] = $gwx8_XC_6( './modules/me/copy-tms-ui/overlay/index.wxml' );
	;__wxRoute = "modules/me/copy-tms-ui/overlay/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/copy-tms-ui/overlay/index.js";define("modules/me/copy-tms-ui/overlay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({externalClasses:["container-class"],properties:{show:{type:Boolean,value:!1},duration:{type:Number,value:0},zIndex:{type:Number,value:0},lockScroll:{type:Boolean,value:!0},effect:{type:String,value:""},hideOnTap:{type:Boolean,value:!0},blur:Boolean,center:{type:Boolean,value:!0},horizontalCenter:{type:Boolean,value:!1}},data:{},methods:{catchMove:function(){},onClickOverlay:function(){this.data.hideOnTap&&this.hideWindow(),this.triggerEvent("on-click")},hideWindow:function(){var e=this;this.setData({show:!1}),this.timer=setTimeout((function(){e.triggerEvent("hide")}),this.data.duration)}},observers:{},tmsAutoReport:!0,tmsReportEvents:[{name:"onClickOverlay",type:"bind:tap"}],tmsComponentName:"overlay"});
},{isPage:false,isComponent:true,currentFile:'modules/me/copy-tms-ui/overlay/index.js'});require("modules/me/copy-tms-ui/overlay/index.js");