$gwx45_XC_214=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_214 || [];
function gz$gwx45_XC_214_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_214_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_214_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_214_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_214_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_214_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_214=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_214=true;
var x=['./youxuan-sub-2/subPackages/userInfo/pages/edit/index.wxml','../../../../ea03.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_214_1()
var cFTC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
cFTC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_214";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_214();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/subPackages/userInfo/pages/edit/index.wxml'] = [$gwx45_XC_214, './youxuan-sub-2/subPackages/userInfo/pages/edit/index.wxml'];else __wxAppCode__['youxuan-sub-2/subPackages/userInfo/pages/edit/index.wxml'] = $gwx45_XC_214( './youxuan-sub-2/subPackages/userInfo/pages/edit/index.wxml' );
	;__wxRoute = "youxuan-sub-2/subPackages/userInfo/pages/edit/index";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/subPackages/userInfo/pages/edit/index.js";define("youxuan-sub-2/subPackages/userInfo/pages/edit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_api.js").qw.getApp,a=e().yx_req("./7ad3.js"),r=e().yx_req("./1838.js"),t=r(e().yx_req("./9af8.js")),n=e().yx_req("./2ed2.js"),s=require("../../../../b216.js"),u=r(require("../../../../ea03.js")),i=e(),o=i.$event,d=o.CONTANTS.UPDATE_USER_NAME_SUCCESS;(0,u.default)({data:{disabled:!0,userName:""},onLoad:function(e){var a=e.userName,r=void 0===a?"":a,t=!r;this.setData({userName:decodeURIComponent(r),disabled:t})},onShow:function(){i.$lxLog.pv("c_youxuan_omm8rrmd")},clearUserName:function(){this.setData({userName:"",disabled:!0})},handleInput:function(e){var a,r=e.detail.value;a=!r,this.setData({userName:r,disabled:a})},handleSubmit:function(){var e=this;return(0,t.default)(a.mark((function r(){var t,u,c,m,l,f,p,v;return a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(i.$lxLog.mc("b_youxuan_zfe2m71o_mc"),t=e.data,u=t.disabled,c=t.userName,!u){a.next=4;break}return a.abrupt("return",-1);case 4:return m={username:c},a.prev=5,a.next=8,(0,s.updateUserInfo)(m);case 8:l=a.sent,f=l.username,p=void 0===f?"":f,(0,s.updateMTUserInfo)({username:p}),o.emit(d,p),i.$router.goto(-1),a.next=20;break;case 15:a.prev=15,a.t0=a.catch(5),(v=a.t0.tip)&&i.page().toast(v),n.log.warn("更新用户名失败",JSON.stringify(a.t0));case 20:case"end":return a.stop()}}),r,null,[[5,15]])})))()}});
},{isPage:true,isComponent:true,currentFile:'youxuan-sub-2/subPackages/userInfo/pages/edit/index.js'});require("youxuan-sub-2/subPackages/userInfo/pages/edit/index.js");