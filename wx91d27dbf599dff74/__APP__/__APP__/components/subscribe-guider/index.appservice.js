$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'props']],[3,'show']])
Z([[2,'!'],[[6],[[7],[3,'props']],[3,'titleDisable']]])
Z([[6],[[7],[3,'props']],[3,'titleIcon']])
Z([[6],[[7],[3,'props']],[3,'guide2Setting']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./components/subscribe-guider/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var fAE=_v()
_(r,fAE)
if(_oz(z,0,e,s,gg)){fAE.wxVkey=1
var hCE=_v()
_(fAE,hCE)
if(_oz(z,1,e,s,gg)){hCE.wxVkey=1
var oDE=_v()
_(hCE,oDE)
if(_oz(z,2,e,s,gg)){oDE.wxVkey=1
}
oDE.wxXCkey=1
}
hCE.wxXCkey=1
}
var cBE=_v()
_(r,cBE)
if(_oz(z,3,e,s,gg)){cBE.wxVkey=1
}
fAE.wxXCkey=1
cBE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/subscribe-guider/index.wxml'] = [$gwx_XC_2, './components/subscribe-guider/index.wxml'];else __wxAppCode__['components/subscribe-guider/index.wxml'] = $gwx_XC_2( './components/subscribe-guider/index.wxml' );
	;__wxRoute = "components/subscribe-guider/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/subscribe-guider/index.js";define("components/subscribe-guider/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}var t=require("../../bases/component"),o=e(require("../../common/cookie-v2/cookie")),i=e(require("./helper")),r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../api/Ptag/report_manager_wqvue")),n=wx.getSystemInfoSync(),p=n.windowWidth,a=n.windowHeight,u=n.platform;new t.JDComponent({properties:{props:{type:Object,value:{}}},data:{appName:2==o.getCookie("wxapp_type")?"京喜":"京东购物",titleSize:2==o.getCookie("wxapp_type")?32:30,vwidth:p,vheight:a,platform:u},methods:{hideGuide2Setting:function(){i.hide(this.data.props)},gotoset:function(){r.default.addPtag("7130.1.231"),wx.openSetting({withSubscriptions:!0}),i.hide()}}});
},{isPage:false,isComponent:true,currentFile:'components/subscribe-guider/index.js'});require("components/subscribe-guider/index.js");