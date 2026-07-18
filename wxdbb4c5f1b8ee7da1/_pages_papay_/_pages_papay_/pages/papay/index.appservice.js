$gwx20_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_0 || [];
function gz$gwx20_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'applyStatus']])
Z([[7],[3,'showDeleteModal']])
Z([3,'hideAuthIssue'])
Z([3,'doNothing'])
Z([3,'modal-tag'])
Z([[7],[3,'hideAuthIssue']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_0=true;
var x=['./pages/papay/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_0_1()
var oB=e_[x[0]].j
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(r,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_mz(z,'modal',['noCancel',-1,'bindconfirm',2,'catchtouchmove',1,'class',2,'hidden',3],[],e,s,gg)
_(r,fE)
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
oD.wxXCkey=1
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/papay/index.wxml'] = [$gwx20_XC_0, './pages/papay/index.wxml'];else __wxAppCode__['pages/papay/index.wxml'] = $gwx20_XC_0( './pages/papay/index.wxml' );
	;__wxRoute = "pages/papay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/papay/index.js";define("pages/papay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../scripts/utils").compareVersion,e=getApp();e.MoviePage({val_cid:"c_bwtbb6zt",data:{applyStatus:!1,showDeleteModal:!1,canUseNavigator:!1,papayMiniProgram:{appId:"wxbd687630cd02ce1d",extraData:null,path:"pages/index/index"},authIssue:["本确认书由您向财付通支付科技有限公司（下称“财付通”）出具，具有授权之法律效力。请您务必审慎阅读、充分理解本确认书各条款内容，特别是免除或者限制责任的条款，前述条款可能以加粗字体显示，您应重点阅读。除非您已阅读并接受本确认书所有条款，否则您无权使用微信支付的自动续费、自动缴费、自动扣款等服务。您同意本确认书即视为您已向财付通提供自动续费和免密扣款授权，并自愿承担由此导致的一切法律后果。如您有任何疑问，应向财付通客服（电话：95017）咨询。","您确认并不可撤销地授权北京猫眼文化科技有限公司公司（以下简称为“商户”）向财付通发出扣款指令，财付通即可在不验证您的支付密码、短信动态码等信息的情况下直接从您的银行账户或微信支付账户中扣划商户指定的款项至商户指定账户。","财付通会在您点击同意本《扣款授权确认书》时验证您的支付密码，你输入支付密码即视为您授权财付通可依据商户的交易指令从您的银行账户或微信支付账户中扣划商户指定的款项至商户指定账户，且财付通后续再扣款时，将无需再验证您的支付密码、短信动态码等信息。","在任何情况下，只要商户向财付通发出支付指令，财付通就可按照该指令进行资金扣划，财付通对商户支付指令的正确性、合法性、完整性、真实性不承担任何法律责任，相关法律责任由您和商户自行承担。","您在扣款账户内必须预留有足够的资金余额，否则因账户余额不足导致无法及时扣款或扣款错误、失败的，一切责任由您自行承担。因不可归责于财付通的事由，导致的不能及时划付款项、划账错误等责任与财付通无关。","您确认，因商户的原因导致您遭受经济损失的，由您与商户协商解决，与财付通无关。"],hideAuthIssue:!0},onLoad:function(){var t=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function r(n,o){try{var s=e[n](o),i=s.value}catch(t){return void a(t)}if(!s.done)return Promise.resolve(i).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(i)}("next")}))}}(regeneratorRuntime.mark((function a(){return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,a.next=3,require.async("../cinemasub/scripts/modal.js");case 3:t.modal=a.sent,a.next=9;break;case 6:a.prev=6,a.t0=a.catch(0),t.reportError(a.t0);case 9:return t.modal(t,{deleteContract:{}}),a.next=12,require.async("../../pages/order/scripts/papay").catch((function(e){t.reportError(e)}));case 12:t._papay=a.sent,t._papay.queryPapay().then((function(e){var a=e.errMsg,r="SUCCESS"===e.data.result;a?t.toast(a):(t.setData({canUseNavigator:t.canUseNavigator(),applyStatus:r}),r?t.stats("b_rc1t95kz"):(t.stats("b_vtmsbr27"),t.requestContract()))})),e.on("show",t.onAppShow);case 15:case"end":return a.stop()}}),a,t,[[0,6]])})))()},onHide:function(){clearTimeout(this.timeout)},onUnload:function(){e.off("show",this.onAppShow),this.timeout&&clearTimeout(this.timeout)},onAppShow:function(t){"SUCCESS"===e.getPropSafely("referrerInfo.extraData.return_code",t,"FAIL")&&this.setData({applyStatus:!0,papayMiniProgram:{}})},canUseNavigator:function(){var a=e.getPropSafely("$systemInfo.SDKVersion",e);return!!a&&t(a,"2.0.7")>=0},gotoApply:function(){this.data.papayMiniProgram.extraData&&wx.navigateToMiniProgram(this.data.papayMiniProgram)},requestContract:function(){var t=this;e.request().post("/proxy/wxpapay/contract").header({"x-host":"http://trade.pay.vip.sankuai.com"}).send({userId:e.$user.userId}).end().then((function(t){return t.body})).then((function(a){var r=a.data,n=a.success,o=a.error,s=a.errMsg;if(n){var i=t.data.papayMiniProgram,u=r.appId,c=r.mchId,p=r.planId,h=r.contractCode,d=r.requestSerial,l=r.contractDisplayAccount,f=r.notifyUrl,m=r.sign,y=r.timestamp;i.extraData={appid:u,mch_id:c,plan_id:p,contract_code:h,request_serial:d,contract_display_account:l,notify_url:f,sign:m,timestamp:y},t.setData({papayMiniProgram:i}),e.papayStatusChange=!0}else t.timeout||t.toast(s||o.message),t.timeout=setTimeout(t.requestContract,5e3),t.reportError({res:a,message:"核心业务-免密支付request contract 错误"})})).catch((function(e){t.handleError(e)}))},onTapDeleteContract:function(){this.stats("b_ww431uho"),this.setData({showDeleteModal:!0})},onDeleteContractCancel:function(){this.setData({showDeleteModal:!1})},onDeleteContractConfirm:function(){var t=this;this.setData({showDeleteModal:!1}),e.request().post("/proxy/wxpapay/terminate").header({"x-host":"http://trade.pay.vip.sankuai.com"}).send({userId:e.$user.userId}).end().then((function(t){return t.body})).then((function(a){var r=a.success,n=(a.error,a.data),o=a.errMsg;r&&"SUCCESS"===n.result?(wx.showToast({icon:"success",title:"解约成功",duration:1500}),t.setData({applyStatus:!1}),t.timeout=setTimeout(t.requestContract,6e3),e.papayStatusChange=!0):(t.toast(o||"解约失败，请稍后重试"),t.reportError({body:a,message:"核心业务-免密支付解约失败"}))})).catch((function(e){return t.handleError(e)}))},showAuthIssue:function(){this.setData({hideAuthIssue:!1})},hideAuthIssue:function(){this.setData({hideAuthIssue:!0})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/papay/index.js'});require("pages/papay/index.js");