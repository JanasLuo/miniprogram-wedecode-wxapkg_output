$gwx8_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_37 || [];
function gz$gwx8_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([1,true])
Z([3,'onCardTouch'])
Z([3,'onNoticeHeightChange'])
Z([3,'onReportPageTouch'])
Z([3,'page-body'])
Z([3,'onAddressChange'])
Z([3,'onDistanceInfoChange'])
Z([[7],[3,'cardTouching']])
Z([3,'map'])
Z([[7],[3,'distanceInfo']])
Z([[7],[3,'endAddress']])
Z([[7],[3,'fastOrderId']])
Z([[7],[3,'headerHeight']])
Z(z[9])
Z([[7],[3,'idleDriverTime']])
Z([[2,'?:'],[[7],[3,'orderInfo']],[[6],[[7],[3,'orderInfo']],[3,'createTime']],[1,0]])
Z([[7],[3,'orderId']])
Z([[7],[3,'orderState']])
Z([[7],[3,'polyline']])
Z([[7],[3,'startAddress']])
Z(z[2])
Z([3,'onCurrLocTap'])
Z([3,'card-container'])
Z(z[18])
Z(z[12])
Z([3,'onCreatedOrder'])
Z([3,'onCardHeightChange'])
Z(z[12])
Z([[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'estimating_1']]])
Z([[2,'>'],[[6],[[7],[3,'qqMapSpIds']],[3,'length']],[1,0]])
Z([[7],[3,'qqMapSpIds']])
Z([3,'onAutoOrderFail'])
Z(z[26])
Z(z[27])
Z(z[10])
Z(z[11])
Z([[7],[3,'orderSourceType']])
Z([[7],[3,'qqMapUserId']])
Z([[7],[3,'saasCode']])
Z([[7],[3,'spId']])
Z(z[20])
Z([[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'pending_201']]])
Z(z[27])
Z(z[11])
Z([[7],[3,'orderInfo']])
Z(z[20])
Z([[12],[[6],[[7],[3,'util']],[3,'showJustCancelCard']],[[5],[[5],[[7],[3,'prevState']]],[[7],[3,'orderState']]]])
Z([3,'onReorder'])
Z(z[11])
Z(z[45])
Z(z[20])
Z([3,'onDriverScoreDone'])
Z(z[27])
Z([3,'onPay'])
Z(z[48])
Z(z[45])
Z([3,'aggredrivingIndex'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_37=true;
var x=['./modules/me/pages/orderdetail/aggredriving/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_37_1()
var oT7=_mz(z,'cmp-navbar',['bind:backTap',0,'float',1],[],e,s,gg)
_(r,oT7)
var lU7=_mz(z,'cmp-follow-notice',['bind:cardTouch',2,'bind:heightChange',1],[],e,s,gg)
_(r,lU7)
var aV7=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var tW7=_mz(z,'cmp-driving-map',['bind:addressChange',6,'bind:distanceInfoChange',1,'cardTouching',2,'class',3,'distanceInfo',4,'endAddress',5,'fastOrderId',6,'headerHeight',7,'id',8,'idleDriverTime',9,'orderCreateTime',10,'orderId',11,'orderState',12,'polyline',13,'startAddress',14],[],e,s,gg)
_(aV7,tW7)
var eX7=_mz(z,'cmp-card-container',['bind:cardTouch',21,'bind:currLocTap',1,'class',2,'orderState',3],[],e,s,gg)
var bY7=_v()
_(eX7,bY7)
if(_oz(z,25,e,s,gg)){bY7.wxVkey=1
var oZ7=_mz(z,'cmp-fastorder-card',['bind:createdOrder',26,'bind:heightChange',1,'fastOrderId',2],[],e,s,gg)
_(bY7,oZ7)
}
else if(_oz(z,29,e,s,gg)){bY7.wxVkey=2
var x17=_mz(z,'cmp-estimate-card',['autoCreateOrder',30,'autoSelectSpIds',1,'bind:autoCreateOrderFail',2,'bind:createdOrder',3,'bind:heightChange',4,'distanceInfo',5,'endAddress',6,'orderSourceType',7,'qqMapUserId',8,'saasCode',9,'spId',10,'startAddress',11],[],e,s,gg)
_(bY7,x17)
}
else if(_oz(z,42,e,s,gg)){bY7.wxVkey=3
var o27=_mz(z,'cmp-pending-card',['bind:heightChange',43,'endAddress',1,'orderInfo',2,'startAddress',3],[],e,s,gg)
_(bY7,o27)
}
else if(_oz(z,47,e,s,gg)){bY7.wxVkey=4
var f37=_mz(z,'cmp-just-cancel-card',['bind:reorder',48,'endAddress',1,'orderInfo',2,'startAddress',3],[],e,s,gg)
_(bY7,f37)
}
else{bY7.wxVkey=5
var c47=_mz(z,'cmp-trip-card',['bind:driverScoreDone',52,'bind:heightChange',1,'bind:pay',2,'bind:reorder',3,'orderInfo',4],[],e,s,gg)
_(bY7,c47)
}
bY7.wxXCkey=1
bY7.wxXCkey=3
bY7.wxXCkey=3
bY7.wxXCkey=3
bY7.wxXCkey=3
bY7.wxXCkey=3
_(aV7,eX7)
_(r,aV7)
var h57=_n('tms-service-pop')
_rz(z,h57,'page',57,e,s,gg)
_(r,h57)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_37";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/index.wxml'] = [$gwx8_XC_37, './modules/me/pages/orderdetail/aggredriving/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/index.wxml'] = $gwx8_XC_37( './modules/me/pages/orderdetail/aggredriving/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/me/pages/orderdetail/aggredriving/index.wxss'] = setCssToHead(["body{height:100%;line-height:1}\n.",[1],"page-body{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:100%;position:relative}\n.",[1],"map{-webkit-flex-grow:1;flex-grow:1;overflow:hidden;width:100%}\n.",[1],"card-container{-webkit-flex-shrink:0;flex-shrink:0;margin-top:",[0,-160],";position:relative;z-index:1}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/me/pages/orderdetail/aggredriving/index.wxss:1:1)",{path:"./modules/me/pages/orderdetail/aggredriving/index.wxss"});
}