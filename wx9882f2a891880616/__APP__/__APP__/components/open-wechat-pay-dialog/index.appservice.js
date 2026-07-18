$gwx_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_21 || [];
function gz$gwx_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleDrawerHide'])
Z([[7],[3,'show']])
Z([3,'10000'])
Z([3,'handleDrawerAppear'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_21=true;
var x=['./components/open-wechat-pay-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_21_1()
var cTH=_mz(z,'drawer',['bind:hideDrawer',0,'visible',1,'zindex',1],[],e,s,gg)
var hUH=_n('appear')
_rz(z,hUH,'bind:appear',3,e,s,gg)
_(cTH,hUH)
_(r,cTH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/open-wechat-pay-dialog/index.wxml'] = [$gwx_XC_21, './components/open-wechat-pay-dialog/index.wxml'];else __wxAppCode__['components/open-wechat-pay-dialog/index.wxml'] = $gwx_XC_21( './components/open-wechat-pay-dialog/index.wxml' );
	;__wxRoute = "components/open-wechat-pay-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/open-wechat-pay-dialog/index.js";define("components/open-wechat-pay-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[9743],{EMkZ:function(e,t,i){var r=i("3+UJ");Component({properties:{visible:{type:Boolean,value:!1},sellerId:{type:String},itemId:{type:String},title:{type:String,value:"卖家未开通微信收款，暂时无法购买"}},data:{show:!1,desc:"卖家开通微信收款功能即可购买，点击按钮提醒卖家"},observers:{visible:function(e){var t=this;setTimeout((function(){t.setData({show:e})}),100),e&&(0,r.Ko)("/idleFishWechatMiniProgram.Page_xyIM_header.Page_xyIM_header_UnPurchaseFloat")}},methods:{handleHide:function(){this.setData({show:!1}),this.triggerEvent("hideDrawer",{})},handleDrawerHide:function(){this.triggerEvent("hideDrawer",{})},handleDrawerAppear:function(){},handleRemindSeller:function(){var e=this;(0,r.ki)("/idleFishWechatMiniProgram.Page_xyIM_header.Page_xyIM_header_Button_UnPurchaseRemind");var t=this.properties,i=t.itemId,a=t.sellerId,n=r.EA.$getUserId();(0,r.Up)({api:"mtop.alibaba.idle.autotrade.trade.data.inner",showErrorToast:!0,data:{scenario:"COMMON_MULTI_ORDER_STATUS_PROCESS#msg",extraParam:JSON.stringify([{itemId:i,senderId:a,fatigue:1,sellerId:a,receiverId:n,imType:"C2C",buyerId:n,taskId:"WTAg234KUmtI"},{itemId:i,senderId:n,fatigue:1,sellerId:a,receiverId:a,imType:"C2C",buyerId:n,taskId:"fvwwm49uA3MU"}])}}).then((function(){(0,r.CF)("提醒成功"),e.handleHide()}))},handleCloseButtonClick:function(){this.handleHide()},handleCopyCode:function(){(0,r.ki)("/idleFishWechatMiniProgram.Page_xyIM_header.Page_xyIM_header_Button_UnPurchase_Copy"),(0,r.b4)({itemId:this.properties.itemId})}}})}},function(e){e.O(0,[9986,2993],(function(){return"EMkZ",e(e.s="EMkZ")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'components/open-wechat-pay-dialog/index.js'});require("components/open-wechat-pay-dialog/index.js");