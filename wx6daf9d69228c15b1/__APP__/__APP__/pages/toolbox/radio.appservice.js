$gwx_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_35 || [];
function gz$gwx_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#1e1e36'])
Z(z[1])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[0])
Z([3,'white'])
Z([1,false])
Z([3,'流星雨流量监测'])
Z([[8],'imgLoadList',[[7],[3,'imgLoadList']]])
Z([3,'img-loader'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_35=true;
var x=['./pages/toolbox/radio.wxml','../../utils/img-loader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_35_1()
var h5L=e_[x[0]].i
var o6L=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,o6L)
_ai(h5L,x[1],e_,x[0],4,2)
var c7L=_v()
_(r,c7L)
var o8L=_oz(z,11,e,s,gg)
var l9L=_gd(x[0],o8L,e_,d_)
if(l9L){
var a0L=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
c7L.wxXCkey=3
l9L(a0L,a0L,c7L,gg)
gg.f=cur_globalf
}
else _w(o8L,x[0],5,14)
h5L.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/radio.wxml'] = [$gwx_XC_35, './pages/toolbox/radio.wxml'];else __wxAppCode__['pages/toolbox/radio.wxml'] = $gwx_XC_35( './pages/toolbox/radio.wxml' );
	;__wxRoute = "pages/toolbox/radio";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/radio.js";define("pages/toolbox/radio.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();var e=require("../../utils/img-loader.js"),t=require("../../9319FC91E2B8798CF57F94962EAF92E0.js"),a=require("../../40299F71E2B8798C264FF776ED0E92E0.js"),o=require("../../99145C67E2B8798CFF723460C7FC92E0.js");require("../../6CE6C273E2B8798C0A80AA74EB9F92E0.js");Page({data:{contenturl:"",loadtime:"",locationname:"",imgalist:[""],canRefresh:!0},getcontent:function(){var e=this,t=this,a=wx.cloud.database({env:"twt01-e8d668"});a.collection("system");wx.showLoading({title:"图片加载中..."}),wx.cloud.getTempFileURL({fileList:["cloud://twt01-e8d668.7477-twt01-e8d668-1253599544/meteor/meteor.png"],success:function(o){a.collection("system").doc("radio").get().then((function(e){t.setData({meteorshowername:e.data.name})})),console.log(o.fileList);var n=o.fileList[0].tempFileURL+"?"+Math.round((new Date).getTime()/6e4);console.log(n),t.setData({contenturl:n,imgalist:[n]}),e.imgLoader.load(e.data.contenturl,(function(e,t){console.log("图片加载完成",e,t.src,t.width,t.height),wx.hideLoading()}))},fail:console.error})},previewImage:function(e){var t=e.target.dataset.src;this.onShow(),this.imgLoader.load(this.data.imgalist,(function(e,t){console.log("图片加载完成",e,t.src,t.width,t.height),wx.hideLoading()})),wx.previewImage({current:t,urls:this.data.imgalist})},refreshImage:function(){var e=this;0!=e.data.canRefresh?(e.setData({canRefresh:!1}),e.getcontent(),setTimeout((function(){e.setData({canRefresh:!0})}),5e3)):wx.showToast({title:"操作太频繁啦，请等几秒再试试。",icon:"none",duration:2e3})},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},openPast:function(e){var t="/pages/toolbox/zhrpast?name="+e.currentTarget.dataset.name;wx.navigateTo({url:t})},onLoad:function(t){this.imgLoader=new e(this);this.getcontent();var a=new Date;this.setData({loadtime:a.Format("yyyy/MM/dd hh:mm")})},onReady:function(){},onShow:function(){var e=a.DateToJD(new Date((new Date).Format("yyyy/M/d hh:mm:ss"))),n=o.J2000Century(e),i=t.true2000(n),s=parseFloat(180*i.lon/Math.PI)<0?(parseFloat(180*i.lon/Math.PI)+360).toFixed(5):parseFloat(180*i.lon/Math.PI).toFixed(5);this.setData({sollon:s+"°"})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.refreshImage(),wx.stopPullDownRefresh({success:function(e){}})},onReachBottom:function(){},onShareAppMessage:function(){return{title:"流星雨无线电监测丨天文通实时流星雨监测",desc:"实时无线电监测流星雨，观测流星雨的好助手",path:"/pages/toolbox/radio"}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/radio.js'});require("pages/toolbox/radio.js");