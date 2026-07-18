$gwx3_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_13 || [];
function gz$gwx3_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'text margin25'])
Z([[2,'!=='],[[6],[[7],[3,'detail']],[3,'keshi']],[1,null]])
Z([[2,'!=='],[[6],[[7],[3,'detail']],[3,'weeks_num']],[1,null]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_13=true;
var x=['./train/pages/orderDetails/orderDetails.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_13_1()
var cJD=_n('view')
_rz(z,cJD,'class',0,e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,1,e,s,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,2,e,s,gg)){oLD.wxVkey=1
}
hKD.wxXCkey=1
oLD.wxXCkey=1
_(r,cJD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/orderDetails/orderDetails.wxml'] = [$gwx3_XC_13, './train/pages/orderDetails/orderDetails.wxml'];else __wxAppCode__['train/pages/orderDetails/orderDetails.wxml'] = $gwx3_XC_13( './train/pages/orderDetails/orderDetails.wxml' );
	;__wxRoute = "train/pages/orderDetails/orderDetails";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/orderDetails/orderDetails.js";define("train/pages/orderDetails/orderDetails.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp(),a=require("../../../utils/util3.js");Page({data:{detail:"",teacherid:""},onLoad:function(t){this.load_detail(t.id)},load_detail:function(e){var i=this;a.request({url:"entry/wxapp/pxb_detail",data:{wxapp_uniacid:t.siteInfo3.uniacid,wxapp_version:t.siteInfo3.version,id:e},success:function(t){i.setData({detail:t.data.data.detail,teacherid:t.data.data.detail.teacherid})}})},signSure:function(e){a.request({url:"entry/wxapp/addtoorder",data:{wxapp_uniacid:t.siteInfo3.uniacid,wxapp_version:t.siteInfo3.version,id:e.currentTarget.dataset.id},success:function(t){1===t.data.errno?wx.showToast({title:"报名失败",icon:"none",duration:2e3}):0===t.data.errno&&(0==Number(t.data.data.price)?(wx.showToast({title:"报名成功",icon:"none",duration:1e3}),setTimeout((function(){wx.navigateBack({delta:1})}),1e3)):(wx.showToast({title:"报名成功,即将前往我的订单进行支付",icon:"none",duration:1e3}),setTimeout((function(){wx.navigateTo({url:"../../../myTraining/pages/registrationOrder/registrationOrder?id="+t.data.data.orderid})}),1e3)))}})}});
},{isPage:true,isComponent:true,currentFile:'train/pages/orderDetails/orderDetails.js'});require("train/pages/orderDetails/orderDetails.js");