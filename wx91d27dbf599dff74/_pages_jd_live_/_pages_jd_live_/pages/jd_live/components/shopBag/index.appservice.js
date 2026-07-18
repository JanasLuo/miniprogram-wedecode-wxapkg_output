$gwx83_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_40 || [];
function gz$gwx83_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'showShopBag'])
Z([3,'shop-bag-icon'])
Z([[2,'<'],[[7],[3,'num']],[1,999]])
Z([a,[3,'product-dialog '],[[2,'&&'],[[7],[3,'show']],[1,'show']],[3,' ']])
Z([[7],[3,'show']])
Z([3,'product-container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'showLoading']]],[[2,'=='],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]]])
Z([[7],[3,'batchSetRecycleData']])
Z([3,'onAbort'])
Z([3,'onPulling'])
Z([3,'onRefresh'])
Z([3,'onScrollToLower'])
Z([3,'product-inner'])
Z([[7],[3,'recycleHeight']])
Z([a,[3,'shopBag-'],[[7],[3,'liveId']]])
Z([3,'black'])
Z([3,'true'])
Z([[7],[3,'refresherTriggered']])
Z([[2,'?:'],[[7],[3,'scrollToTop']],[1,0],[1,undefined]])
Z([[7],[3,'recycleList']])
Z([3,'skuId'])
Z([3,'askExplain'])
Z([3,'expoProduct'])
Z([3,'goExplain'])
Z([[6],[[7],[3,'item']],[3,'__index__']])
Z([[7],[3,'item']])
Z([[7],[3,'live']])
Z(z[24])
Z(z[25])
Z([[7],[3,'pullFlow']])
Z([[2,'||'],[[7],[3,'showLoading']],[[2,'&&'],[[7],[3,'showFinish']],[[2,'>'],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_40=true;
var x=['./pages/jd_live/components/shopBag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_40_1()
var cRJ=_n('view')
var hSJ=_mz(z,'view',['bind:tap',0,'class',1],[],e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,2,e,s,gg)){oTJ.wxVkey=1
}
oTJ.wxXCkey=1
_(cRJ,hSJ)
var cUJ=_n('view')
_rz(z,cUJ,'class',3,e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,4,e,s,gg)){oVJ.wxVkey=1
}
var lWJ=_n('view')
_rz(z,lWJ,'class',5,e,s,gg)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,6,e,s,gg)){aXJ.wxVkey=1
}
var tYJ=_mz(z,'recycle-view',['catchtouchmove',-1,'scrollY',-1,'batch',7,'bind:refresherabort',1,'bind:refresherpulling',2,'bind:refresherrefresh',3,'bind:scrolltolower',4,'class',5,'height',6,'id',7,'refresherDefaultStyle',8,'refresherEnabled',9,'refresherTriggered',10,'scrollTop',11],[],e,s,gg)
var b1J=_v()
_(tYJ,b1J)
var o2J=function(o4J,x3J,f5J,gg){
var h7J=_n('recycle-item')
var o8J=_mz(z,'product',['bind:askexplain',21,'bind:exposure',1,'bind:goexplain',2,'data-position',3,'data-product',4,'live',5,'position',6,'product',7,'pullFlow',8],[],o4J,x3J,gg)
_(h7J,o8J)
_(f5J,h7J)
return f5J
}
b1J.wxXCkey=4
_2z(z,19,o2J,e,s,gg,b1J,'item','index','skuId')
var eZJ=_v()
_(tYJ,eZJ)
if(_oz(z,30,e,s,gg)){eZJ.wxVkey=1
}
eZJ.wxXCkey=1
_(lWJ,tYJ)
aXJ.wxXCkey=1
_(cUJ,lWJ)
oVJ.wxXCkey=1
_(cRJ,cUJ)
_(r,cRJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/shopBag/index.wxml'] = [$gwx83_XC_40, './pages/jd_live/components/shopBag/index.wxml'];else __wxAppCode__['pages/jd_live/components/shopBag/index.wxml'] = $gwx83_XC_40( './pages/jd_live/components/shopBag/index.wxml' );
	;__wxRoute = "pages/jd_live/components/shopBag/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/shopBag/index.js";define("pages/jd_live/components/shopBag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var o in i)Object.prototype.hasOwnProperty.call(i,o)&&(t[o]=i[o])}return t},i=function(){function t(t,e){var i=[],o=!0,n=!1,s=void 0;try{for(var a,r=t[Symbol.iterator]();!(o=(a=r.next()).done)&&(i.push(a.value),!e||i.length!==e);o=!0);}catch(t){n=!0,s=t}finally{try{!o&&r.return&&r.return()}finally{if(n)throw s}}return i}return function(e,i){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return t(e,i);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),o=require("../../../../bases/component"),n=t(require("../../self_npm/@jd/mp-recycle-view/index")),s=t(require("../../self_npm/miniprogram-computed/index")),a=t(require("../../utils/mping")),r=require("../../utils/common"),l=require("../../utils/webSocket"),p=require("../../api/common"),u=t(require("../../utils/jumpUtils")),h=t(require("../../emitter/index")),c=require("../../utils/PopUpUtils"),d=t(c),v=t(require("../../utils/loginUtils"));new o.JDComponent({behaviors:[s.default],properties:{num:{type:Number,value:0},live:{type:Object,value:{}},liveId:{type:String,value:""},pullFlow:{type:Object,value:{}},showComponent:{type:Boolean,value:!1},sku:{type:String,value:""}},options:{addGlobalClass:!1},data:{show:!1,shopCart:{},skuList:[],refresherTriggered:!1,showLoading:!0,showFinish:!1,scrollToTop:!1,recycleHeight:600},lifetimes:{ready:function(){var t=this;this.createSelectorQuery().selectViewport().boundingClientRect().select(".product-container").fields({computedStyle:["top"]}).exec(function(e){t.init(e)}),this.expoList=[],this.popUpItem=new c.PopUpItem(c.PopUpType.SHOPBAG,this.showBag.bind(this),this.showBag.bind(this))},detached:function(){this.ctx.destroy(),d.default.shift(this.popUpItem)}},watch:{show:function(t){var e=this;t?this.liveCartDetailToMini(!0,function(){e.setData({showLoading:!1})}):this.setData({scrollToTop:!0})},showComponent:function(t){var e=this;if(console.log("[shopBag show Component",this.properties.liveId,this.properties.source,t),t&&this.ctx){var i=this.ctx.getList();if(0===i.length){var o=this.data.skuList,n=void 0===o?[]:o;wx.nextTick(function(){e.ctx.forceUpdate(function(){e.ctx.splice(0,i.length,n)},!0)})}}}},methods:{init:function(t){var e=i(t,2),o=e[0],s=e[1],a=void 0===s?{}:s,r=o.height,l=o.width,p=a.top,u=void 0===p?0:p;this.setData({recycleHeight:r-parseInt(u.replace("px",""),10)-36});var h=this.properties.liveId;this.ctx=(0,n.default)({id:"shopBag-"+h,dataKey:"recycleList",page:this,itemSize:{width:l,height:137}}),this.ctx.append([])},showBag:function(){var t=this;t.setData({show:!t.data.show},function(){this.triggerEvent("showBag",{show:t.data.show})})},showShopBag:function(t){a.default.click({eventId:"W_jdgwxcx_Liveroom_ProductList",store:{live:this.properties.live},event:t}),d.default.push(this.popUpItem)},hideShopBag:function(){d.default.shift(this.popUpItem)},goShopCart:function(t){var e=u.default.navigateToCart();a.default.click({eventId:"WJDLive_Live_Bag_Cart",event:t,target:e,store:{live:this.properties.live}})},expoProduct:function(t){var e=t.detail,i=e.eventId,o=e.eventOption,n=this.properties.live,s=this.data.show;!this.expoList.includes(i)&&s&&(this.expoList.push(i),o.store={live:n},a.default.exposure(o))},goExplain:function(t){var e=this,i=t.currentTarget.dataset,o=i.product,n=void 0===o?{}:o,s=i.position,r=this.properties,l=r.liveId,p=r.pullFlow,c=r.live,d=n.sku,v=n.explain;h.default.trigger("changeShowMini",!1),this.$setTimeout(function(){var i=u.default.navigateToExplain({liveId:l,sku:d,inner:1},{eventOption:{type:"sendExplainDataOnLoad",data:{pullFlow:p,live:c,product:n}}});a.default.click({eventId:"WJDLive_Live_PdIntroducePoint",store:{live:e.properties.live},payload:{sku:d,explain:v,position:s},target:i,event:t})},100)},askExplain:function(t){var e=this;v.default.checkLogin().then(function(i){if(i)e.doAskExplain(t);else{var o=encodeURIComponent((0,r.getCurrentPagePath)());u.default.redirectToLogin({returnPage:o}).then(function(){e.askExplain(t)})}})},doAskExplain:function(t){var e=t.currentTarget.dataset,i=e.product,o=e.position,n=i.sku,s=i.sort,u=i.explain,h=this.properties.live,c=h.liveId,d=h.nickName,v=h.pin,f=h.isPlus,g=(0,r.getChatGroupUpData)({type:"viewer_ask_explain",skuId:n,sort:s+"号",groupid:c,nickName:d,pin:v,plus:f});(0,l.globalSendMsg)(c,g,!0),this.disableAskExplain(n),(0,p.askForExplanationV1020)({liveId:c,sku:n,source:2}),a.default.click({eventId:"WJDLive_Live_PdIntroducePoint",store:{live:this.properties.live},payload:{sku:n,explain:u,position:o},event:t}),wx.showToast({title:"收到请求，稍后主播将为您讲解",icon:"none"}),console.log(g)},disableAskExplain:function(t){var i=this.data.shopCart;i.skuList.find(function(e){return e.sku===t}).explain.askDisabled=!0,this.setData({shopCart:e({},i)})},liveCartDetailToMini:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0],i=arguments[1],o=this.properties,n=o.sku,s=o.liveId,a=this.data.shopCart.pageInfo;(0,p.liveCartDetailToM)({id:s,sku:n,pageInfo:e?void 0:a}).then(function(o){var n=o.code,s=o.subCode,a=o.data;n===p.SUCCESS_CODE&&s===p.SUCCESS_CODE&&a&&t.setData({shopCart:a,showFinish:!a.pageInfo},function(){var o=a.skuList;if(e){t.setData({skuList:o});var n=t.ctx.getList();t.ctx.forceUpdate(function(){console.log("[shopBag ctx splice"),t.ctx.splice(0,n.length,o)},!0)}else t.data.skuList.concat(o),console.log("[shopBag ctx append"),t.ctx.append(o);i&&i()})})},onScrollToLower:function(){var t=this;this._loadMore||this.data.showFinish||(this._loadMore=!0,this.setData({showLoading:!0}),this.liveCartDetailToMini(!1,function(){t._loadMore=!1,t.setData({showLoading:!1})}))},onRefresh:function(){var t=this;this._freshing||(this._freshing=!0,this.setData({showLoading:!0,refresherTriggered:!0}),this.liveCartDetailToMini(!0,function(){t._freshing=!1,t.setData({showLoading:!1,refresherTriggered:!1})}))},onPulling:function(){},onAbort:function(){},onScroll:function(){var t=this.ctx.getViewportItems();console.log(t.map(function(t){return t.sort}))}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/shopBag/index.js'});require("pages/jd_live/components/shopBag/index.js");