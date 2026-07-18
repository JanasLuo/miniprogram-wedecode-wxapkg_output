$gwx33_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_18 || [];
function gz$gwx33_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'campus-wrap'])
Z([3,'completemessage'])
Z([3,'startmessage'])
Z([3,'group-chat__groupCell'])
Z([3,''])
Z(z[4])
Z([3,'15'])
Z([[7],[3,'chatGroupUrl1']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[6])
Z([[7],[3,'chatGroupUrl2']])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_18=true;
var x=['./pages/market/directory/campuswechatgroup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_18_1()
var o8K=_n('view')
_rz(z,o8K,'class',0,e,s,gg)
var x9K=_mz(z,'cell',['bind:completemessage',1,'bind:startmessage',1,'class',2,'contactText',3,'iconUrl',4,'paddingStyle',5,'url',6],[],e,s,gg)
_(o8K,x9K)
var o0K=_mz(z,'cell',['bind:completemessage',8,'bind:startmessage',1,'class',2,'contactText',3,'iconUrl',4,'paddingStyle',5,'url',6],[],e,s,gg)
_(o8K,o0K)
_(r,o8K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/directory/campuswechatgroup/index.wxml'] = [$gwx33_XC_18, './pages/market/directory/campuswechatgroup/index.wxml'];else __wxAppCode__['pages/market/directory/campuswechatgroup/index.wxml'] = $gwx33_XC_18( './pages/market/directory/campuswechatgroup/index.wxml' );
	;__wxRoute = "pages/market/directory/campuswechatgroup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/directory/campuswechatgroup/index.js";define("pages/market/directory/campuswechatgroup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../cwx/cwx.js"),r=require("./../mktCommon/utils"),a=require("../../common/utils.js");(0,t.CPage)({pageId:"10650087444",data:{chatGroupUrl1:"",chatGroupUrl2:""},onReady:function(){var e=this;a.getOpenid((function(){wx.j("UC8"),e.getEntryGroupConf("4cd51a1dea87479e9b566ba01c1f0677","chatGroupUrl1"),e.getEntryGroupConf("01a7ce6aa10e422fb396ba5ca249e94a","chatGroupUrl2")}))},getEntryGroupConf:function(r,n){var c=this;wx.j("HU3");var o={entryId:r,unionId:t.cwx.cwx_mkt.unionid||""};a.fetch("13218","getRegionEntryGroupConf",o).then((function(t){wx.j("1xD"),t&&!t.errcode&&c.setData(e({},n,t.miniQrCode))}))},startmessage:function(){},completemessage:function(){},onShareAppMessage:function(){return{title:(0,r.wxTitleListFunc)()[Math.floor(42*Math.random())],path:'/cwx/component/cwebview/cwebview?data={"url":"https%3A%2F%2Fm.ctrip.com%2Fwebapp%2Fmarket-app%2Fwechat%2Fcampus%3Factivityid%3DMKT_GROUPBUY_1618885265595%26pushcode%3Dcampus"}',imageUrl:"https://images3.c-ctrip.com/marketing/2021/03/campus_h5/wx-share.png"}}});
},{isPage:true,isComponent:true,currentFile:'pages/market/directory/campuswechatgroup/index.js'});require("pages/market/directory/campuswechatgroup/index.js");