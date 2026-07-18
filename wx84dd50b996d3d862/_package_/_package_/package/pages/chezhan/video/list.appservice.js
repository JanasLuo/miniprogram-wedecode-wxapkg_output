$gwx5_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_17 || [];
function gz$gwx5_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'index',[[7],[3,'index']]]],[[8],'selectIndex',[[7],[3,'selectIndex']]]])
Z([3,'tmpl_3'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_17=true;
var x=['./package/pages/chezhan/video/list.wxml','../tmpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_17_1()
var eRD=e_[x[0]].i
_ai(eRD,x[1],e_,x[0],1,2)
var bSD=_v()
_(r,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_v()
_(fWD,hYD)
var oZD=_oz(z,2,oVD,xUD,gg)
var c1D=_gd(x[0],oZD,e_,d_)
if(c1D){
var o2D=_1z(z,1,oVD,xUD,gg) || {}
var cur_globalf=gg.f
hYD.wxXCkey=3
c1D(o2D,o2D,hYD,gg)
gg.f=cur_globalf
}
else _w(oZD,x[0],1,120)
return fWD
}
bSD.wxXCkey=2
_2z(z,0,oTD,e,s,gg,bSD,'item','index','')
eRD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/chezhan/video/list.wxml'] = [$gwx5_XC_17, './package/pages/chezhan/video/list.wxml'];else __wxAppCode__['package/pages/chezhan/video/list.wxml'] = $gwx5_XC_17( './package/pages/chezhan/video/list.wxml' );
	;__wxRoute = "package/pages/chezhan/video/list";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/chezhan/video/list.js";define("package/pages/chezhan/video/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../requests/request"),i=require("../../../../utils/util.js");function o(e,a){e.setData({selectIndex:a,bufferShow:!0}),clearTimeout(t),t=setTimeout((function(){e.setData({bufferShow:!1})}),300)}Page({data:{pageid:"",list:[]},onLoad:function(){getApp().ah_stat().Page.init(),this.getAutoShowVideoList()},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/package/pages/chezhan/video/list"})},getAutoShowVideoList:function(){var t=this,o={data:{pageid:this.data.pageid}};a.getAutoShowVideoList(o).then((function(a){var o=a.result.items,n=!1;0==(o=o.map((function(t,a){return e(e({},t),{},{duration:i.secondToDate(t.duration)})}))).length&&(n=!0),o=t.data.list.concat(o),t.setData({list:o,pageid:a.result.pageId,lowerbusy:n}),wx.stopPullDownRefresh()})).catch((function(e){i.error(e),t.showToast({title:"加载失败"})}))},onReachBottom:function(){this.data.lowerbusy||(this.setData({lowerbusy:!0}),this.getAutoShowVideoList())},tapPlayer:function(t){var e=t.currentTarget.dataset.index,a=this;new Promise((function(t,e){try{var a=wx.getStorageSync("checkWifi");a&&1!==a?e():wx.getNetworkType({success:function(a){var i=a.networkType;"wifi"!==i&&"none"!==i?t():e()},fail:function(){e()}})}catch(t){e()}})).then((function(){wx.showModal({title:"提示",content:"您正在使用非wifi网络，播放将会产生流量费用",success:function(t){t.confirm?(wx.setStorage({key:"checkWifi",data:2}),o(a)):wx.setStorage({key:"checkWifi",data:1})}})})).catch((function(){o(a,e)}))},tapVideo:function(t){this.setData({selectIndex:!1});var e=t.currentTarget.dataset,a=e.id;e.listtype;wx.navigateTo({url:"/detailpackage/pages/original-video/index?objectid=".concat(a)})}});
},{isPage:true,isComponent:true,currentFile:'package/pages/chezhan/video/list.js'});require("package/pages/chezhan/video/list.js");