$gwx16_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_52 || [];
function gz$gwx16_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'cards']],[[6],[[7],[3,'cards']],[3,'length']]])
Z([[7],[3,'cards']])
Z([[7],[3,'index']])
Z([3,'selectAndBack'])
Z([3,'selectCard'])
Z([[6],[[7],[3,'item']],[3,'cipher']])
Z([[7],[3,'item']])
Z([[7],[3,'selected']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_52=true;
var x=['./mt/pages/order/vouchers.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_52_1()
var oR8=_v()
_(r,oR8)
if(_oz(z,0,e,s,gg)){oR8.wxVkey=1
var xS8=_v()
_(oR8,xS8)
var oT8=function(cV8,fU8,hW8,gg){
var cY8=_mz(z,'voucher',['bind:selectAndBack',3,'bindtap',1,'data-code',2,'item',3,'selected',4],[],cV8,fU8,gg)
_(hW8,cY8)
return hW8
}
xS8.wxXCkey=4
_2z(z,1,oT8,e,s,gg,xS8,'item','index','{{index}}')
}
else{oR8.wxVkey=2
}
oR8.wxXCkey=1
oR8.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/order/vouchers.wxml'] = [$gwx16_XC_52, './mt/pages/order/vouchers.wxml'];else __wxAppCode__['mt/pages/order/vouchers.wxml'] = $gwx16_XC_52( './mt/pages/order/vouchers.wxml' );
	;__wxRoute = "mt/pages/order/vouchers";__wxRouteBegin = true;__wxAppCurrentFile__="mt/pages/order/vouchers.js";define("mt/pages/order/vouchers.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("./order.api.js"),o=getApp();t({data:{selected:0,cards:[]},selectCard:function(e){var t=e.currentTarget.dataset.code;t==this.data.selected?(delete o.globalData.voucherscode,this.setData({selected:0})):(this.setData({selected:t}),o.globalData.voucherscode=t)},tapback:function(){this.back()},back:function(t){var a=t||this.data.selected;a?o.globalData.voucherscode=a:delete o.globalData.voucherscode,e.navigateBack()},selectAndBack:function(e){var t=e.detail.code;this.back(t)},onLoad:function(t){var o=this;try{var c=e.getSystemInfoSync();/iPhone X/i.test(c.model)&&this.setData({isIpx:!0})}catch(e){console.error(e)}switch(t.type){case"1":this.getvouchers=a.getvouchers;break;case"2":this.getvouchers=a.getYuleCoupon;break;default:this.getvouchers=a.getYuleCoupon}this.setData({selected:t.code||0}),this.getvouchers({dealId:t.id,price:t.price,quantity:t.quantity,cityid:t.ci,offlinechannel:t.offlinechannel}).then((function(a){return a&&(a=a.filter((function(e){return e.canUse}))).length>0&&(o.setData({cards:a}),console.log("抵用券",a),"2"===t.type&&e.setStorage({key:"couponList",data:a,success:function(){console.log("setStorage success")},fail:function(){console.log("setStorage fail")}})),null}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}});
},{isPage:true,isComponent:true,currentFile:'mt/pages/order/vouchers.js'});require("mt/pages/order/vouchers.js");