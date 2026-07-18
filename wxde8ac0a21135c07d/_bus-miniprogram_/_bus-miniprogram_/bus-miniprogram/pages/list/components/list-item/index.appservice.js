$gwx72_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_46 || [];
function gz$gwx72_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'_busList']])
Z([3,'mtScheduleNo'])
Z([3,'clickItem'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'+'],[1,'schedule-'],[[6],[[7],[3,'item']],[3,'mtScheduleNo']]])
Z([3,'position: relative;'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'FILTER-AND-RECOMMEND']])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'FOLD-INACTIVE-SCHEDULES']])
Z([3,'scheduleFoldChanged'])
Z([[7],[3,'isScheduleFold']])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'TICKET-RESERVE']])
Z([3,'reserve'])
Z(z[5])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'BOTTOM-LOGO']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'NORMAL']])
Z([3,'list-item'])
Z([3,'busListItem'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'displayStatus']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'isOrderHistory']],[1,true]]])
Z([3,'margin: 0 8rpx; background: #fff; border-radius: 12px;'])
Z([3,'setActiveScheduleItem'])
Z([3,'setNowTipIndex'])
Z(z[5])
Z(z[6])
Z([[7],[3,'nowTipIndex']])
Z([[7],[3,'scheduleTypeMap']])
Z([[2,'==='],[[7],[3,'activeScheduleIndex']],[[7],[3,'index']]])
Z([[7],[3,'activeProductTabIndex']])
Z([3,'activeProductTabChange'])
Z([3,'reserveXproduct'])
Z(z[5])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_46=true;
var x=['./bus-miniprogram/pages/list/components/list-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_46_1()
var hYR=_v()
_(r,hYR)
var oZR=function(o2R,c1R,l3R,gg){
var t5R=_mz(z,'view',['bindtap',4,'data-index',1,'data-value',2,'id',3,'style',4],[],o2R,c1R,gg)
var e6R=_v()
_(t5R,e6R)
if(_oz(z,9,o2R,c1R,gg)){e6R.wxVkey=1
var fAS=_n('list-tips-item')
_rz(z,fAS,'listItem',10,o2R,c1R,gg)
_(e6R,fAS)
}
var b7R=_v()
_(t5R,b7R)
if(_oz(z,11,o2R,c1R,gg)){b7R.wxVkey=1
var cBS=_mz(z,'list-fold-item',['bind:scheduleFoldChanged',12,'isScheduleFold',1,'listItem',2],[],o2R,c1R,gg)
_(b7R,cBS)
}
var o8R=_v()
_(t5R,o8R)
if(_oz(z,15,o2R,c1R,gg)){o8R.wxVkey=1
var hCS=_mz(z,'list-ticket-reserve',['bind:reserve',16,'data-index',1],[],o2R,c1R,gg)
_(o8R,hCS)
}
var x9R=_v()
_(t5R,x9R)
if(_oz(z,18,o2R,c1R,gg)){x9R.wxVkey=1
var oDS=_n('meituan-logo')
_(x9R,oDS)
}
var o0R=_v()
_(t5R,o0R)
if(_oz(z,19,o2R,c1R,gg)){o0R.wxVkey=1
var cES=_mz(z,'view',['class',20,'id',1],[],o2R,c1R,gg)
var oFS=_v()
_(cES,oFS)
if(_oz(z,22,o2R,c1R,gg)){oFS.wxVkey=1
}
var lGS=_n('view')
_rz(z,lGS,'style',23,o2R,c1R,gg)
var tIS=_mz(z,'list-normal-item',['bind:setActiveScheduleItem',24,'bind:setNowTipIndex',1,'index',2,'item',3,'nowTipIndex',4,'scheduleTypeMap',5],[],o2R,c1R,gg)
_(lGS,tIS)
var aHS=_v()
_(lGS,aHS)
if(_oz(z,30,o2R,c1R,gg)){aHS.wxVkey=1
var eJS=_mz(z,'xproduct-group-tabs',['activeTabIndex',31,'bind:activeTabChange',1,'bind:reserveXproduct',2,'index',3,'item',4],[],o2R,c1R,gg)
_(aHS,eJS)
}
aHS.wxXCkey=1
aHS.wxXCkey=3
_(cES,lGS)
oFS.wxXCkey=1
_(o0R,cES)
}
e6R.wxXCkey=1
e6R.wxXCkey=3
b7R.wxXCkey=1
b7R.wxXCkey=3
o8R.wxXCkey=1
o8R.wxXCkey=3
x9R.wxXCkey=1
x9R.wxXCkey=3
o0R.wxXCkey=1
o0R.wxXCkey=3
_(l3R,t5R)
return l3R
}
hYR.wxXCkey=4
_2z(z,2,oZR,e,s,gg,hYR,'item','index','mtScheduleNo')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-item/index.wxml'] = [$gwx72_XC_46, './bus-miniprogram/pages/list/components/list-item/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-item/index.wxml'] = $gwx72_XC_46( './bus-miniprogram/pages/list/components/list-item/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-item/index.js";define("bus-miniprogram/pages/list/components/list-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{busList:{type:Array,value:[]},isScheduleFold:{type:Boolean,value:!0},activeScheduleIndex:{type:Number,value:-1},activeProductTabIndex:{type:Number,value:0},scheduleTypeMap:{type:Object,value:{}}},data:{tipText:"",tipPosition:{top:"0rpx",left:"0rpx",textAlign:"left"},nowTipIndex:-1,_busList:[]},lifetimes:{ready:function(){this.getItemHeight()}},ready:function(){this.getItemHeight()},observers:{busList:function(e){var i=this,r=e.map((function(e){return t(t({},e),{},{coachType:i.isChinese(e.coachType)})}));this.setData({_busList:r})}},methods:{getItemHeight:function(){var t=this;this.createSelectorQuery().select("#busListItem").boundingClientRect((function(e){t.triggerEvent("getItemHeight",e)})).exec()},clickItem:function(t){this.data.nowTipIndex>-1?this.setData({nowTipIndex:-1}):(this.triggerEvent("setClickItemOffsetTop",t.currentTarget&&t.currentTarget.offsetTop),this.triggerEvent("clickItem",t.currentTarget&&t.currentTarget.dataset))},clickTip:function(t){var e=t.currentTarget&&t.currentTarget.dataset,i=e.data,r=e.type,a=e.index;if(2===i.displayStatus){switch(Number(r)){case 1:this.setData({tipText:"流水滚动发布，".concat(i.lastDepartureTimeStr,"前均可乘车"),tipPosition:{top:"96rpx",left:"128rpx",textAlign:"left"}});break;case 2:this.setData({tipText:"耗时仅供参考，受天气、运行路线以及路况等影响，以实际运营时间为准",tipPosition:{top:"184rpx",left:"94rpx",textAlign:"left"}});break;case 3:this.setData({tipText:"该车次为过路车，下车点可能不在车站内，乘车前请跟司机确认下车点",tipPosition:{top:"180rpx",left:"50rpx",textAlign:"right"}});break;default:this.setData({tipText:"流水滚动发布，".concat(i.lastDepartureTimeStr,"前均可乘车"),tipPosition:{top:"180rpx",left:"112rpx",textAlign:"left"}})}this.data.nowTipIndex===a?this.setData({nowTipIndex:-1}):this.setData({nowTipIndex:a})}},closeTip:function(){this.setData({nowTipIndex:-1})},setNowTipIndex:function(t){this.setData({nowTipIndex:t.detail})},setActiveScheduleItem:function(t){var e=t.detail;this.triggerEvent("setActiveScheduleItem",e)},isChinese:function(t){return/^[\u4e00-\u9fa5]+$/.test(t)?t:"大客车"},reserve:function(t){this.triggerEvent("reserveTicket",t&&t.currentTarget&&t.currentTarget.dataset)},scheduleFoldChanged:function(t){this.triggerEvent("scheduleFoldChanged",t&&t.detail)},activeProductTabChange:function(t){this.triggerEvent("activeProductTabChange",t&&t.detail)},reserveXproduct:function(t){this.triggerEvent("reserveXproduct",t&&t.detail)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-item/index.js'});require("bus-miniprogram/pages/list/components/list-item/index.js");