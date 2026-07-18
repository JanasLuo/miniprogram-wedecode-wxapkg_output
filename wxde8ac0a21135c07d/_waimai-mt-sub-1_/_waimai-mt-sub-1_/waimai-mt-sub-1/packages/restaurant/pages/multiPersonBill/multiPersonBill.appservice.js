$gwx66_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_27 || [];
function gz$gwx66_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-content'])
Z([[7],[3,'error']])
Z([3,'loadData'])
Z([[7],[3,'loading']])
Z([3,'scroll-container-style'])
Z([1,true])
Z([3,'bill-content-bg-style'])
Z([3,'https://p0.meituan.net/travelcube/c564f614c456bc83812025135e6b8d2a1685.png'])
Z([3,'poi-logo-style'])
Z([[2,'||'],[[6],[[6],[[7],[3,'data']],[3,'poi_info']],[3,'icon']],[1,'https://p1.meituan.net/travelcube/481ab4c329ba48533f518a5fcad77f9d13407.png']])
Z([[6],[[7],[3,'data']],[3,'shopping_list']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'product_list']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'user_info']])
Z([3,'wm-slogan-image-style'])
Z([3,'https://p1.meituan.net/travelcube/f12d426ca3af11e79a405cc9a6c30dfc4880.png'])
Z([[7],[3,'isWX']])
Z([3,'onClickShareFriends'])
Z([3,'share-wx-friends'])
Z([3,'share'])
Z([3,'true'])
Z([3,'border:0'])
Z([3,'share-wx-icon'])
Z([3,'https://p0.meituan.net/travelcube/d3aad80d35394f50d51c6a3d1b8803f32408.png'])
Z([3,'share-channel-container-style'])
Z(z[18])
Z(z[23])
Z(z[24])
Z([3,'onClickShareCircle'])
Z(z[23])
Z([3,'https://p0.meituan.net/travelcube/9545057d48620c5b0e7c2a35678c8cdd2492.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_27=true;
var x=['./waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_27_1()
var cMR=_n('view')
_rz(z,cMR,'class',0,e,s,gg)
var oNR=_v()
_(cMR,oNR)
if(_oz(z,1,e,s,gg)){oNR.wxVkey=1
var lOR=_n('bill-error')
_rz(z,lOR,'bind:reLoadData',2,e,s,gg)
_(oNR,lOR)
}
else if(_oz(z,3,e,s,gg)){oNR.wxVkey=2
var aPR=_n('loading-view')
_(oNR,aPR)
}
else{oNR.wxVkey=3
var eRR=_mz(z,'scroll-view',['class',4,'scrollY',1],[],e,s,gg)
var bSR=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(eRR,bSR)
var oTR=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(eRR,oTR)
var xUR=_v()
_(eRR,xUR)
var oVR=function(cXR,fWR,hYR,gg){
var c1R=_mz(z,'bill-item',['productList',12,'shoppingInfo',1,'userInfo',2],[],cXR,fWR,gg)
_(hYR,c1R)
return hYR
}
xUR.wxXCkey=4
_2z(z,10,oVR,e,s,gg,xUR,'item','index','{{index}}')
var o2R=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(eRR,o2R)
_(oNR,eRR)
var tQR=_v()
_(oNR,tQR)
if(_oz(z,17,e,s,gg)){tQR.wxVkey=1
var l3R=_mz(z,'button',['bindtap',18,'class',1,'openType',2,'plain',3,'style',4],[],e,s,gg)
var a4R=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(l3R,a4R)
_(tQR,l3R)
}
else{tQR.wxVkey=2
var t5R=_n('view')
_rz(z,t5R,'class',25,e,s,gg)
var e6R=_mz(z,'image',['bindtap',26,'class',1,'src',2],[],e,s,gg)
_(t5R,e6R)
var b7R=_mz(z,'image',['bindtap',29,'class',1,'src',2],[],e,s,gg)
_(t5R,b7R)
_(tQR,t5R)
}
tQR.wxXCkey=1
tQR.wxXCkey=3
tQR.wxXCkey=3
}
oNR.wxXCkey=1
oNR.wxXCkey=3
oNR.wxXCkey=3
oNR.wxXCkey=3
_(r,cMR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml'] = [$gwx66_XC_27, './waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml'];else __wxAppCode__['waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml'] = $gwx66_XC_27( './waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.wxml' );
	;__wxRoute = "waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.js";define("waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../utils/utils/api.js"),n=require("../../utils/utils/util.js"),r=(e=require("../../npm/@analytics/wechat-sdk/lib/index.js"))&&e.__esModule?e:{default:e},a=require("../../utils/utils/funcKit.js");function o(e,t,i,n,r,a,o){try{var c=e[a](o),l=c.value}catch(e){return void i(e)}c.done?t(l):Promise.resolve(l).then(n,r)}function c(e){return function(){var t=this,i=arguments;return new Promise((function(n,r){var a=e.apply(t,i);function c(e){o(a,n,r,c,l,"next",e)}function l(e){o(a,n,r,c,l,"throw",e)}c(void 0)}))}}require("../../../../../npm/regenerator-runtime/runtime.js");var l=require("../../../../../waimai-mt/mt-app-adaptor.js"),s=l.Page,u=l.wx,d=(0,a.isWXMP)();s({data:{pageStatus:0,loading:!0,error:!1,data:null,orderViewID:"",isWX:d},created:function(){},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.loadData(e).then()},loadData:function(e){var i=this;return c(t().mark((function n(){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,i.loadCartBill(e);case 3:r=t.sent,i.setData({loading:!1,data:r,error:!1,orderViewID:e.order_view_id||"1400814173631519129"}),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),i.setData({loading:!1,data:{},error:!0,orderViewID:""});case 10:case"end":return t.stop()}}),n,null,[[0,7]])})))()},onShow:function(){d?global.mmb.lx.pv("c_tyr53cg"):r.default.pageView("c_tyr53cg",{})},onHide:function(){},detached:function(){},onUnload:function(){},loadCartBill:function(e){return c(t().mark((function n(){var r,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("loadCartBill"),r=e.order_view_id,t.next=4,(0,i.getCartBill)({order_view_id:r||"1400814173631519129"});case 4:return a=t.sent,console.log("this is res",a),t.abrupt("return",a);case 7:case"end":return t.stop()}}),n)})))()},onShareAppMessage:function(e){var t="";d&&(t=(global.mmb.getLoginInfoSync()||{}).userId||"");return{imageUrl:"".concat(this.data.data.poi_info.icon),title:"拼单账单：已为每人计算好活动优惠和配送费【".concat(this.data.data.poi_info.name,"】"),path:"/packages/order/order-info/order-info?view_id=".concat(this.data.orderViewID,"&sponsor_user_id=").concat(t,"&shop_cart_id=&is_share_bill_url=1&order_type=1")}},onClickShareFriends:function(){d?global.mmb.lx.click("b_opZUG",{channel_id:2}):(r.default.moduleClick("b_opZUG",{channel_id:2}),u.mtShare({type:1,appId:"gh_72a4eb2d4324",imageUrl:"".concat(this.data.data.poi_info.icon),title:"拼单账单：已为每人计算好活动优惠和配送费【".concat(this.data.data.poi_info.name,"】"),path:"/packages/order/order-info/order-info?view_id=".concat(this.data.orderViewID,"&sponsor_user_id=").concat(n.multiPersonBillSponsorUserID,"&shop_cart_id=null&is_share_bill_url=1&order_type=1"),success:function(e){console.log("mtShare success",JSON.stringify(e))},fail:function(e){console.log("mtShare fail",JSON.stringify(e))}}))},onClickShareCircle:function(){console.log("==onClickShareCircle"),r.default.moduleClick("b_opZUG",{channel_id:1}),u.capture({success:function(e){console.log(e.tempFilePath),u.mtShare({type:2,imageUrl:e.tempFilePath,title:"title",channel:"WXTimeline",success:function(e){console.log("mtShare success",JSON.stringify(e))},fail:function(e){console.log("mtShare fail",JSON.stringify(e))}})},fail:function(e){console.log(JSON.stringify(e))}}),u.mtShare({type:2,title:"title",channel:"WXTimeline",success:function(e){console.log("mtShare success",JSON.stringify(e))},fail:function(e){console.log("mtShare fail",JSON.stringify(e))}})}});
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.js'});require("waimai-mt-sub-1/packages/restaurant/pages/multiPersonBill/multiPersonBill.js");