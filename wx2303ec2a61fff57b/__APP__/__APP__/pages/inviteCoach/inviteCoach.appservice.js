$gwx_XC_148=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_148 || [];
function gz$gwx_XC_148_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_148_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_148_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_148_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showInfo']])
Z([3,'posterPopup'])
Z([3,'AuthPopup'])
Z([3,'CustomerPopup'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_148_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_148_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_148=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_148=true;
var x=['./pages/inviteCoach/inviteCoach.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_148_1()
var o0NB=_n('view')
var cAOB=_v()
_(o0NB,cAOB)
if(_oz(z,0,e,s,gg)){cAOB.wxVkey=1
}
var oBOB=_n('PosterPopup')
_rz(z,oBOB,'id',1,e,s,gg)
_(o0NB,oBOB)
var lCOB=_n('AuthPopup')
_rz(z,lCOB,'id',2,e,s,gg)
_(o0NB,lCOB)
var aDOB=_n('CustomerPopup')
_rz(z,aDOB,'id',3,e,s,gg)
_(o0NB,aDOB)
cAOB.wxXCkey=1
_(r,o0NB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_148";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_148();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/inviteCoach/inviteCoach.wxml'] = [$gwx_XC_148, './pages/inviteCoach/inviteCoach.wxml'];else __wxAppCode__['pages/inviteCoach/inviteCoach.wxml'] = $gwx_XC_148( './pages/inviteCoach/inviteCoach.wxml' );
	;__wxRoute = "pages/inviteCoach/inviteCoach";__wxRouteBegin = true;__wxAppCurrentFile__="pages/inviteCoach/inviteCoach.js";define("pages/inviteCoach/inviteCoach.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../request/invite"),e=require("../../config/env").IMG_URL;Page({data:{posterPopup:null,AuthPopup:null,inviteInfo:{},showInfo:!1,IMG_URL:e},onLoad:function(o){if(console.log(o,"optionsoptionsoptions"),o.q){var e=decodeURIComponent(o.q);console.log(this.getQueryString("shareId",e),"前"),this.getQueryString("shareId",e)&&(wx.setStorageSync("shareId",this.getQueryString("shareId",e)),console.log(wx.getStorageSync("shareId"),"后"),this.getShareUserInfo())}},getQueryString:function(o,e){var t=new RegExp("(^|&)"+o+"=([^&]*)(&|$)","i"),n=e.substr(1).match(t);return null!=n?decodeURIComponent(n[2]):null},onReady:function(){this.posterPopup=this.selectComponent("#posterPopup"),this.AuthPopup=this.selectComponent("#AuthPopup"),this.customerPopup=this.selectComponent("#CustomerPopup")},toHome:function(){wx.switchTab({url:"/pages/home/home"})},towebview:function(){wx.getStorageSync("authToken")?wx.navigateTo({url:"/pages/webviewPage/webviewPage"}):wx.showToast({title:"请先登录",icon:"none",success:function(){return setTimeout((function(){return wx.navigateTo({url:"/pages/login/login"})}),1500)}})},showCostomer:function(){this.customerPopup.showPopup()},showPop:function(){wx.getStorageSync("authToken")?this.posterPopup.getDraw2():wx.showToast({title:"请先登录",icon:"none",success:function(){return setTimeout((function(){return wx.navigateTo({url:"/pages/login/login"})}),1500)}})},getShareUserInfo:function(){var e=this,t={ijlShare:{shareId:wx.getStorageSync("shareId")}};o.getShareUserInfo(t).then((function(o){0===o.code&&(e.setData({inviteInfo:o.data}),e.setData({showInfo:!0}))}))},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/inviteCoach/inviteCoach.js'});require("pages/inviteCoach/inviteCoach.js");