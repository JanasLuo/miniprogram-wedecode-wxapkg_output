$gwx33_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_4 || [];
function gz$gwx33_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'navbarData']])
Z([3,'height: 0; display: none;'])
Z([3,'272553'])
Z([3,'mp_task'])
Z([3,'272560'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_4=true;
var x=['./pages/market/directory/duobao/rule.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_4_1()
var o2E=_n('nav-bar')
_rz(z,o2E,'navbarData',0,e,s,gg)
_(r,o2E)
var f3E=_n('view')
_rz(z,f3E,'style',1,e,s,gg)
var c4E=_mz(z,'TaskSignIn',['compid',2,'tempid',1],[],e,s,gg)
_(f3E,c4E)
var h5E=_mz(z,'TaskInvitePlus',['compid',4,'tempid',1],[],e,s,gg)
_(f3E,h5E)
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/directory/duobao/rule.wxml'] = [$gwx33_XC_4, './pages/market/directory/duobao/rule.wxml'];else __wxAppCode__['pages/market/directory/duobao/rule.wxml'] = $gwx33_XC_4( './pages/market/directory/duobao/rule.wxml' );
	;__wxRoute = "pages/market/directory/duobao/rule";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/directory/duobao/rule.js";define("pages/market/directory/duobao/rule.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../cwx/cwx.js"),r=require("./config"),i=require("./model"),n=require("./utils");(0,a.CPage)({pageId:"10650084805",checkPerformance:!0,data:{env:a.__global.env,actId:"fat"==a.__global.env?r.cmsActFat:r.cmsActProd,navbarData:{showCapsule:1,showBack:1,showColor:0,bgTransparent:!0,iconColor:"white",titleColor:"white"},tab:"1",rule:[],guide:[]},onLoad:function(e){wx.hideShareMenu();var t=e.index;this.setData({tab:t}),this.fetchRule()},handleSwitchTab:function(e){wx.j("vOh");var t=e.target.dataset.index;this.setData({tab:t})},fetchRule:function(){var a=this;return t(e().mark((function t(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.j("Maz"),e.next=3,(0,i.fetch)("getActivityConfig",{activityId:a.data.actId});case 3:(r=e.sent)&&0==r.errcode&&a.setData({rule:(0,n.parseJson)(r.activityCustomfields.duobao_rule),guide:r.activityCustomfields.duobao_guide.split(",")});case 5:case"end":return e.stop()}}),t)})))()}});
},{isPage:true,isComponent:true,currentFile:'pages/market/directory/duobao/rule.js'});require("pages/market/directory/duobao/rule.js");