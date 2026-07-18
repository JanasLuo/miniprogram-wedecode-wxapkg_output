$gwx14_XC_98=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_98 || [];
function gz$gwx14_XC_98_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_98_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_98_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_98_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isHotProject']]])
Z([3,'handleItemSelectChange'])
Z(z[1])
Z([3,'price-cell-item-wrapper'])
Z([[7],[3,'couponList']])
Z(z[0])
Z(z[1])
Z(z[3])
Z([[7],[3,'balanceCardList']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_98_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_98_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_98=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_98=true;
var x=['./pages/showsubs/order/components/price-cell-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_98_1()
var hI8=_n('view')
var oJ8=_v()
_(hI8,oJ8)
if(_oz(z,0,e,s,gg)){oJ8.wxVkey=1
var oL8=_mz(z,'coupon-cell',['bind:itemSelectChange',1,'bind:refreshList',1,'cellItemWrapper',2,'list',3],[],e,s,gg)
_(oJ8,oL8)
}
var cK8=_v()
_(hI8,cK8)
if(_oz(z,5,e,s,gg)){cK8.wxVkey=1
var lM8=_mz(z,'balance-card-cell',['bind:itemSelectChange',6,'cellItemWrapper',1,'list',2],[],e,s,gg)
_(cK8,lM8)
}
oJ8.wxXCkey=1
oJ8.wxXCkey=3
cK8.wxXCkey=1
cK8.wxXCkey=3
_(r,hI8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_98";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_98();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/price-cell-list/index.wxml'] = [$gwx14_XC_98, './pages/showsubs/order/components/price-cell-list/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/price-cell-list/index.wxml'] = $gwx14_XC_98( './pages/showsubs/order/components/price-cell-list/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/price-cell-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/price-cell-list/index.js";define("pages/showsubs/order/components/price-cell-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,n){return function r(a,o){try{var i=t[a](o),c=i.value}catch(e){return void n(e)}if(!i.done)return Promise.resolve(c).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(c)}("next")}))}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},n=getApp();n.MovieComponent({externalClasses:["price-cell-item-wrapper"],properties:{isHotProject:{value:!1,type:Boolean},priceCellPayload:{value:null,type:Object,observer:function(){this.setData({inited:!1}),this.fetchPriceCellList()}}},data:{couponList:[],balanceCardList:[],calPrice:0,inited:!1},attached:function(){},methods:{fetchPriceCellList:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i=arguments.length>2&&void 0!==arguments[2]&&arguments[2];return e(regeneratorRuntime.mark((function e(){var c,u,s,l,d,p,f,h,v;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.data.priceCellPayload){e.next=2;break}return e.abrupt("return");case 2:return c=t({},a.data.priceCellPayload,{needRecommend:!a.data.isHotProject&&!a.data.inited,needRecommendBalanceCard:!a.data.isHotProject&&!a.data.inited,codes:r,cards:o}),a.triggerEvent("showLoading"),e.next=6,n.request().post("/myshow/ajax/tx/v2/coupon/cards").host("showApi").query({cityId:(n.$location.city||{}).id||0,clientPlatform:4,clientVersion:getApp().$systemInfo.version}).header({"content-type":"application/json"}).send(c).end().then((function(e){return e.body})).catch((function(e){return{code:500,msg:""}}));case 6:if(u=e.sent,s=u.code,l=u.data,d=u.msg,a.triggerEvent("hideLoading"),!i||200===s){e.next=13;break}return e.abrupt("return");case 13:if(![4010,4011].includes(s)){e.next=16;break}return wx.showModal({content:d,showCancel:!1,confirmText:"返回",success:function(e){e.confirm&&wx.navigateBack({delta:1})}}),e.abrupt("return");case 16:if([200,1407,1414].includes(s)||!d){e.next=19;break}return d&&wx.showToast({title:d,icon:"none"}),e.abrupt("return");case 19:if(a.data.inited||a.setData({inited:!0}),l){e.next=22;break}return e.abrupt("return");case 22:p=l.cardList||[],f=l.couponList||[],h=l.couponTotalReduceAmount,f.forEach((function(e){var t=e.discountRuleVOs;if(e.couponTotalReduceAmount=h,t&&t.length){var n="",r=!0,a=!1,o=void 0;try{for(var i,c=t[Symbol.iterator]();!(r=(i=c.next()).done);r=!0){var u=i.value,s=u.type,l=u.value,d=u.displayText;4===s&&0!=+l?e.displayTxt=d:0!=+l&&(n+=","+d)}}catch(e){a=!0,o=e}finally{try{!r&&c.return&&c.return()}finally{if(a)throw o}}n.length>0?e.couponDesc=n.substring(1,n.length):e.couponDesc="通用"}var p="",f="";1===e.type?(p="元",f="代金券"):2===e.type?(p="元",f="兑换券",e.priceLimit=e.priceLimit||0):4===e.type&&(p=e.selected?"元":"折",f="折扣券"),e.priceSuffix=p,e.couponTypeTxt=f})),p.forEach((function(e){e.balance=+(e.accountAmount/100).toFixed(2),e.discount=+(e.discount/100).toFixed(2)})),v=+(l.calPrice/100).toFixed(2),a.setData({couponList:f,balanceCardList:p,calPrice:v}),a.triggerEvent("updatePayAmount",{calPrice:v});case 30:case"end":return e.stop()}}),e,a)})))()},handleItemSelectChange:function(e){var t=e.detail||{},n=t.couponList,r=void 0===n?this.data.couponList:n,a=t.balanceCardList,o=void 0===a?this.data.balanceCardList:a,i=r.filter((function(e){return e.selected})).map((function(e){return{couponId:e.couponId,couponGroupId:e.couponGroupId,source:e.source,type:e.type}})),c=o.filter((function(e){return e.selected})).map((function(e){return{accountType:e.accountType,name:e.name,accountAmount:e.accountAmount}}));this.fetchPriceCellList(i,c)},getSelectedCoupon:function(){return this.data.couponList.filter((function(e){return e.selected}))},getSelectedBalanceCard:function(){var e=!0,t=!1,n=void 0;try{for(var r,a=this.data.balanceCardList[Symbol.iterator]();!(e=(r=a.next()).done);e=!0){var o=r.value;if(o.selected)return o}}catch(e){t=!0,n=e}finally{try{!e&&a.return&&a.return()}finally{if(t)throw n}}return null}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/price-cell-list/index.js'});require("pages/showsubs/order/components/price-cell-list/index.js");