$gwx46_XC_115=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_115 || [];
function gz$gwx46_XC_115_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_115_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_115_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_115_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchTouchMove'])
Z([3,'show-coupon-popup'])
Z([3,'scale'])
Z([[7],[3,'isPopupShow']])
Z([3,'coupon-content'])
Z([3,'coupon-info-content'])
Z([1,true])
Z([1,false])
Z([[7],[3,'coupons']])
Z([3,'code'])
Z([[7],[3,'canUse']])
Z([[6],[[7],[3,'item']],[3,'code']])
Z([3,'used-coupon-item'])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,4]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,5]]],[1,'goDetail'],[1,'']])
Z([a,[3,'title-left '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,4]],[1,'refunding'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,5]],[1,'refunded'],[1,'']]]])
Z([[7],[3,'item']])
Z([[2,'&&'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,4]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,5]]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'hasRefundMoney']],[1,false]]])
Z([3,'status-arrow'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,4]],[1,'https://p0.meituan.net/scarlett/44e641249ea3291f406c89eaccae71f3177.png'],[1,'https://p0.meituan.net/scarlett/552fde21ba17a4156f08b4033d658c49275.png']])
Z(z[11])
Z([[2,'||'],[[2,'&&'],[[7],[3,'canUse']],[[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,9]]],[[2,'&&'],[[2,'!'],[[7],[3,'canUse']]],[[2,'>'],[[6],[[7],[3,'coupons']],[3,'length']],[1,4]]]])
Z([3,'close'])
Z([3,'popup-close-btn'])
Z([3,'close-icon'])
Z([3,'https://p0.meituan.net/scarlett/7fba6bef5107f9af807a106c517796fe558.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_115_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_115_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_115=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_115=true;
var x=['./pepper/pages/order/pages/orderDetail/components/couponsPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_115_1()
var oNCC=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var fOCC=_mz(z,'popup',['animType',2,'isPopupShow',1],[],e,s,gg)
var cPCC=_n('view')
_rz(z,cPCC,'class',4,e,s,gg)
var hQCC=_mz(z,'scroll-view',['scrollY',-1,'class',5,'enhanced',1,'showScrollbar',2],[],e,s,gg)
var cSCC=_v()
_(hQCC,cSCC)
var oTCC=function(aVCC,lUCC,tWCC,gg){
var bYCC=_v()
_(tWCC,bYCC)
if(_oz(z,10,aVCC,lUCC,gg)){bYCC.wxVkey=1
var oZCC=_v()
_(bYCC,oZCC)
if(_oz(z,11,aVCC,lUCC,gg)){oZCC.wxVkey=1
}
oZCC.wxXCkey=1
}
else{bYCC.wxVkey=2
var x1CC=_n('view')
_rz(z,x1CC,'class',12,aVCC,lUCC,gg)
var f3CC=_mz(z,'view',['bindtap',13,'class',1,'data-item',2],[],aVCC,lUCC,gg)
var c4CC=_v()
_(f3CC,c4CC)
if(_oz(z,16,aVCC,lUCC,gg)){c4CC.wxVkey=1
var h5CC=_mz(z,'image',['class',17,'src',1],[],aVCC,lUCC,gg)
_(c4CC,h5CC)
}
c4CC.wxXCkey=1
c4CC.wxXCkey=3
_(x1CC,f3CC)
var o2CC=_v()
_(x1CC,o2CC)
if(_oz(z,19,aVCC,lUCC,gg)){o2CC.wxVkey=1
}
o2CC.wxXCkey=1
_(bYCC,x1CC)
}
bYCC.wxXCkey=1
bYCC.wxXCkey=3
return tWCC
}
cSCC.wxXCkey=4
_2z(z,8,oTCC,e,s,gg,cSCC,'item','index','code')
var oRCC=_v()
_(hQCC,oRCC)
if(_oz(z,20,e,s,gg)){oRCC.wxVkey=1
}
oRCC.wxXCkey=1
_(cPCC,hQCC)
var o6CC=_mz(z,'view',['bindtap',21,'class',1],[],e,s,gg)
var c7CC=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
_(o6CC,c7CC)
_(cPCC,o6CC)
_(fOCC,cPCC)
_(oNCC,fOCC)
_(r,oNCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_115";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_115();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/order/pages/orderDetail/components/couponsPopup/index.wxml'] = [$gwx46_XC_115, './pepper/pages/order/pages/orderDetail/components/couponsPopup/index.wxml'];else __wxAppCode__['pepper/pages/order/pages/orderDetail/components/couponsPopup/index.wxml'] = $gwx46_XC_115( './pepper/pages/order/pages/orderDetail/components/couponsPopup/index.wxml' );
	;__wxRoute = "pepper/pages/order/pages/orderDetail/components/couponsPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/order/pages/orderDetail/components/couponsPopup/index.js";define("pepper/pages/order/pages/orderDetail/components/couponsPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../../services/order")),t=require("../../../../../../utils/platform/wxApi"),o=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0});Component({properties:{canUse:{type:Boolean,value:!1},isPopupShow:{type:Boolean,value:!1},coupons:{type:Array,value:[]},invalidInfo:{type:Object,value:{}},webPreviewMode:{type:Boolean,value:!1}},attached:function(){},methods:{goDetail:function(t){var o=t.currentTarget.dataset.item;this.properties.webPreviewMode||!1!==o.hasRefundMoney&&o&&o.refundId&&e.default.openRefundDetailPage(o.orderId,o.refundId)},close:function(){this.triggerEvent("onInfoClose")},catchTouchMove:function(){},onCopyCode:function(e){var r=e.currentTarget.dataset.code;(0,t.setClipboardData)({data:"".concat(r),success:function(){o.showToast({title:"券码已复制"})}})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/order/pages/orderDetail/components/couponsPopup/index.js'});require("pepper/pages/order/pages/orderDetail/components/couponsPopup/index.js");