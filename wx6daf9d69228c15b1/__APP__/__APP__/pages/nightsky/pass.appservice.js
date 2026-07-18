$gwx_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_18 || [];
function gz$gwx_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#0e0c10'])
Z(z[1])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#aa9988'])
Z(z[0])
Z([3,'white'])
Z([1,false])
Z([3,'人造卫星过境'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_18=true;
var x=['./pages/nightsky/pass.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_18_1()
var tSI=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,tSI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/nightsky/pass.wxml'] = [$gwx_XC_18, './pages/nightsky/pass.wxml'];else __wxAppCode__['pages/nightsky/pass.wxml'] = $gwx_XC_18( './pages/nightsky/pass.wxml' );
	;__wxRoute = "pages/nightsky/pass";__wxRouteBegin = true;__wxAppCurrentFile__="pages/nightsky/pass.js";define("pages/nightsky/pass.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=(0,require("../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../65DA30F1E2B8798C03BC58F66E30A2E0.js")),t=require("../../6CE6C273E2B8798C0A80AA74EB9F92E0.js"),e=getApp();Page({data:{modalName:null,time:(new Date).Format("hh:mm"),date:(new Date).Format("yyyy/MM/dd"),showcn:0,locationname:"",label_name:["深空天体","恒星名","星座连线","星座名"],label:[!1,!1,!0,!0,!1]},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},label_change:function(t){var e=this.data.label;e[t.currentTarget.dataset.label]=!e[t.currentTarget.dataset.label],this.setData({label:e}),a.default.set_label(e)},openWebPage:function(a){var t=a.currentTarget.dataset.url;wx.navigateTo({url:t})},onfresh:function(){var t=(new Date).getTime();this.setData({date_time:new Date(t).Format("yyyy/MM/dd hh:mm")}),a.default.set_time(t)},getcontent:function(){var n=new Date(this.data.satInfo.details[10].time);this.setData({date_time:n.Format("yyyy/MM/dd hh:mm"),showcn:0,locationname:e.globalData.locationname,longitude:parseFloat(e.globalData.longitude.toFixed(4)),latitude:parseFloat(e.globalData.latitude.toFixed(4))}),a.default.canvasApp(this.data.longitude,this.data.latitude,new Date(this.data.satInfo.details[10].time).getTime(),this.data.label,this.data.satInfo.details),this.data.satInfo.details.forEach((function(a){a.radms=t.degToDMS(a.radeg/15),a.decdms=t.degToDMS(a.decdeg)})),this.setData({showcn:1,satInfo:this.data.satInfo})},saveImage:function(){wx.createSelectorQuery().select("#planicanvas").fields({node:!0,size:!0}).exec((function(a){var t=a[0].node.toDataURL("image/jpeg",.8);wx.previewImage({urls:[t]})}))},onLoad:function(a){var t=JSON.parse(decodeURIComponent(a.detail));console.log(t),this.setData({satInfo:t,satid:a.satid,satname:decodeURIComponent(a.satname)}),getApp().globalData.latitude=parseFloat(a.lat),getApp().globalData.longitude=parseFloat(a.lon),getApp().globalData.locationname=decodeURIComponent(a.locationname),this.getcontent()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:this.data.satname+"过境信息与星图丨天文通",desc:"查询实时星图，掌握天体动态",path:"/pages/nightsky/pass?detail="+encodeURIComponent(JSON.stringify(this.data.satInfo))+"&lat="+this.data.latitude+"&lon="+this.data.longitude+"&satid="+this.data.satid+"&locationname="+encodeURIComponent(this.data.locationname)+"&satname="+encodeURIComponent(this.data.satname)}}});
},{isPage:true,isComponent:true,currentFile:'pages/nightsky/pass.js'});require("pages/nightsky/pass.js");