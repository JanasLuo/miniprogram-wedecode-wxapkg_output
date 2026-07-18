$gwx_XC_159=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_159 || [];
function gz$gwx_XC_159_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_159_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_159_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_159_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'active']])
Z([3,'onChange'])
Z([3,'18'])
Z([3,'#1A1B1D'])
Z([3,'#616568'])
Z([[7],[3,'changList']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'thirdlyCategoriesName']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_159_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_159_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_159=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_159=true;
var x=['./pages/rankCoach/rankCoach.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_159_1()
var l9RB=_mz(z,'van-tabs',['swipeable',-1,'active',0,'bind:change',1,'lineWidth',1,'titleActiveColor',2,'titleInactiveColor',3],[],e,s,gg)
var a0RB=_v()
_(l9RB,a0RB)
var tASB=function(bCSB,eBSB,oDSB,gg){
var oFSB=_n('van-tab')
_rz(z,oFSB,'title',7,bCSB,eBSB,gg)
_(oDSB,oFSB)
return oDSB
}
a0RB.wxXCkey=4
_2z(z,5,tASB,e,s,gg,a0RB,'item','index','index')
_(r,l9RB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_159";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_159();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/rankCoach/rankCoach.wxml'] = [$gwx_XC_159, './pages/rankCoach/rankCoach.wxml'];else __wxAppCode__['pages/rankCoach/rankCoach.wxml'] = $gwx_XC_159( './pages/rankCoach/rankCoach.wxml' );
	;__wxRoute = "pages/rankCoach/rankCoach";__wxRouteBegin = true;__wxAppCurrentFile__="pages/rankCoach/rankCoach.js";define("pages/rankCoach/rankCoach.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../request/home"),e=require("../../request/coach-server"),a=require("../../config/env").IMG_URL;Page({data:{active:0,hotCoachList:[],selectId:"",changList:[],barTop:0,barHeight:0,placeHolderHeight:0},onLoad:function(t){console.log(t,"options"),t.active&&this.setData({active:Number(t.active)}),t.selectId&&this.setData({selectId:Number(t.selectId)}),this.getHotCoach(),this.getHotCoachRankList();var e=wx.getSystemInfoSync().statusBarHeight,a=wx.getMenuButtonBoundingClientRect(),i=a.height+2*(a.top-e);this.setData({barHeight:i,barTop:e,placeHolderHeight:i+e})},toCoachDes:function(t){wx.navigateTo({url:"/pages/coach/details/details?id="+t.currentTarget.dataset.id})},backLast:function(){wx.navigateBack({delta:1})},onChange:function(t){var e=this.data.changList.filter((function(e){return e.thirdlyCategoriesName==t.detail.title}));this.setData({selectId:e[0].thirdlyCategoriesId}),this.setData({hotCoachList:[]}),this.getHotCoach()},getHotCoachRankList:function(){var t=this;e.getHotcoachRank({}).then((function(e){0===e.code&&t.setData({changList:e.data})}))},getHotCoach:function(){var e=this,a={thirdlyCategoriesId:this.data.selectId,city:wx.getStorageSync("SELECTED_CITY_KEY").adcode};t.getHotCoachList(a).then((function(t){0===t.code&&(t.data.forEach((function(t){t.headImg=e.imgUrl(t.coachImages)})),e.setData({hotCoachList:t.data}))}))},imgUrl:function(t){var e="";if("string"==typeof t&&""!==t)if(t.includes("["))e=a+JSON.parse(t)[0];else{var i=t.split(",");e=a+i[0]}else e=t instanceof Array&&t.length>0?a+t[0]:"";return e},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/rankCoach/rankCoach.js'});require("pages/rankCoach/rankCoach.js");