$gwx6_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_15 || [];
function gz$gwx6_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_15=true;
var x=['./MyMatch/pages/pointmatch/pointmatch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_15_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['MyMatch/pages/pointmatch/pointmatch.wxml'] = [$gwx6_XC_15, './MyMatch/pages/pointmatch/pointmatch.wxml'];else __wxAppCode__['MyMatch/pages/pointmatch/pointmatch.wxml'] = $gwx6_XC_15( './MyMatch/pages/pointmatch/pointmatch.wxml' );
	;__wxRoute = "MyMatch/pages/pointmatch/pointmatch";__wxRouteBegin = true;__wxAppCurrentFile__="MyMatch/pages/pointmatch/pointmatch.js";define("MyMatch/pages/pointmatch/pointmatch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),n=require("../../../utils/util"),e=function(e,o,a){console.log("执行itemChangLoad"),n.requestGet(t.globalData.url+"xqwl-competition/api/tourpartnerpoint/tourPartnerPoint/list",{vendorId:o,pointYear:e.data.year,pointItem:a},(function(t){e.setData({pointData:t.data.data?t.data.data:[]})}),(function(t){console.error("加载失败"+t.errMsg)}),"正在加载...",!1)};Page({data:{itemInfos:[],itemModes:[],groupMatches:[],teams:[],tournamentId:"",year:"",toView:"inToView1"},onLoad:function(t){var n=this,e=decodeURIComponent(t.pointItems),o=decodeURIComponent(t.pointColumns);wx.getSystemInfo({success:function(t){n.setData({windowHeight:t.windowHeight})}});var a=n.data.windowHeight-110,i=e?e.split(","):[],r=(o=o?o.split(","):[],Date.parse(new Date)),s=new Date(r).getFullYear();n.setData({options:t,partnerId:t.partnerId,pointItems:i,pointColumns:o,currentPointItem:i&&i.length>0?i[0]:"",year:s,tbodyHeight:a.toFixed(0)})},bindTime:function(t){this.setData({year:t.detail.value}),e(this,this.data.partnerId,this.data.currentPointItem)},itemTap:function(t){var n=t.currentTarget.dataset.itemName;this.data.currentPointItem!=n&&(this.setData({currentPointItem:n}),e(this,this.data.partnerId,this.data.currentPointItem))},scrollToViewFn:function(t){this.setData({toView:t})},bindtouchmove:function(t){console.log(t)},onReady:function(){},onShow:function(){e(this,this.data.partnerId,this.data.currentPointItem)},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"积分排名",path:"/MyMatch/pages/pointmatch/pointmatch?partnerId="+this.data.partnerId+"&pointItems="+this.data.options.pointItems+"&pointColumns="+this.data.options.pointColumns}}});
},{isPage:true,isComponent:true,currentFile:'MyMatch/pages/pointmatch/pointmatch.js'});require("MyMatch/pages/pointmatch/pointmatch.js");