$gwx8_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_12 || [];
function gz$gwx8_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLoading']])
Z([3,'18'])
Z([[7],[3,'loadingText']])
Z([[2,'!'],[[7],[3,'isMycar']]])
Z([3,'couponExpire'])
Z([3,'关注公众号\x26订阅提醒，券过期前提醒您！'])
Z([3,'优惠券忘了用？一键订阅，优惠不错过！'])
Z([[7],[3,'readyRender']])
Z([[2,'==='],[[6],[[7],[3,'coupons']],[3,'length']],[1,0]])
Z([3,'list-wrap'])
Z([[7],[3,'coupons']])
Z([3,'coupons'])
Z([3,'coupon_content'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'couponType']],[1,5]])
Z([a,[3,'coupon_price '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[1,'coupon_price_can_use'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([[6],[[7],[3,'item']],[3,'unit']])
Z([3,'showInstructions'])
Z([3,'coupon_info_desc'])
Z([[6],[[7],[3,'item']],[3,'couponId']])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z([[6],[[7],[3,'item']],[3,'stockId']])
Z([3,'#7c808b'])
Z([3,'right'])
Z([3,'16rpx'])
Z([3,'2rpx'])
Z([[2,'!'],[[7],[3,'hasNextPage']]])
Z(z[11])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_12=true;
var x=['./modules/me/pages/coupons/coupons.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_12_1()
var eBF=_v()
_(r,eBF)
if(_oz(z,0,e,s,gg)){eBF.wxVkey=1
var xEF=_mz(z,'tms-loading',['global',-1,'horizon',-1,'iconSize',1,'text',1],[],e,s,gg)
_(eBF,xEF)
}
var bCF=_v()
_(r,bCF)
if(_oz(z,3,e,s,gg)){bCF.wxVkey=1
var oFF=_mz(z,'subscribe',['category',4,'followTip',1,'subscribeTip',2],[],e,s,gg)
_(bCF,oFF)
}
var oDF=_v()
_(r,oDF)
if(_oz(z,7,e,s,gg)){oDF.wxVkey=1
var fGF=_v()
_(oDF,fGF)
if(_oz(z,8,e,s,gg)){fGF.wxVkey=1
}
else{fGF.wxVkey=2
var cHF=_n('view')
_rz(z,cHF,'class',9,e,s,gg)
var oJF=_v()
_(cHF,oJF)
var cKF=function(lMF,oLF,aNF,gg){
var ePF=_n('view')
_rz(z,ePF,'class',12,lMF,oLF,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,13,lMF,oLF,gg)){bQF.wxVkey=1
var oRF=_n('view')
_rz(z,oRF,'class',14,lMF,oLF,gg)
var xSF=_v()
_(oRF,xSF)
if(_oz(z,15,lMF,oLF,gg)){xSF.wxVkey=1
}
var oTF=_v()
_(oRF,oTF)
if(_oz(z,16,lMF,oLF,gg)){oTF.wxVkey=1
}
xSF.wxXCkey=1
oTF.wxXCkey=1
_(bQF,oRF)
}
else{bQF.wxVkey=2
}
var fUF=_mz(z,'view',['bindtap',17,'class',1,'data-coupon-id',2,'data-desc',3,'data-stock-id',4],[],lMF,oLF,gg)
var cVF=_mz(z,'tms-arrow',['color',22,'direction',1,'size',2,'width',3],[],lMF,oLF,gg)
_(fUF,cVF)
_(ePF,fUF)
bQF.wxXCkey=1
_(aNF,ePF)
return aNF
}
oJF.wxXCkey=4
_2z(z,10,cKF,e,s,gg,oJF,'item','index','coupons')
var hIF=_v()
_(cHF,hIF)
if(_oz(z,26,e,s,gg)){hIF.wxVkey=1
}
hIF.wxXCkey=1
_(fGF,cHF)
}
fGF.wxXCkey=1
fGF.wxXCkey=3
}
var hWF=_n('tms-service-pop')
_rz(z,hWF,'page',27,e,s,gg)
_(r,hWF)
eBF.wxXCkey=1
eBF.wxXCkey=3
bCF.wxXCkey=1
bCF.wxXCkey=3
oDF.wxXCkey=1
oDF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/coupons/coupons.wxml'] = [$gwx8_XC_12, './modules/me/pages/coupons/coupons.wxml'];else __wxAppCode__['modules/me/pages/coupons/coupons.wxml'] = $gwx8_XC_12( './modules/me/pages/coupons/coupons.wxml' );
	;__wxRoute = "modules/me/pages/coupons/coupons";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/coupons/coupons.js";define("modules/me/pages/coupons/coupons.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=r(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("./entity")),o=["exHanppend"],s=["exHanppend"];function r(t){return t&&t.__esModule?t:{default:t}}Page({data:a.default.initData,couponCache:a.default.couponCache,couponType:"",loaded:!1,showingInstructions:!1,onLoad:function(s){var r=this;return n(t.default.mark((function n(){var u,i,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.couponType=s.type||"",r.creatorSpCodes=s.creatorSpCodes||"",r.renderPageTitle(),t.next=5,a.default.getCoupons(r.couponType,r.creatorSpCodes);case 5:u=t.sent,i=u.exHanppend,c=e(u,o),r.setData(c),r.showToast(i),r.loaded=!0;case 11:case"end":return t.stop()}}),n)})))()},onShow:function(){this.loaded&&this.fetch(this.data.tabIndex)},renderPageTitle:function(){var t=a.default.formatPageTitle(this.couponType);wx.setNavigationBarTitle({title:t})},onTabClick:function(e){var o=this;return n(t.default.mark((function n(){var s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=e.currentTarget.dataset.index,o.data.tabIndex!==s){t.next=3;break}return t.abrupt("return");case 3:if(o.setData({tabIndex:s,hasNextPage:!0}),!a.default.hasCache(s)){t.next=7;break}return o.setData(a.default.getCache(s)),t.abrupt("return");case 7:o.fetch(s);case 8:case"end":return t.stop()}}),n)})))()},onReachBottom:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a.default.hasNextPage(e.data.tabIndex)){t.next=2;break}return t.abrupt("return");case 2:e.fetch(e.data.tabIndex);case 3:case"end":return t.stop()}}),n)})))()},fetch:function(o){var r=this;return n(t.default.mark((function n(){var u,i,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.showLoading("加载中"),t.next=3,a.default.getCoupons(r.couponType,r.creatorSpCodes,o);case 3:u=t.sent,i=u.exHanppend,c=e(u,s),r.setData(c),r.showToast(i);case 8:case"end":return t.stop()}}),n)})))()},showInstructions:function(t){var e=this;if(!this.showingInstructions){this.showingInstructions=!0,this.showLoading("");var n=t.currentTarget.dataset,o=n.stockId,s=n.couponId,r=n.desc;a.default.fetchCouponInstruction(o,s).catch((function(){return""})).then((function(t){e.hideLoading();var n=a.default.formatInstructions(t||r);null!=n&&n.length&&e.setData({instructions:{visible:!0,list:n}}),e.showingInstructions=!1}))}},hideInstructions:function(){this.setData({"instructions.visible":!1})},toUse:function(t){var e=t.currentTarget.dataset.index,n=this.data.coupons[e],o=n.couponId,s=n.stockId,r=n.bussClassify,u=n.spId,i=n.spIds,c=n.spInfo,d=n.useRule,p=n.availableShops,h=["couponId=".concat(o),"stockId=".concat(s)];u&&h.push("spId=".concat(u)),Array.isArray(p)&&p.length&&h.push("shopId=".concat(p[0])),Array.isArray(i)&&i.length>0&&h.push("spIds=".concat(i.join(","))),d&&h.push("useRule=".concat(encodeURIComponent(d))),a.default.toUse(o,s,r,c,d,h.join("&"),p)},onUnload:function(){a.default.reset()},showLoading:function(t){this.setData({loadingText:t,showLoading:!0})},hideLoading:function(){this.setData({showLoading:!1})},showToast:function(t){t&&a.default.showToast()},stopPropagation:function(){},tmsAutoReport:!0,tmsReportEvents:[{name:"onTabClick",type:"bind:tap"},{name:"showInstructions",type:"bind:tap"},{name:"toUse",type:"bind:tap"},{name:"hideInstructions",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/coupons/coupons.js'});require("modules/me/pages/coupons/coupons.js");