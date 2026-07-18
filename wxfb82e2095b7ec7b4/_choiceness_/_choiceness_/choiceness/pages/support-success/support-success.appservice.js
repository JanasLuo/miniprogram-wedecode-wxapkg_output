$gwx1_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_11 || [];
function gz$gwx1_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_11=true;
var x=['./choiceness/pages/support-success/support-success.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['choiceness/pages/support-success/support-success.wxml'] = [$gwx1_XC_11, './choiceness/pages/support-success/support-success.wxml'];else __wxAppCode__['choiceness/pages/support-success/support-success.wxml'] = $gwx1_XC_11( './choiceness/pages/support-success/support-success.wxml' );
	;__wxRoute = "choiceness/pages/support-success/support-success";__wxRouteBegin = true;__wxAppCurrentFile__="choiceness/pages/support-success/support-success.js";define("choiceness/pages/support-success/support-success.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{shopId:"",title:"",img:"",type:"",shareVenuesId:"",shareUserId:""},onLoad:function(e){this.setData({shareVenuesId:e.shareVenuesId?e.shareVenuesId:"",shareUserId:e.shareUserId?e.shareUserId:"",shopId:e.id,title:e.title?e.title:"网球，刚好适合我!",type:e.type,img:e.img?e.img:"http://qiniu.wangqiuban.cn/FuFGIEXRulW80lHgZuY3ZnLej_C_"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(e){var t=this.data.title;return this.data.shareVenuesId||this.data.shareUserId?t="有点特别 | "+this.data.title:3==this.data.type&&(t="特别定制，实惠拼购："+this.data.title),{title:t,path:"/choiceness/pages/support-content/support-content?id=".concat(this.data.shopId,"&shareVenuesId=").concat(this.data.shareVenuesId,"&shareUserId=").concat(this.data.shareUserId),imageUrl:this.data.img}},myEntrance:function(){wx.navigateTo({url:"/choiceness/pages/my-order/my-order?current=tab2"})}});
},{isPage:true,isComponent:true,currentFile:'choiceness/pages/support-success/support-success.js'});require("choiceness/pages/support-success/support-success.js");