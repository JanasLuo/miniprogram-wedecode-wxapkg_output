$gwx5_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_27 || [];
function gz$gwx5_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']]])
Z([1,true])
Z([3,'热门车主话题'])
Z([[7],[3,'loadingPageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_27=true;
var x=['./package/pages/hot-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_27_1()
var oDE=_n('view')
_rz(z,oDE,'class',0,e,s,gg)
var cEE=_mz(z,'app-navigation',['back',1,'title',1],[],e,s,gg)
_(oDE,cEE)
var oFE=_n('app-load-more')
_rz(z,oFE,'loadEnd',3,e,s,gg)
_(oDE,oFE)
_(r,oDE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/hot-topic/index.wxml'] = [$gwx5_XC_27, './package/pages/hot-topic/index.wxml'];else __wxAppCode__['package/pages/hot-topic/index.wxml'] = $gwx5_XC_27( './package/pages/hot-topic/index.wxml' );
	;__wxRoute = "package/pages/hot-topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/hot-topic/index.js";define("package/pages/hot-topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../requests/request"),a=require("../../../utils/util");Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,pageIndex:1,pageCount:1,list:[],loadingPageEnd:!1},onLoad:function(t){t=a.handleParameters(t),getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_nearby_topics_pv"),this.getTopicList()},onReachBottom:function(t){this.data.loadingPageEnd||this.data.loading||(this.data.pageIndex=this.data.pageIndex+1,this.data.loading=!0,this.getTopicList())},getTopicList:function(){var e=this;t.getAppTopicList({data:{_appid:"app",pageSize:10,pageIndex:this.data.pageIndex}}).then((function(t){if(e.data.loading=!1,0==t.returncode){var i=t.result.list||[];i.forEach((function(t){t.pvCount=a.handelViewCount(t.pvCount),t.publishCount=a.handelViewCount(t.publishCount)})),i=e.data.list.concat(i),e.setData({list:i,pageCount:t.result.pageCount,loadingPageEnd:t.result.pageCount<=e.data.pageIndex})}}))},itemTap:function(t){var a=t.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","hot_carowner_topic_item_click",{id:a}),wx.navigateTo({url:"/package/pages/topic-aggregation/index?id=".concat(a)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/hot-topic/index.js'});require("package/pages/hot-topic/index.js");