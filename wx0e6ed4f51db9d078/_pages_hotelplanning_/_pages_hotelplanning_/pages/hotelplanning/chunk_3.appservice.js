$gwx21_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_13 || [];
function gz$gwx21_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'navigationBar']],[3,'animated']])
Z([[6],[[7],[3,'navigationBar']],[3,'back']])
Z([[6],[[7],[3,'navigationBar']],[3,'background']])
Z([[6],[[7],[3,'navigationBar']],[3,'color']])
Z([3,'mp-navigation'])
Z([[6],[[7],[3,'navigationBar']],[3,'show']])
Z([[2,'&&'],[[7],[3,'newCustomer']],[[2,'!'],[[7],[3,'received']]]])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_13=true;
var x=['./pages/hotelplanning/autosall/buy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_13_1()
var oZL=_mz(z,'mp-navigation-bar',['animated',0,'back',1,'background',1,'color',2,'id',3,'show',4],[],e,s,gg)
_(r,oZL)
var eXL=_v()
_(r,eXL)
if(_oz(z,6,e,s,gg)){eXL.wxVkey=1
}
var bYL=_v()
_(r,bYL)
if(_oz(z,7,e,s,gg)){bYL.wxVkey=1
}
eXL.wxXCkey=1
bYL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotelplanning/autosall/buy/index.wxml'] = [$gwx21_XC_13, './pages/hotelplanning/autosall/buy/index.wxml'];else __wxAppCode__['pages/hotelplanning/autosall/buy/index.wxml'] = $gwx21_XC_13( './pages/hotelplanning/autosall/buy/index.wxml' );
	;__wxRoute = "pages/hotelplanning/autosall/buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotelplanning/autosall/buy/index.js";define("pages/hotelplanning/autosall/buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=e(require("../../common/apis/restapi")),a=require("../../../../cwx/cwx.js"),r=e(require("../../common/trace/smztrace"));(0,a.CPage)({pageId:"10650057994",checkPerformance:!0,isPIPGPage:!0,data:{navigationBar:{title:"",back:!1,color:"#fff",background:"transparent",show:!0,animated:!1,leftCls:"white"},showBuyBtn:!1,supplierConfig:{}},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e||{},n=t.hotelid,i=t.devid,o=t.goodsstock,s=t.allianceid,c=t.sid,d=t.originurl,u=t.source,p=t.unionvip,h=t.status;this.hasLoadModuleList=!1,this.hasBindUnionVip=!1,this.isNotSupport="2"===h,this.unionVip="1"===p,this.setData({hotelId:n,devId:i,goodsstock:o,allianceid:s,sid:c,originUrl:d,source:u}),r.default.pageScene(this,{page:this.pageId,scene_value:a.cwx.scene,source:"charge-landing"}),this.getSupplierConfig(),"2"!==h&&(this.isHotelNewCustomer(),"1"===p&&this.checkVipCard(),this.getUcode())},onShow:function(){!this.hasBindUnionVip&&this.hasLoadModuleList&&!this.isNotSupport&&this.unionVip&&this.getVipCard()},getSupplierConfig:function(){var e=this;return n(t().mark((function n(){var a,r,o,s,c,d,u,p,h,l,g,f,v,m,w,I;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("TuB"),a={sourceFrom:e.data.source||"",devId:e.data.devId||""},r=e.options||{},o=r.appid,s=void 0===o?"":o,c=r.path,d=void 0===c?"":c,s&&(a.appId=s,a.path=d),t.next=6,i.default.roomVendingSupplierConfig(a);case 6:if(t.t0=t.sent,t.t0){t.next=9;break}t.t0={};case 9:u=t.t0,p=u.loginImg,h=u.supplierImg,l=u.appId,g=u.path,f=u.envVersion,v=u.querys,m=u.btnImg,w=u.getVipCard,I={loginImg:p,supplierImg:h,appId:l,path:g,envVersion:f,querys:v,devId:e.data.devid,btnImg:m},e.setData({supplierConfig:I,isGetVipCard:w}),e.isNotSupport&&e.setData({backImg:h,showBuyBtn:!0});case 14:case"end":return t.stop()}}),n)})))()},checkVipCard:function(){var e=this;return n(t().mark((function n(){var a,r,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("qf9"),a=e.data.hotelId,t.next=4,i.default.getSmzModuleListV3({hotelId:a,source:"vending_machine"});case 4:if(t.t0=t.sent,t.t0){t.next=7;break}t.t0={};case 7:r=t.t0,o=r.unionVip,s=void 0===o?{}:o,e.hasLoadModuleList=!0,s&&!1===s.hasBindUnionVip?e.getVipCard():e.hasBindUnionVip=s&&s.hasBindUnionVip;case 11:case"end":return t.stop()}}),n)})))()},getVipCard:function(){var e=this;wx.j("6lc");var t=this.data,n=t.hotelId,r=t.sid,o=t.allianceid;i.default.receiveUnionVip({hotelid:n,lat:0,lng:0,sid:r?r.toString():"",aid:o?o.toString():"",sceneId:a.cwx.scene||0}).then((function(t){wx.j("WS9"),e.hasBindUnionVip=!0}))},isHotelNewCustomer:function(){var e=this;return n(t().mark((function n(){var a,r,o,s,c,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("YMz"),t.next=3,i.default.getRoomVendingReward({});case 3:if(t.t0=t.sent,t.t0){t.next=6;break}t.t0={};case 6:a=t.t0,r=a.customerType,o=!(!a||1!=a.received),s=1==r,c=e.data.supplierConfig.loginImg,d=!1,s&&!o||(c=e.data.supplierConfig.supplierImg,d=!0),e.setData({newCustomer:s,received:o,backImg:c,showBuyBtn:d});case 14:case"end":return t.stop()}}),n)})))()},goBuy:function(){var e=this;return n(t().mark((function n(){var i,r,o,s,c,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.j("TSj"),i=e.options,r=i.appid,o=i.path,s=i.devid,e.isNotSupport&&r&&o&&s&&a.cwx.cwx_navigateToMiniProgram({appId:r,path:"".concat(o,"?q=").concat(s),complete:function(e){},fail:function(e){}}),c=e.data,d=e.data.supplierConfig,-1!==c.retCode&&c.ucode){t.next=8;break}return t.next=8,e.getUcode();case 8:if(c.ucode)try{a.cwx.cwx_navigateToMiniProgram({appId:d.appId,path:"".concat(d.path,"?code=").concat(c.ucode,"&q=").concat(c.devId),extraData:{},envVersion:d.envVersion,complete:function(e){},fail:function(e){}})}catch(e){a.cwx.showToast({title:"网络不稳定，请稍后再试",icon:"none",duration:2e3})}case 9:case"end":return t.stop()}}),n)})))()},getUcode:function(){var e=this;return n(t().mark((function n(){var a,r,o,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("7D1"),a=e.data,t.next=4,i.default.roomVendingRecord({hotelId:a.hotelId,devId:a.devId,goodsStockStatus:a.goodsstock,sourceFrom:a.source});case 4:if(t.t0=t.sent,t.t0){t.next=7;break}t.t0={};case 7:r=t.t0,o=r.retCode,s=r.ucode,e.setData({retCode:o,ucode:s});case 10:case"end":return t.stop()}}),n)})))()},clickCoupon:function(){wx.j("vLb");var e=this.data;this.setData({showBuyBtn:!0,backImg:e.supplierConfig.supplierImg,received:!0})},noImageTrace:function(e){var t;wx.j("45l");var n=(null==e||null===(t=e.detail)||void 0===t?void 0:t.errMsg)||"";this.triggerEvent("noImageTrace",{errMsg:n,type:"autobuy"})}});
},{isPage:true,isComponent:true,currentFile:'pages/hotelplanning/autosall/buy/index.js'});require("pages/hotelplanning/autosall/buy/index.js");