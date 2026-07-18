$gwx_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_89 || [];
function gz$gwx_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'toDetail'])
Z([3,'personal-list'])
Z([[7],[3,'item']])
Z([3,'item-main'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'coachImage']])
Z([3,'#B2B1B7'])
Z([3,'arrow'])
Z([3,'14px'])
Z([[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_89=true;
var x=['./pages/activity/buyTenGiveOne/personal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_89_1()
var x5V=_v()
_(r,x5V)
var o6V=function(c8V,f7V,h9V,gg){
var cAW=_mz(z,'view',['bind:tap',2,'class',1,'data-item',2],[],c8V,f7V,gg)
var oBW=_n('view')
_rz(z,oBW,'class',5,c8V,f7V,gg)
var lCW=_mz(z,'oss-image',['mode',6,'url',1],[],c8V,f7V,gg)
_(oBW,lCW)
var aDW=_mz(z,'van-icon',['color',8,'name',1,'size',2],[],c8V,f7V,gg)
_(oBW,aDW)
_(cAW,oBW)
_(h9V,cAW)
return h9V
}
x5V.wxXCkey=4
_2z(z,0,o6V,e,s,gg,x5V,'item','index','index')
var o4V=_v()
_(r,o4V)
if(_oz(z,11,e,s,gg)){o4V.wxVkey=1
}
o4V.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/buyTenGiveOne/personal/index.wxml'] = [$gwx_XC_89, './pages/activity/buyTenGiveOne/personal/index.wxml'];else __wxAppCode__['pages/activity/buyTenGiveOne/personal/index.wxml'] = $gwx_XC_89( './pages/activity/buyTenGiveOne/personal/index.wxml' );
	;__wxRoute = "pages/activity/buyTenGiveOne/personal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/buyTenGiveOne/personal/index.js";define("pages/activity/buyTenGiveOne/personal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("@/request/buyTenGiveOne.js"),e=require("@/config/env").OSS_URL;Page({data:{ossUrl:e,list:[]},onLoad:function(t){this.getList(),wx.hideShareMenu({menus:["shareAppMessage","shareTimeline"]})},getList:function(){var e=this;(0,t.myCoachList)().then((function(t){e.setData({list:t.data||[]})}))},toDetail:function(t){var e=t.currentTarget.dataset.item;wx.navigateTo({url:"/pages/activity/buyTenGiveOne/detail/index?coachId=".concat(e.coachId,"&activityId=").concat(e.activityId)})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.getList(),wx.stopPullDownRefresh()},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/activity/buyTenGiveOne/personal/index.js'});require("pages/activity/buyTenGiveOne/personal/index.js");