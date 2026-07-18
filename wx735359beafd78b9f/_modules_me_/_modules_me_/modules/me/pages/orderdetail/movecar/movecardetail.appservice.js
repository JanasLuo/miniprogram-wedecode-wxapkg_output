$gwx8_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_41 || [];
function gz$gwx8_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([a,[3,'normal-content '],[[7],[3,'deviceClass']]])
Z([[7],[3,'showDelayTip']])
Z([[7],[3,'bookTime']])
Z([3,'orderDetail'])
Z([[6],[[7],[3,'goodChoose']],[3,'id']])
Z([[6],[[7],[3,'goodChoose']],[3,'name']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'isRefundOrder']]]],[[2,'==='],[[6],[[7],[3,'delivery']],[3,'key']],[1,'JD']]],[[7],[3,'isMycar']]])
Z([1,true])
Z([3,'movecar-order'])
Z([3,'21'])
Z([3,'arrow'])
Z([3,'#84b0ff'])
Z([3,'right'])
Z([3,'20rpx'])
Z([3,'2rpx'])
Z([[6],[[7],[3,'status']],[3,'reason']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[6],[[7],[3,'delivery']],[3,'hidden']]]])
Z([[6],[[7],[3,'delivery']],[3,'orderId']])
Z([3,'detail'])
Z([[2,'!'],[[7],[3,'showMore']]])
Z([[2,'!=='],[[6],[[7],[3,'fee']],[3,'couponFee']],[1,'0.00']])
Z([3,'movecarOrder'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_41=true;
var x=['./modules/me/pages/orderdetail/movecar/movecardetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_41_1()
var aJJ=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,2,e,s,gg)){tKJ.wxVkey=1
var oNJ=_mz(z,'comp-delay-tip',['bookTime',3,'from',1,'id',2,'name',3],[],e,s,gg)
_(tKJ,oNJ)
}
else if(_oz(z,7,e,s,gg)){tKJ.wxVkey=2
var xOJ=_mz(z,'custom-official-account',['customUi',8,'page',1,'sendNum',2],[],e,s,gg)
var oPJ=_mz(z,'tms-arrow',['class',11,'color',1,'direction',2,'size',3,'width',4],[],e,s,gg)
_(xOJ,oPJ)
_(tKJ,xOJ)
}
var eLJ=_v()
_(aJJ,eLJ)
if(_oz(z,16,e,s,gg)){eLJ.wxVkey=1
}
var bMJ=_v()
_(aJJ,bMJ)
if(_oz(z,17,e,s,gg)){bMJ.wxVkey=1
var fQJ=_v()
_(bMJ,fQJ)
if(_oz(z,18,e,s,gg)){fQJ.wxVkey=1
}
fQJ.wxXCkey=1
}
var cRJ=_n('view')
_rz(z,cRJ,'class',19,e,s,gg)
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,20,e,s,gg)){hSJ.wxVkey=1
}
else{hSJ.wxVkey=2
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,21,e,s,gg)){oTJ.wxVkey=1
}
oTJ.wxXCkey=1
}
hSJ.wxXCkey=1
_(aJJ,cRJ)
tKJ.wxXCkey=1
tKJ.wxXCkey=3
tKJ.wxXCkey=3
eLJ.wxXCkey=1
bMJ.wxXCkey=1
_(r,aJJ)
var cUJ=_n('tms-service-pop')
_rz(z,cUJ,'page',22,e,s,gg)
_(r,cUJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/movecar/movecardetail.wxml'] = [$gwx8_XC_41, './modules/me/pages/orderdetail/movecar/movecardetail.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/movecar/movecardetail.wxml'] = $gwx8_XC_41( './modules/me/pages/orderdetail/movecar/movecardetail.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/movecar/movecardetail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/movecar/movecardetail.js";define("modules/me/pages/orderdetail/movecar/movecardetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,o=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=(e=require("./entity"))&&e.__esModule?e:{default:e};Page({data:{loading:!0,showDelayTip:!1,showFollowEntry:!0,status:{icon:"",statusText:"",desc:"",reason:""},delivery:{hidden:!0,status:0,company:"",orderId:""},receiver:{name:"",phone:"",addr:""},product:{id:0,oriPrice:"19.90",number:1,name:""},fee:{goodsTotal:"19.90",discount:"19.90",postage:"9.90",total:"9.90",couponFee:"0.00"},goodChoose:{},goodId:-1,payedTime:"",faqUrl:"/modules/me/pages/faq/list?cid=c18",deviceClass:t.default.isIPX()?"ipx":"",orderId:"",isMycar:t.default.isMycar(),showMore:!1},onLoad:function(e){var a=this;wx.showLoading({title:""});var r=new t.default;this.setData({orderId:e.orderId}),r.loadData(e.orderId).then((function(e){a.setData(o(o({},e),{},{loading:!1})),r.getMovecarGoods().then((function(o){var t=o.goods.find((function(o){return o.productId===e.product.id}));a.setData({goodChoose:t,showDelayTip:!0})})),wx.hideLoading()})).catch((function(){wx.showToast({title:"加载失败",icon:"none"})})),r.report({26:"8",27:"8005",38:e.from||"",39:e.orderId,40:"L"})},closeFollowEntry:function(){this.setData({showFollowEntry:!1})},copyDeliveryOrderId:function(){wx.setClipboardData({data:this.data.delivery.orderId})},showMore:function(){this.setData({showMore:!0})},tmsAutoReport:!0,tmsReportEvents:[{name:"closeFollowEntry",type:"catch:tap"},{name:"copyDeliveryOrderId",type:"bind:tap"},{name:"showMore",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/movecar/movecardetail.js'});require("modules/me/pages/orderdetail/movecar/movecardetail.js");