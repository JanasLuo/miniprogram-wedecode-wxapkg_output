$gwx8_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_29 || [];
function gz$gwx8_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[7],[3,'appendItems']])
Z([3,'onSubmitTap'])
Z([3,'onUpdateItems'])
Z([[7],[3,'estimateParams']])
Z([1,true])
Z([[7],[3,'items']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_29=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_29_1()
var eNH=_v()
_(r,eNH)
if(_oz(z,0,e,s,gg)){eNH.wxVkey=1
var bOH=_mz(z,'cmp-provider-selector',['appendItems',1,'bind:submitTap',1,'bind:updateItems',2,'estimateParams',3,'isAppend',4,'items',5],[],e,s,gg)
_(eNH,bOH)
}
eNH.wxXCkey=1
eNH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml'] = [$gwx8_XC_29, './modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml'] = $gwx8_XC_29( './modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.js";define("modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=(e=require("../../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},i=require("../../../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../common/config/api"),s=require("../../../common/order/create"),o=require("../../../common/order/estimate");var d=function(e){return e.visibleChange="visibleChange",e.appendSp="appendSp",e}(d||{});Component({properties:{visible:Boolean,orderInfo:Object},data:{estimateParams:null,items:[],appendItems:[],distanceInfo:null,createTime:null},lifetimes:{attached:function(){this.init()},detached:function(){this.stopPendingTimer()}},pageLifetimes:{show:function(){this.init()},hide:function(){this.stopPendingTimer()}},methods:{init:function(){var e,t=(0,o.getEstimateInfoCache)(this.data.orderInfo.orderId),n=t.items.filter((function(e){return!e.select})).map((function(e){return r(r({},e),{},{select:!0})}));(null===(e=this.data.appendItems)||void 0===e?void 0:e.length)!==n.length&&this.setData({estimateParams:t.params,distanceInfo:t.distanceInfo,items:t.items,appendItems:n,createTime:t.createTime}),this.data.visible&&0===n.length&&this.triggerEvent(d.visibleChange,{visible:!1}),this.startPendingTimer()},startPendingTimer:function(){var e=this,t=this.data,n=t.appendItems,i=t.visible;!this.pendingTimer&&!i&&n.length>0&&(this.checkPendingTime(),this.pendingTimer=setInterval((function(){return e.checkPendingTime()}),1e3))},stopPendingTimer:function(){this.pendingTimer&&(clearInterval(this.pendingTimer),this.pendingTimer=null)},checkPendingTime:function(){var e=this;return i(n.default.mark((function t(){var i,r,s,o,c;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.data,r=i.createTime,s=i.orderInfo,t.next=3,(0,a.getDriveSetting)(s.origin);case 3:o=t.sent,c=o.addSpWaitTime,Date.now()/1e3-r>c&&(e.stopPendingTimer(),e.triggerEvent(d.visibleChange,{visible:!0}));case 7:case"end":return t.stop()}}),t)})))()},onUpdateItems:function(e){var t=e.detail.appendItems;this.setData({appendItems:t})},onSubmitTap:function(){var e=this;return i(n.default.mark((function i(){var r,a,c,m,p,u,l,f,h,g;return n.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return r=e.data,a=r.orderInfo,c=r.items,m=r.appendItems,p=r.estimateParams,u=m.filter((function(e){return e.select})),wx.showLoading({title:"追加司机中...",mask:!0}),i.next=5,(0,s.supplyOrderSpRecord)(a.orderId,u);case 5:if(l=i.sent,wx.hideLoading(),!l){i.next=27;break}f=t(c),i.prev=9,g=n.default.mark((function e(){var t;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t=h.value,u.some((function(e){return e.index===t.index}))&&(t.select=!0);case 2:case"end":return e.stop()}}),e)})),f.s();case 12:if((h=f.n()).done){i.next=16;break}return i.delegateYield(g(),"t0",14);case 14:i.next=12;break;case 16:i.next=21;break;case 18:i.prev=18,i.t1=i.catch(9),f.e(i.t1);case 21:return i.prev=21,f.f(),i.finish(21);case 24:(0,o.cacheEstimateInfo)(a.orderId,p,c),e.triggerEvent(d.appendSp),e.init();case 27:case"end":return i.stop()}}),i,null,[[9,18,21,24]])})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onUpdateItems",type:"bind:updateItems"},{name:"onSubmitTap",type:"bind:submitTap"}],tmsComponentName:"append"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/pending-card/append/index.js");