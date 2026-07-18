$gwx_XC_129=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_129 || [];
function gz$gwx_XC_129_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_129_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_129_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_129_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'user-order'])
Z([[7],[3,'defaultOrders']])
Z([3,'index'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'orderCount']],[1,0]],[[2,'==='],[[7],[3,'index']],[1,0]]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'showCount']],[1,0]],[[2,'==='],[[7],[3,'index']],[1,1]]])
Z([[2,'>'],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,0]])
Z([3,'orderCellChange'])
Z([3,'order-cell'])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'==='],[[7],[3,'currentCellIndex']],[1,0]],[[2,'!=='],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,1]]],[[2,'!=='],[[2,'+'],[[7],[3,'currentCellIndex']],[1,1]],[[6],[[7],[3,'recommendOrders']],[3,'length']]]],[1,'46rpx'],[1,'20rpx']])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,1]],[[2,'==='],[[2,'+'],[[7],[3,'currentCellIndex']],[1,1]],[[6],[[7],[3,'recommendOrders']],[3,'length']]]],[1,'30rpx'],[[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'currentCellIndex']],[1,0]],[[2,'==='],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,1]]],[1,'4rpx'],[1,'0']]])
Z([[7],[3,'recommendOrders']])
Z(z[2])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'endPay']],[1,''],[1,'onTapOrderCell']])
Z([3,'order-cell-item flex flex-middle scroll-view-stats'])
Z([[9],[[9],[[9],[[8],'order_id',[[6],[[7],[3,'item']],[3,'orderId']]],[[8],'order_st',[[6],[[7],[3,'item']],[3,'order_st']]]],[[8],'type',[[6],[[7],[3,'item']],[3,'orderType']]]],[[8],'index',[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'item']],[3,'endPay']]],[[6],[[6],[[7],[3,'item']],[3,'actionButton']],[3,'actionUrl']]])
Z([3,'b_movie_smaqfvxl_mc'])
Z(z[14])
Z([3,'b_movie_smaqfvxl_mv'])
Z(z[14])
Z([[6],[[7],[3,'item']],[3,'entranceType']])
Z([a,[3,'order-item-content flex flex-column '],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'currentCellIndex']],[1,0]],[[2,'==='],[[6],[[7],[3,'recommendOrders']],[3,'length']],[1,1]]],[1,'first-item-content']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'orderStatus']],[3,'completed']]])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'remainingPayTime']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_129_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_129_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_129=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_129=true;
var x=['./pages/user/components/orderCell/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_129_1()
var hATB=_n('view')
_rz(z,hATB,'class',0,e,s,gg)
var cCTB=_v()
_(hATB,cCTB)
var oDTB=function(aFTB,lETB,tGTB,gg){
var bITB=_v()
_(tGTB,bITB)
if(_oz(z,3,aFTB,lETB,gg)){bITB.wxVkey=1
}
var oJTB=_v()
_(tGTB,oJTB)
if(_oz(z,4,aFTB,lETB,gg)){oJTB.wxVkey=1
}
bITB.wxXCkey=1
oJTB.wxXCkey=1
return tGTB
}
cCTB.wxXCkey=2
_2z(z,1,oDTB,e,s,gg,cCTB,'item','index','index')
var oBTB=_v()
_(hATB,oBTB)
if(_oz(z,5,e,s,gg)){oBTB.wxVkey=1
var xKTB=_mz(z,'swiper',['bindchange',6,'class',1,'nextMargin',2,'previousMargin',3],[],e,s,gg)
var oLTB=_v()
_(xKTB,oLTB)
var fMTB=function(hOTB,cNTB,oPTB,gg){
var oRTB=_mz(z,'view',['catchtap',12,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_lab',7],[],hOTB,cNTB,gg)
var lSTB=_v()
_(oRTB,lSTB)
if(_oz(z,20,hOTB,cNTB,gg)){lSTB.wxVkey=1
}
var aTTB=_n('view')
_rz(z,aTTB,'class',21,hOTB,cNTB,gg)
var tUTB=_v()
_(aTTB,tUTB)
if(_oz(z,22,hOTB,cNTB,gg)){tUTB.wxVkey=1
}
var eVTB=_v()
_(aTTB,eVTB)
if(_oz(z,23,hOTB,cNTB,gg)){eVTB.wxVkey=1
}
tUTB.wxXCkey=1
eVTB.wxXCkey=1
_(oRTB,aTTB)
lSTB.wxXCkey=1
_(oPTB,oRTB)
return oPTB
}
oLTB.wxXCkey=2
_2z(z,10,fMTB,e,s,gg,oLTB,'item','index','index')
_(oBTB,xKTB)
}
oBTB.wxXCkey=1
_(r,hATB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_129";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_129();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/user/components/orderCell/_index.wxml'] = [$gwx_XC_129, './pages/user/components/orderCell/_index.wxml'];else __wxAppCode__['pages/user/components/orderCell/_index.wxml'] = $gwx_XC_129( './pages/user/components/orderCell/_index.wxml' );
	;__wxRoute = "pages/user/components/orderCell/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/user/components/orderCell/_index.js";define("pages/user/components/orderCell/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,r,t){return r in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var r=require("../../static/_user"),t=getApp(),a={};t.MovieComponent({properties:{recommendOrders:{type:Array,value:[],observer:"OrdersDataChange"},orderCount:{type:Number,value:0},showCount:{type:Number,value:0},loginStatus:{type:Boolean,value:!1},defaultOrders:{type:Array,value:r.defaultOrders}},data:{defaultValue:r.defaultValue,orderStatus:r.orderStatus,orderType:r.orderType,currentCellIndex:0,arrowClassMap:{1:"arrow-pos-1",2:"arrow-pos-2",3:"arrow-pos-3",4:"arrow-pos-4"}},methods:{OrdersDataChange:function(e,r){var t=this;e&&r&&r.length>e.length&&r.forEach((function(e,r){t.clearOrderCellInterval(r)})),Array.isArray(e)&&e&&e.forEach((function(e,r){e.remainingPayTime>=0&&t.getDynamicTime(r,e.remainingPayTime)}))},getDynamicTime:function(r,t){var n=this,o="recommendOrders["+r+"].expireTime",l="recommendOrders["+r+"].endPay";this.clearOrderCellInterval(r),a[r]=setInterval((function(){if(t>0){var i=n.getExpireTime(t);i&&n.setData(e({},o,i)),t--}else{var u;n.setData((e(u={},o,"00:00"),e(u,l,!0),u)),clearInterval(a[r])}}),1e3)},getExpireTime:function(e){var r=Math.floor(e%60),t=Math.floor(e/60%60);return(t>=10?t:"0"+t)+":"+(r>=10?r:"0"+r)},orderCellChange:function(e){e.detail&&this.setData({currentCellIndex:e.detail.current})},onTapOrderCell:function(e){this.data.recommendOrders&&this.data.recommendOrders.length>0&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.url?this.onTapNavi(e):this.toast("系统异常，请稍后再试")},clearOrderCellInterval:function(e){a[e]&&clearInterval(a[e])}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/user/components/orderCell/_index.js'});require("pages/user/components/orderCell/_index.js");