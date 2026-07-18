$gwx52_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_124 || [];
function gz$gwx52_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'promotion-container'])
Z([3,'discount-panel'])
Z([[2,'!=='],[[7],[3,'type']],[1,1]])
Z([3,'addDiscount'])
Z([3,'width:100%'])
Z([3,'pay'])
Z([[6],[[7],[3,'redPacketList']],[3,'length']])
Z([[7],[3,'redPacketList']])
Z([3,'code'])
Z([3,'onRedPacketTap'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'maxPromotion']],[3,'code']],[[6],[[7],[3,'item']],[3,'code']]],[[2,'==='],[[6],[[7],[3,'maxPromotion']],[3,'redPacketCode']],[[6],[[7],[3,'item']],[3,'code']]]])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'disableRedPacketList']],[3,'length']])
Z([[7],[3,'disableRedPacketList']])
Z(z[8])
Z([1,true])
Z(z[11])
Z([[7],[3,'discountList']])
Z([3,'activeId'])
Z([3,'onDiscountTap'])
Z([[2,'==='],[[6],[[7],[3,'maxPromotion']],[3,'activeId']],[[6],[[7],[3,'item']],[3,'activeId']]])
Z(z[11])
Z([3,'onPromotionSubmit'])
Z([3,'width:100%;height:100%;border-radius: 0'])
Z([1,false])
Z(z[5])
Z([3,'onExplainClosed'])
Z([[7],[3,'redPacketExplainShow']])
Z([3,'onDialogClose'])
Z([3,'onDialogConfirm'])
Z([[7],[3,'dialogShow']])
Z([3,'输入密码兑换抵用券'])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_124=true;
var x=['./oversea-hotel/pages/use-red-packet-weapp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_124_1()
var f3Z=_n('view')
_rz(z,f3Z,'class',0,e,s,gg)
var c4Z=_mz(z,'view',['class',1,'hidden',1],[],e,s,gg)
var c7Z=_mz(z,'ht-button',['bind:tap',3,'customStyle',1,'type',2],[],e,s,gg)
_(c4Z,c7Z)
var h5Z=_v()
_(c4Z,h5Z)
if(_oz(z,6,e,s,gg)){h5Z.wxVkey=1
}
var o8Z=_v()
_(c4Z,o8Z)
var l9Z=function(tA1,a0Z,eB1,gg){
var oD1=_mz(z,'promotion-card',['bind:ON_REDPACKET_TAP',9,'isSelected',1,'sourceData',2],[],tA1,a0Z,gg)
_(eB1,oD1)
return eB1
}
o8Z.wxXCkey=4
_2z(z,7,l9Z,e,s,gg,o8Z,'item','index','code')
var o6Z=_v()
_(c4Z,o6Z)
if(_oz(z,12,e,s,gg)){o6Z.wxVkey=1
}
var xE1=_v()
_(c4Z,xE1)
var oF1=function(cH1,fG1,hI1,gg){
var cK1=_mz(z,'promotion-card',['disabled',15,'sourceData',1],[],cH1,fG1,gg)
_(hI1,cK1)
return hI1
}
xE1.wxXCkey=4
_2z(z,13,oF1,e,s,gg,xE1,'item','index','code')
h5Z.wxXCkey=1
o6Z.wxXCkey=1
_(f3Z,c4Z)
var oL1=_v()
_(f3Z,oL1)
var lM1=function(tO1,aN1,eP1,gg){
var oR1=_mz(z,'discount-card',['bind:ON_DISCOUNT_TAP',19,'isSelected',1,'sourceData',2],[],tO1,aN1,gg)
_(eP1,oR1)
return eP1
}
oL1.wxXCkey=4
_2z(z,17,lM1,e,s,gg,oL1,'item','index','activeId')
var xS1=_mz(z,'ht-button',['bind:tap',22,'customStyle',1,'hairline',2,'type',3],[],e,s,gg)
_(f3Z,xS1)
_(r,f3Z)
var oT1=_mz(z,'redPacket-explain',['bind:ON_EXPLAIN_CLOSED',26,'show',1],[],e,s,gg)
_(r,oT1)
var fU1=_mz(z,'ht-dialog',['bind:ON_DIALOG_CLOSE',28,'bind:ON_DIALOG_CONFIRM',1,'isShow',2,'title',3],[],e,s,gg)
_(r,fU1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/use-red-packet-weapp/index.wxml'] = [$gwx52_XC_124, './oversea-hotel/pages/use-red-packet-weapp/index.wxml'];else __wxAppCode__['oversea-hotel/pages/use-red-packet-weapp/index.wxml'] = $gwx52_XC_124( './oversea-hotel/pages/use-red-packet-weapp/index.wxml' );
	;__wxRoute = "oversea-hotel/pages/use-red-packet-weapp/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/pages/use-red-packet-weapp/index.js";define("oversea-hotel/pages/use-red-packet-weapp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../@babel/runtime/helpers/typeof"),o=function(t,o){if(!o&&t&&t.__esModule)return t;if(null===t||"object"!==e(t)&&"function"!=typeof t)return{default:t};var a=c(o);if(a&&a.has(t))return a.get(t);var i={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var r in t)if("default"!==r&&Object.prototype.hasOwnProperty.call(t,r)){var s=n?Object.getOwnPropertyDescriptor(t,r):null;s&&(s.get||s.set)?Object.defineProperty(i,r,s):i[r]=t[r]}i.default=t,a&&a.set(t,i);return i}(require("../../services/app")),a=(t=require("../../utils/bridge"))&&t.__esModule?t:{default:t},i=require("../../services/router"),n=require("../../services/order"),r=require("../../services/login"),s=require("../../utils/monitor-page");function c(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,o=new WeakMap;return(c=function(t){return t?o:e})(t)}var d={data:{type:1,disableRedPacketList:[],discountList:[],redPacketList:[],maxPromotion:{},redPacketExplainShow:!1,redPacketInputValue:"",dialogShow:!1,selectContent:"",isIphoneX:(0,o.getStore)().isIphoneX},onLoad:function(){var t=o.default.ohPromotionPerception,e=t.disableRedPacketList,a=void 0===e?[]:e,i=t.discountList,n=void 0===i?[]:i,r=t.redPacketList,s=void 0===r?[]:r,c=t.maxPromotion,d=void 0===c?{}:c,l="",u=1;d.activeId&&(l="已选择1项促销活动",u=2),d.redPacketCode&&(l="已选择1项优惠活动"),d.activeId||d.redPacketCode||(n.length&&(l="可选择1项促销活动",u=2),s.length&&(l="可选择1项优惠活动",u=1)),this.setData({disableRedPacketList:a,discountList:n,redPacketList:s,maxPromotion:d,selectContent:l,type:u})},onClickTitle:function(t){var e=this.data,o=e.redPacketList,a=void 0===o?[]:o,i=e.discountList,n=void 0===i?[]:i,r=e.maxPromotion,s=void 0===r?{}:r,c=Number(t.currentTarget.dataset.type),d=s.code||s.redPacketCode||s.activeId,l=this.data.selectContent;d||(l=2===c&&n.length?"可选择1项促销活动":1===c&&a.length?"可选择1项优惠活动":""),this.setData({type:c,selectContent:l})},onRedPacketTap:function(t){this._chooseDiscout(this.data.maxPromotion.activeId,t.detail,!0)},onDiscountTap:function(t){var e=this.data.maxPromotion.code||this.data.maxPromotion.redPacketCode;this._chooseDiscout(e,t.detail,!1)},onPromotionSubmit:function(){var t=this.data,e=t.disableRedPacketList,a=void 0===e?[]:e,n=t.discountList,r=void 0===n?[]:n,s=t.redPacketList,c=void 0===s?[]:s,d=t.maxPromotion,l=void 0===d?{}:d;(0,o.updateAppData)({ohPromotionPerception:{disableRedPacketList:a,discountList:r,redPacketList:c,maxPromotion:l}}),(0,o.updateAppData)({formVoucherConfirm:!0}),(0,i.navigateBack)()},onExplainClosed:function(){this.setData({redPacketExplainShow:!1})},onExplainShow:function(){this.setData({redPacketExplainShow:!0})},discountInput:function(t){this.setData({redPacketInputValue:t.detail.value})},onDialogConfirm:function(){var t=this;this.data.redPacketInputValue&&(0,r.getUser)(!0).then((function(){return(0,n.addRedPacket)({code:t.data.redPacketInputValue})})).then((function(e){t.setData({dialogShow:!1,redPacketInputValue:""}),e.error?a.default.invoke("showModal",{title:"添加失败",content:e.error.message,showCancel:!0,confirmColor:"#FF5050"}):(console.log(e),a.default.invoke("showModal",{title:"提示",content:"添加成功",showCancel:!0,confirmColor:"#FF5050"}))})).catch((function(e){console.log(e),t.setData({dialogShow:!1,redPacketInputValue:""}),a.default.invoke("showModal",{title:"提示",content:"添加失败",showCancel:!0,confirmColor:"#FF5050"})}))},onDialogClose:function(){this.setData({dialogShow:!1,redPacketInputValue:""})},addDiscount:function(){this.setData({dialogShow:!0})},_chooseDiscout:function(t,e,o){var i=this;e.isSelected?this.setData({maxPromotion:{activeId:0,clickable:!0,saveValue:0,title:"未使用优惠",type:2,typeDesc:"促销优惠"},selectContent:o?"可选择1项优惠活动":"可选择1项促销活动"}):t?a.default.invoke("showModal",{title:"提示",content:o?"促销和优惠券不可叠加使用，选择该优惠券后将默认取消勾选促销":"促销和优惠券不可叠加使用，选择该促销后将默认取消勾选优惠券",showCancel:!0,confirmColor:"#FF5050"}).then((function(t){e.subTitle=e.subtitle||"",e.redPacketCode=e.code||"",e.saveValue=e.discountMoney||e.money,t.confirm&&i.setData({maxPromotion:e,selectContent:o?"已选择1项优惠活动":"已选择1项促销活动"})})):(e.subTitle=e.subtitle||"",e.redPacketCode=e.code||"",e.saveValue=e.discountMoney||e.money,this.setData({maxPromotion:e,selectContent:o?"已选择1项优惠活动":"已选择1项促销活动"}))}};(0,s.monitorAppPage)(d);
},{isPage:true,isComponent:true,currentFile:'oversea-hotel/pages/use-red-packet-weapp/index.js'});require("oversea-hotel/pages/use-red-packet-weapp/index.js");