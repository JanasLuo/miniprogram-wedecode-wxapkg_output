$gwx_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_38 || [];
function gz$gwx_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#2B2B47'])
Z(z[1])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[0])
Z([3,'white'])
Z([1,false])
Z([3,'实时太阳图像'])
Z([[8],'imgLoadList',[[7],[3,'imgLoadList']]])
Z([3,'img-loader'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_38=true;
var x=['./pages/toolbox/sunlive.wxml','../../utils/img-loader.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_38_1()
var oFM=e_[x[0]].i
var fGM=_mz(z,'navBar',['back',0,'background',1,'backgroundColorTop',1,'bindback',2,'bindhome',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(r,fGM)
_ai(oFM,x[1],e_,x[0],4,2)
var cHM=_v()
_(r,cHM)
var hIM=_oz(z,11,e,s,gg)
var oJM=_gd(x[0],hIM,e_,d_)
if(oJM){
var cKM=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
cHM.wxXCkey=3
oJM(cKM,cKM,cHM,gg)
gg.f=cur_globalf
}
else _w(hIM,x[0],5,14)
oFM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/sunlive.wxml'] = [$gwx_XC_38, './pages/toolbox/sunlive.wxml'];else __wxAppCode__['pages/toolbox/sunlive.wxml'] = $gwx_XC_38( './pages/toolbox/sunlive.wxml' );
	;__wxRoute = "pages/toolbox/sunlive";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/sunlive.js";define("pages/toolbox/sunlive.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";getApp();var t=require("../../utils/img-loader.js");Page({data:{contenturl:"",loadtime:"",locationname:"",imgalist:[""],sunname:["HMI 彩色","Hα","AIA 171 Å & HMIB","SOHO C2","SOHO C3","AIA 304 Å, 211 Å, 171 Å","HMI 磁强图","AIA 193 Å"],sunclass_big:["latest_1024_HMIIC","SEVP_NSMC_SOHA_NCSW_ESWE_AGLB_LNO_P9_","f_HMImag_171_1024","c2/1024","c3/1024","f_304_211_171_1024","latest_1024_HMIB","latest_1024_0193"],sunclass_small:["latest_512_HMIIC","SEVP_NSMC_SOHA_NCSW_ESWE_AGLB_LNO_P9_","f_HMImag_171_512","c2/512","c3/1024","f_304_211_171_512","latest_512_HMIB","latest_512_0193"],TabCur:0,scrollLeft:0,canRefresh:!0},tabSelect:function(t){this.setData({TabCur:t.currentTarget.dataset.id,scrollLeft:60*(t.currentTarget.dataset.id-1)}),wx.showLoading({title:"玩命加载中...",mask:!0}),this.getcontent()},getcontent:function(){if(wx.showLoading({title:"图片加载中..."}),3==this.data.TabCur||4==this.data.TabCur)var t="https://sohowww.nascom.nasa.gov/data/realtime/"+this.data.sunclass_small[this.data.TabCur]+"/latest.jpg?"+Math.round((new Date).getTime()/3e5),a="https://sohowww.nascom.nasa.gov/data/realtime/"+this.data.sunclass_big[this.data.TabCur]+"/latest.jpg?"+Math.round((new Date).getTime()/3e5);else if(1==this.data.TabCur)a=t="http://img.nsmc.org.cn/spaceimg/"+this.data.sunclass_small[this.data.TabCur]+"YYYYMMDDTTmm00000.JPG?"+Math.round((new Date).getTime()/3e5);else t="https://sdo.gsfc.nasa.gov/assets/img/latest/"+this.data.sunclass_small[this.data.TabCur]+".jpg?"+Math.round((new Date).getTime()/3e5),a="https://sdo.gsfc.nasa.gov/assets/img/latest/"+this.data.sunclass_big[this.data.TabCur]+".jpg?"+Math.round((new Date).getTime()/3e5);this.setData({contenturl:t,imgalist:[a]}),this.imgLoader.load(this.data.contenturl,(function(t,a){console.log("图片加载完成",t,a.src,a.width,a.height),wx.hideLoading()}))},previewImage:function(t){var a=t.target.dataset.src;this.onShow(),this.imgLoader.load(this.data.imgalist,(function(t,a){console.log("图片加载完成",t,a.src,a.width,a.height),wx.hideLoading()})),wx.previewImage({current:a,urls:this.data.imgalist})},refreshImage:function(){var t=this;0!=t.data.canRefresh?(t.setData({canRefresh:!1}),t.getcontent(),setTimeout((function(){t.setData({canRefresh:!0})}),5e3)):wx.showToast({title:"操作太频繁啦，请等几秒再试试。",icon:"none",duration:2e3})},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},onLoad:function(a){this.imgLoader=new t(this);this.getcontent();var e=new Date;this.setData({loadtime:e.Format("yyyy/MM/dd hh:mm")})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.refreshImage(),wx.stopPullDownRefresh({success:function(t){}})},onReachBottom:function(){},onShareAppMessage:function(){return{title:"此刻太阳丨天文通实时太阳图像",desc:"查询实时太阳图像，拍摄太阳的好助手",path:"/pages/toolbox/sunlive",imageUrl:this.data.contenturl}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/sunlive.js'});require("pages/toolbox/sunlive.js");