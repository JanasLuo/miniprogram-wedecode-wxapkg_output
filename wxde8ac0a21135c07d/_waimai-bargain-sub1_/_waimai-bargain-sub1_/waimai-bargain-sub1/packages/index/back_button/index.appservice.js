$gwx48_XC_106=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_106 || [];
function gz$gwx48_XC_106_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_106_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_106_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_106_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toWmIndex'])
Z([3,'back-area'])
Z([3,'back-button-icon'])
Z([3,'http://p0.meituan.net/scarlett/8a833e55543cbcf03e90cda4b6ee77201017.png'])
Z([[2,'!'],[[7],[3,'showSearch']]])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_106_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_106_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_106=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_106=true;
var x=['./waimai-bargain-sub1/packages/index/back_button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_106_1()
var bW2=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var xY2=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(bW2,xY2)
var oX2=_v()
_(bW2,oX2)
if(_oz(z,4,e,s,gg)){oX2.wxVkey=1
}
oX2.wxXCkey=1
_(r,bW2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_106";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_106();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/packages/index/back_button/index.wxml'] = [$gwx48_XC_106, './waimai-bargain-sub1/packages/index/back_button/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/packages/index/back_button/index.wxml'] = $gwx48_XC_106( './waimai-bargain-sub1/packages/index/back_button/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/packages/index/back_button/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/packages/index/back_button/index.js";define("waimai-bargain-sub1/packages/index/back_button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../pages/index/constants.js"),i=require("../../../adapter/base/baseComponent/index.js"),t=require("../../../utils/waimai-version.js"),a=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0});(0,i.baseComponent)({properties:{text:{type:String,value:""},showSearch:{type:Boolean,value:!1}},lifetimes:{attached:function(){}},methods:{toWmIndex:function(){var i=(0,t.getDefaultAppVersion)();(0,t.setAppVersion)(t.CODE_NORMAL,!1),this.$base.lxmc("b_waimai_zwznwf4c_mc","c_waimai_4doz7gra",{channel_id:(0,t.getVersionChannelCode)()}),1!==i?"mtwx_wm"===(0,t.getAppFrom)()?a.redirectTo({url:"/waimai-mt/pages/index/index"}):(0,t.setAppVersion)(t.CODE_NORMAL,!0):this.$base.fire(e.INDEX_PAGE_EVENT.CLICK_BACK_WM_BUTTON,e.INDEX_PAGE_SCOPE)}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/packages/index/back_button/index.js'});require("waimai-bargain-sub1/packages/index/back_button/index.js");