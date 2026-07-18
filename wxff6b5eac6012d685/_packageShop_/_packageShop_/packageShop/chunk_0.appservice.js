$gwx14_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_0 || [];
function gz$gwx14_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_0=true;
var x=['./packageShop/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageShop/pages/index/index.wxml'] = [$gwx14_XC_0, './packageShop/pages/index/index.wxml'];else __wxAppCode__['packageShop/pages/index/index.wxml'] = $gwx14_XC_0( './packageShop/pages/index/index.wxml' );
	;__wxRoute = "packageShop/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="packageShop/pages/index/index.js";define("packageShop/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util");Page({data:{swiperImgs:[]},getBanner:function(){var e=this;a.requestGet(t.globalData.url+"xqwl-competition/api/banner/tourBanner",{tournamentId:"SHOP"},(function(t){e.setData({swiperImgs:t.data.data})}))},getIntegral:function(){a.requestGet(t.globalData.url+"tp-base/api/integral-period-record/buyOtherGoods",{},(function(t){}))},goto:function(t){if(this.data.vipData.plusLevel>0){var e=t.currentTarget.dataset.linkurl,n=t.currentTarget.dataset.linktype,o=t.currentTarget.dataset.title,r=t.currentTarget.dataset.id,i=t.currentTarget.dataset.remarks;"WXAPP"==n&&(o=i,this.getIntegral()),console.log(o,n),a.gotoLink(e,n,o,r)}else wx.showModal({title:"",content:"仅限会员购买，是否开通会员？",complete:function(t){t.cancel,t.confirm&&wx.switchTab({url:"/pages/My/My"})}})},plusInfoInit:function(){var t=this;a.requestGet(getApp().globalData.url+"tp-base/api/profile/getPlusInfo",{},(function(a){console.log("会员信息:",a),a.data.data&&(wx.setStorageSync("vipData",a.data.data),t.setData({vipData:a.data.data}))}))},onLoad:function(t){this.getBanner(),this.plusInfoInit()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'packageShop/pages/index/index.js'});require("packageShop/pages/index/index.js");