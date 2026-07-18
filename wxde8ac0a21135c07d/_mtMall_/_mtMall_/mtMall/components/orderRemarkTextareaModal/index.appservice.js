$gwx96_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_60 || [];
function gz$gwx96_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([3,'resetStyle'])
Z([3,'order-remark-popup-wrapper'])
Z([[7],[3,'display']])
Z([1,true])
Z([1,901])
Z([3,'订单备注'])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_60=true;
var x=['./mtMall/components/orderRemarkTextareaModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_60_1()
var xQ3=_mz(z,'popup',['bindclose',0,'bindfinishClose',1,'class',1,'display',2,'fixedContent',3,'layerzIndex',4,'title',5],[],e,s,gg)
_(r,xQ3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/orderRemarkTextareaModal/index.wxml'] = [$gwx96_XC_60, './mtMall/components/orderRemarkTextareaModal/index.wxml'];else __wxAppCode__['mtMall/components/orderRemarkTextareaModal/index.wxml'] = $gwx96_XC_60( './mtMall/components/orderRemarkTextareaModal/index.wxml' );
	;__wxRoute = "mtMall/components/orderRemarkTextareaModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/orderRemarkTextareaModal/index.js";define("mtMall/components/orderRemarkTextareaModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../utils/util.js"),r=require("../../utils/polarisTouchMatrix/util.js"),a=require("../../utils/apiConfig.js"),o=t(require("../../utils/context.js")),s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("mtMall",{privacyMode:!0}),h={SENSITIVE_WORD:2502,OVER_LENGTH:2501};Component({properties:{display:{type:Boolean,value:!1,observer:"observerDisplay"},maxlength:{type:Number,value:100},productOrderRemarkIndex:{type:Number},currentOrderRemark:{type:Object,value:{},observer:"observerCurrentOrderRemark"},bids:{type:Object,value:{}}},data:{keyboardHeight:0,contentHeight:"",contentMarginBottom:"",isMMP:o.default.isMMP,safeBottom:0,isFocus:!1,content:"",virtualCartId:"",isNativeMode:!0,isAndroid:!1,isIos:!1,showTextarea:!1,placeholderText:"选填，建议填写前与商家沟通确认"},lifetimes:{attached:function(){this.init()}},attached:function(){this.init()},methods:{observerDisplay:function(t){this.handleStyle(t)},handleStyle:function(t){var e=this;this.data.isAndroid&&(t?setTimeout((function(){e.setData({showTextarea:!0,placeholderText:"选填，建议填写前与商家沟通确认"})}),400):this.setData({showTextarea:!0}))},init:function(){var t;this.cid=null===(t=(0,r.getCurrentPage)())||void 0===t?void 0:t.cid,this.getClient()},lxCheck:function(){return this.cid&&this.poiId&&this.spuIds},tapTextArea:function(){this.setData({showTextarea:!0,isFocus:!0}),this.textareaMC()},textareaMC:function(){var t;this.lxCheck()&&n.lxCore.lx.moduleClick(null===(t=this.properties.bids)||void 0===t?void 0:t.textareaMC,{poi_id:this.poiId,spu_id:this.spuIds},{cid:this.cid})},mv:function(){var t;this.lxCheck()&&n.lxCore.lx.moduleView(null===(t=this.properties.bids)||void 0===t?void 0:t.textareaMV,{poi_id:this.poiId,spu_id:this.spuIds},{cid:this.cid})},observerCurrentOrderRemark:function(t){this.poiId=null==t?void 0:t.poiId,this.spuIds=null==t?void 0:t.spuIds,(null==t?void 0:t.virtualCartId)===this.data.virtualCartId&&(null==t?void 0:t.content)===this.data.content||(this.properties.display&&this.mv(),this.setData({content:(null==t?void 0:t.content)||"",virtualCartId:(null==t?void 0:t.virtualCartId)||""}))},closePopup:function(){this.triggerEvent("closeModal")},onFocus:function(t){this.keyboardHeightChange(t)},onBlur:function(){this.properties.display&&this.resetStyle()},clickComfirm:function(){this.finishContentInput()},onInput:(0,n.debounce)((function(t){var e=(t.detail||{}).value,i=void 0===e?"":e;(null==i?void 0:i.length)<=this.properties.maxlength?(this.content=i,this.setData({content:i})):this.setData({content:this.content})}),200),finishContentInput:function(){var t=this;return i(e().mark((function i(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=(t.data.content||"").trim(),!(t.properties.productOrderRemarkIndex>-1)){e.next=10;break}if(!n){e.next=9;break}return e.next=6,t.checkContent();case 6:t.finishCheck&&t.triggerEvent("finish",{index:t.properties.productOrderRemarkIndex,virtualCartId:t.data.virtualCartId,content:n}),e.next=10;break;case 9:t.triggerEvent("finish",{index:t.properties.productOrderRemarkIndex,virtualCartId:t.data.virtualCartId,content:n});case 10:case"end":return e.stop()}}),i)})))()},handleTextareaRenderError:function(){this.setData({textAreaNativeMode:!1})},getClient:function(){var t=this;(0,n.getClientInfo)().then((function(e){var i=e.os,n="android"===i;t.setData({isIos:"ios"===i,isAndroid:n,isNativeMode:"android"!==i,placeholderText:n?"":"选填，建议填写前与商家沟通确认"})}))},resetStyle:function(){this.setData({contentMarginBottom:"margin-bottom: 650rpx;",keyboardHeight:0,isFocus:!1,showTextarea:!1})},makeKeyboardHeight:function(t){return{contentHeight:"height: ".concat(230+t,"px"),contentMarginBottom:"margin-bottom: 20rpx"}},keyboardHeightChange:function(t){var e=(t.detail||{}).height,i=Math.ceil(e);if(+this.data.keyboardHeight!==i){var n=this.makeKeyboardHeight(i),r=n.contentHeight,a=n.contentMarginBottom;e?this.setData({keyboardHeight:i,contentHeight:r,contentMarginBottom:a}):this.resetStyle()}},checkContent:function(){var t=this;return i(e().mark((function i(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,s.showLoading({title:""}),e.next=4,(0,n.getFingerprint)();case 4:return r=e.sent,e.next=7,(0,n.requestPromise)({url:a.userOrderRemarkCheck,method:"POST",data:{fingerprint:r,content:t.content},useCommonAuth:!0});case 7:t.finishCheck=!0,e.next=16;break;case 10:e.prev=10,e.t0=e.catch(0),s.hideLoading(),setTimeout((function(){s.showToast({title:e.t0.message||"订单备注检查失败",icon:"none"}),setTimeout((function(){s.hideToast()}),2e3)}),0),h.SENSITIVE_WORD===e.t0.code&&t.sensitiveWordMV(),t.finishCheck=![h.OVER_LENGTH,h.SENSITIVE_WORD].includes(e.t0.code);case 16:s.hideLoading();case 17:case"end":return e.stop()}}),i,null,[[0,10]])})))()},sensitiveWordMV:function(){var t;this.lxCheck()&&n.lxCore.lx.moduleView(null===(t=this.properties.bids)||void 0===t?void 0:t.sensitiveWordMV,{poi_id:this.poiId,spu_id:this.spuIds},{cid:this.cid})},onTouchStart:function(t){if(this.touchData={},1!==t.touches.length)return this.touchData.touching=!1,void(this.touchData.trace=[]);this.touchData.touching=!0,this.touchData.time=Date.now();var e=t.touches[0],i=e.clientX||e.pageX||e.screenX||0,n=e.clientY||e.pageY||e.screenY||0;this.touchData.trace=[{x:i,y:n}]},onTouchMove:function(){this.touchData.touching&&(this.touchData.moving=!0)},onTouchEnd:function(t){var e=t.changedTouches[0],i=e.clientX||e.pageX||e.screenX||0,n=e.clientY||e.pageY||e.screenY||0;this.touchData.trace.push({x:i,y:n}),this.touchData.touching&&(this.touchData.touching=!1,this.touchData.moving&&[0,2].includes(this.JudgeSlidingDirection())&&Date.now()-this.touchData.time<500&&(this.touchData.moving=!1,this.touchData.trace=[],this.resetStyle()))},JudgeSlidingDirection:function(){var t=this.touchData.trace;if(Array.isArray(t)&&t.length>1){var e=t[0],i=e.x,n=e.y,r=t[t.length-1],a=r.x,o=r.y,s=i-a,h=Math.abs(s),c=n-o,u=Math.abs(c);if(Math.max(h,u)>0)return h>u?s<0?1:3:c<0?2:0}return-1}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/orderRemarkTextareaModal/index.js'});require("mtMall/components/orderRemarkTextareaModal/index.js");