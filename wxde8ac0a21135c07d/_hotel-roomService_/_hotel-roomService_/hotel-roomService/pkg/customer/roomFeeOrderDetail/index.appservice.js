$gwx34_XC_112=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_112 || [];
function gz$gwx34_XC_112_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_112_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_112_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_112_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'room-fee-order-detail'])
Z([3,'order-base'])
Z([[6],[[7],[3,'orderModel']],[3,'orderStatusReminder']])
Z([3,'order-base-actions'])
Z([[2,'&&'],[[6],[[7],[3,'orderModel']],[3,'refundDetailList']],[[6],[[6],[[7],[3,'orderModel']],[3,'refundDetailList']],[3,'length']]])
Z([[6],[[7],[3,'orderModel']],[3,'isCanDelete']])
Z([[2,'!=='],[[6],[[7],[3,'orderModel']],[3,'orderStatus']],[1,0]])
Z([3,'费用信息'])
Z([3,'content'])
Z([[2,'>'],[[6],[[7],[3,'orderModel']],[3,'roomPrice']],[1,0]])
Z([[2,'+'],[1,'￥'],[[7],[3,'roomPriceYuan']]])
Z([3,'消费'])
Z([3,'#E02020'])
Z([[2,'>'],[[6],[[7],[3,'orderModel']],[3,'depositPrice']],[1,0]])
Z([[2,'+'],[1,'￥'],[[7],[3,'depositPriceYuan']]])
Z([3,'押金'])
Z(z[12])
Z([[6],[[6],[[7],[3,'orderModel']],[3,'poiInfo']],[3,'name']])
Z(z[8])
Z([[6],[[6],[[7],[3,'orderModel']],[3,'poiInfo']],[3,'phone']])
Z([3,'支付信息'])
Z(z[8])
Z([[7],[3,'orderId']])
Z([3,'支付单号'])
Z([[2,'!'],[[7],[3,'inMTApp']]])
Z([[7],[3,'formattedPayTime']])
Z([3,'支付时间'])
Z([3,'order-logo'])
Z([3,'https://p1.meituan.net/travelcube/d6339e07489893f86f772d4a75c42bbb9824.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_112_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_112_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_112=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_112=true;
var x=['./hotel-roomService/pkg/customer/roomFeeOrderDetail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_112_1()
var a4CB=_n('view')
_rz(z,a4CB,'class',0,e,s,gg)
var e6CB=_n('view')
_rz(z,e6CB,'class',1,e,s,gg)
var b7CB=_v()
_(e6CB,b7CB)
if(_oz(z,2,e,s,gg)){b7CB.wxVkey=1
}
var o8CB=_n('view')
_rz(z,o8CB,'class',3,e,s,gg)
var x9CB=_v()
_(o8CB,x9CB)
if(_oz(z,4,e,s,gg)){x9CB.wxVkey=1
}
var o0CB=_v()
_(o8CB,o0CB)
if(_oz(z,5,e,s,gg)){o0CB.wxVkey=1
}
x9CB.wxXCkey=1
o0CB.wxXCkey=1
_(e6CB,o8CB)
b7CB.wxXCkey=1
_(a4CB,e6CB)
var t5CB=_v()
_(a4CB,t5CB)
if(_oz(z,6,e,s,gg)){t5CB.wxVkey=1
var fADB=_n('view')
var cBDB=_n('card')
_rz(z,cBDB,'title',7,e,s,gg)
var hCDB=_n('view')
_rz(z,hCDB,'slot',8,e,s,gg)
var oDDB=_v()
_(hCDB,oDDB)
if(_oz(z,9,e,s,gg)){oDDB.wxVkey=1
var oFDB=_mz(z,'cell',['content',10,'label',1,'schemeColor',2],[],e,s,gg)
_(oDDB,oFDB)
}
var cEDB=_v()
_(hCDB,cEDB)
if(_oz(z,13,e,s,gg)){cEDB.wxVkey=1
var lGDB=_mz(z,'cell',['content',14,'label',1,'schemeColor',2],[],e,s,gg)
_(cEDB,lGDB)
}
oDDB.wxXCkey=1
oDDB.wxXCkey=3
cEDB.wxXCkey=1
cEDB.wxXCkey=3
_(cBDB,hCDB)
_(fADB,cBDB)
var aHDB=_n('card')
_rz(z,aHDB,'title',17,e,s,gg)
var tIDB=_n('view')
_rz(z,tIDB,'slot',18,e,s,gg)
var eJDB=_v()
_(tIDB,eJDB)
if(_oz(z,19,e,s,gg)){eJDB.wxVkey=1
}
eJDB.wxXCkey=1
_(aHDB,tIDB)
_(fADB,aHDB)
var bKDB=_n('card')
_rz(z,bKDB,'title',20,e,s,gg)
var oLDB=_n('view')
_rz(z,oLDB,'slot',21,e,s,gg)
var xMDB=_mz(z,'cell',['content',22,'label',1],[],e,s,gg)
var oNDB=_v()
_(xMDB,oNDB)
if(_oz(z,24,e,s,gg)){oNDB.wxVkey=1
}
oNDB.wxXCkey=1
_(oLDB,xMDB)
var fODB=_mz(z,'cell',['content',25,'label',1],[],e,s,gg)
_(oLDB,fODB)
_(bKDB,oLDB)
_(fADB,bKDB)
_(t5CB,fADB)
}
var cPDB=_mz(z,'image',['class',27,'src',1],[],e,s,gg)
_(a4CB,cPDB)
t5CB.wxXCkey=1
t5CB.wxXCkey=3
_(r,a4CB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_112";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_112();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomFeeOrderDetail/index.wxml'] = [$gwx34_XC_112, './hotel-roomService/pkg/customer/roomFeeOrderDetail/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomFeeOrderDetail/index.wxml'] = $gwx34_XC_112( './hotel-roomService/pkg/customer/roomFeeOrderDetail/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomFeeOrderDetail/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomFeeOrderDetail/index.js";define("hotel-roomService/pkg/customer/roomFeeOrderDetail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,r=require("../../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js"),i=require("dist/roomfeeorderdetail-page-core.esm-bundler.js"),s=require("../../../InitHooksConfig");require("../../../utils/appUtils"),require("../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js");var n=(0,i.RoomFeeOrderDetailConfig)((0,s.getInitHooksConfig)());(0,r.monitorPage)(n,e);
},{isPage:true,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomFeeOrderDetail/index.js'});require("hotel-roomService/pkg/customer/roomFeeOrderDetail/index.js");