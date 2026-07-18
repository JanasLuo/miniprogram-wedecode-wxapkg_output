$gwx65_XC_159=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_159 || [];
function gz$gwx65_XC_159_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_159_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_159_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_159_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isAuthPage']])
Z([3,'banner'])
Z([3,'aspectFit'])
Z([3,'https://img.meituan.net/travelcube/6c6b68546213b85fdc9c272798cbfd685419.png?t\x3d1544072562819'])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_159_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_159_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_159=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_159=true;
var x=['./waimai-mt/pages/loginAuth/loginAuth.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_159_1()
var bA0=_v()
_(r,bA0)
if(_oz(z,0,e,s,gg)){bA0.wxVkey=1
var oB0=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(bA0,oB0)
}
bA0.wxXCkey=1
bA0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_159";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_159();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/loginAuth/loginAuth.wxml'] = [$gwx65_XC_159, './waimai-mt/pages/loginAuth/loginAuth.wxml'];else __wxAppCode__['waimai-mt/pages/loginAuth/loginAuth.wxml'] = $gwx65_XC_159( './waimai-mt/pages/loginAuth/loginAuth.wxml' );
	;__wxRoute = "waimai-mt/pages/loginAuth/loginAuth";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/loginAuth/loginAuth.js";define("waimai-mt/pages/loginAuth/loginAuth.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../mt-app-adaptor.js").wx,t=require("../../npm/wmfe/mp-perf1_0_7-beta_1/index.js"),a=require("../../utils/mix.js"),n=require("../base.js"),i={pageName:"login",data:{isAuthPage:!1},afterLoginAction:"",onLoad:function(e){var t=e.afterLoginAction;this.loading(!1),this.afterLoginAction=t,this.setData({isAuthPage:!0})},onShow:function(){},onUnload:function(){this.callBackResolve(null,!1)},callBackResolve:function(e,t){global.mmb.loginState&&"function"==typeof global.mmb.loginState.authResolve&&global.mmb.loginState.authResolve(e,t)},clickAuthHandler:function(){var t=this;e.getUserProfile?e.getUserProfile({desc:"用于完善会员资料",success:function(e){t.callBackResolve(e.userInfo,!0)},fail:function(){t.callBackResolve(null,!0),e.setStorage({key:"userRefuseTime",data:String((new Date).getTime())})}}):e.getUserInfo({success:function(e){t.callBackResolve(e.userInfo,!0)},fail:function(){t.callBackResolve(null,!0),e.setStorage({key:"userRefuseTime",data:String((new Date).getTime())})}})}};(0,t.page)(a(i,n));
},{isPage:true,isComponent:true,currentFile:'waimai-mt/pages/loginAuth/loginAuth.js'});require("waimai-mt/pages/loginAuth/loginAuth.js");