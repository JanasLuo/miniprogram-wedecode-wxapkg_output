$gwx58_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_5 || [];
function gz$gwx58_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_5=true;
var x=['./pages/overseas-homepage/user/components/orderCell/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_5_1()
var t7B=_n('view')
_rz(z,t7B,'class',0,e,s,gg)
var b9B=_v()
_(t7B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_v()
_(fCC,hEC)
if(_oz(z,3,oBC,xAC,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(fCC,oFC)
if(_oz(z,4,oBC,xAC,gg)){oFC.wxVkey=1
}
hEC.wxXCkey=1
oFC.wxXCkey=1
return fCC
}
b9B.wxXCkey=2
_2z(z,1,o0B,e,s,gg,b9B,'item','index','index')
var e8B=_v()
_(t7B,e8B)
if(_oz(z,5,e,s,gg)){e8B.wxVkey=1
var cGC=_mz(z,'swiper',['bindchange',6,'class',1,'nextMargin',2,'previousMargin',3],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_mz(z,'view',['catchtap',12,'class',1,'data-tag_lab',2,'data-url',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'data-view_lab',7],[],tKC,aJC,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,20,tKC,aJC,gg)){xOC.wxVkey=1
}
var oPC=_n('view')
_rz(z,oPC,'class',21,tKC,aJC,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,22,tKC,aJC,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,23,tKC,aJC,gg)){cRC.wxVkey=1
}
fQC.wxXCkey=1
cRC.wxXCkey=1
_(oNC,oPC)
xOC.wxXCkey=1
_(eLC,oNC)
return eLC
}
oHC.wxXCkey=2
_2z(z,10,lIC,e,s,gg,oHC,'item','index','index')
_(e8B,cGC)
}
e8B.wxXCkey=1
_(r,t7B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/overseas-homepage/user/components/orderCell/_index.wxml'] = [$gwx58_XC_5, './pages/overseas-homepage/user/components/orderCell/_index.wxml'];else __wxAppCode__['pages/overseas-homepage/user/components/orderCell/_index.wxml'] = $gwx58_XC_5( './pages/overseas-homepage/user/components/orderCell/_index.wxml' );
	;__wxRoute = "pages/overseas-homepage/user/components/orderCell/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/overseas-homepage/user/components/orderCell/_index.js";define("pages/overseas-homepage/user/components/orderCell/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,r,t){return r in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var r=require("../../static/_user"),t=getApp(),a={};t.MovieComponent({properties:{recommendOrders:{type:Array,value:[],observer:"OrdersDataChange"},orderCount:{type:Number,value:0},showCount:{type:Number,value:0},loginStatus:{type:Boolean,value:!1},defaultOrders:{type:Array,value:r.defaultOrders}},data:{defaultValue:r.defaultValue,orderStatus:r.orderStatus,orderType:r.orderType,currentCellIndex:0,arrowClassMap:{1:"arrow-pos-1",2:"arrow-pos-2",3:"arrow-pos-3",4:"arrow-pos-4"}},methods:{OrdersDataChange:function(e,r){var t=this;e&&r&&r.length>e.length&&r.forEach((function(e,r){t.clearOrderCellInterval(r)})),Array.isArray(e)&&e&&e.forEach((function(e,r){e.remainingPayTime>=0&&t.getDynamicTime(r,e.remainingPayTime)}))},getDynamicTime:function(r,t){var n=this,o="recommendOrders["+r+"].expireTime",l="recommendOrders["+r+"].endPay";this.clearOrderCellInterval(r),a[r]=setInterval((function(){if(t>0){var i=n.getExpireTime(t);i&&n.setData(e({},o,i)),t--}else{var u;n.setData((e(u={},o,"00:00"),e(u,l,!0),u)),clearInterval(a[r])}}),1e3)},getExpireTime:function(e){var r=Math.floor(e%60),t=Math.floor(e/60%60);return(t>=10?t:"0"+t)+":"+(r>=10?r:"0"+r)},orderCellChange:function(e){e.detail&&this.setData({currentCellIndex:e.detail.current})},onTapOrderCell:function(e){this.data.recommendOrders&&this.data.recommendOrders.length>0&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.url?this.onTapNavi(e):this.toast("系统异常，请稍后再试")},clearOrderCellInterval:function(e){a[e]&&clearInterval(a[e])}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/overseas-homepage/user/components/orderCell/_index.js'});require("pages/overseas-homepage/user/components/orderCell/_index.js");