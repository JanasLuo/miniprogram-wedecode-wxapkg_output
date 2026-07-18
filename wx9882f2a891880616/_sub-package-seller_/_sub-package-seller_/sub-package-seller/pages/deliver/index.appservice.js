$gwx2_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_7 || [];
function gz$gwx2_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-deliver'])
Z([3,'#F7F7F7'])
Z([3,'deliver'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'navMarginRight']],[1,0]],[[2,'==='],[[7],[3,'error']],[1,false]]])
Z([[7],[3,'loading']])
Z([3,'loading'])
Z([[7],[3,'showLoginGuide']])
Z([3,'login-guide'])
Z([3,'margin: 20rpx 0;'])
Z([3,'240'])
Z([3,'https://gw.alicdn.com/imgextra/i2/O1CN01bhPisi1zfQXm709ON_!!6000000006741-2-tps-360-360.png'])
Z(z[9])
Z([3,'loginAndRender'])
Z([3,'login-btn'])
Z([3,'立即登录'])
Z([[2,'==='],[[7],[3,'error']],[1,true]])
Z([3,'handleSenderAddressUpdate'])
Z([[7],[3,'orderId']])
Z([[7],[3,'addressData']])
Z([[9],[[9],[[10],[[7],[3,'addressData']]],[[8],'bizOrderId',[[7],[3,'orderId']]]],[[8],'icTag',[[7],[3,'itemTags']]]])
Z([3,'handleSelfDeliver'])
Z([3,'self-deliver-btn'])
Z([3,'margin-top: 2rpx;'])
Z([3,'22'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01Kz0h9a1J5Vx9BY6Yx_!!6000000000977-2-tps-82-82.png'])
Z([3,'23'])
Z([1,null])
Z(z[26])
Z([[7],[3,'showSelfDeliverDrawer']])
Z([3,'deliverForm'])
Z(z[17])
Z([3,'handleConfirmNoNeedDeliver'])
Z([3,'确认发货后，记得提醒买家尽快确认收货'])
Z([3,'无需寄件提醒'])
Z([[7],[3,'showNoNeedDeliverConfirm']])
Z([3,'handleConfirmDeliver'])
Z([[7],[3,'confirmText']])
Z([[7],[3,'showDeliverConfirm']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_7=true;
var x=['./sub-package-seller/pages/deliver/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_7_1()
var b3=_n('view')
_rz(z,b3,'class',0,e,s,gg)
var x5=_mz(z,'navbar',['backgroundColor',1,'slotName',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,3,e,s,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
_(b3,x5)
var o4=_v()
_(b3,o4)
if(_oz(z,4,e,s,gg)){o4.wxVkey=1
var f7=_n('loading')
_rz(z,f7,'class',5,e,s,gg)
_(o4,f7)
}
else if(_oz(z,6,e,s,gg)){o4.wxVkey=2
var c8=_n('view')
_rz(z,c8,'class',7,e,s,gg)
var h9=_mz(z,'fish-image',['customStyle',8,'height',1,'src',2,'width',3],[],e,s,gg)
_(c8,h9)
var o0=_mz(z,'fish-button',['bind:click',12,'class',1,'text',2],[],e,s,gg)
_(c8,o0)
_(o4,c8)
}
else if(_oz(z,15,e,s,gg)){o4.wxVkey=3
}
else{o4.wxVkey=4
var cAB=_mz(z,'delivery-address',['bind:addressUpdate',16,'orderId',1,'voData',2],[],e,s,gg)
_(o4,cAB)
var oBB=_n('cn-post')
_rz(z,oBB,'props',19,e,s,gg)
var lCB=_mz(z,'view',['bind:tap',20,'class',1],[],e,s,gg)
var aDB=_mz(z,'fish-image',['customStyle',22,'height',1,'src',2,'width',3],[],e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
_(o4,oBB)
var tEB=_mz(z,'common-drawer',['text4Left',26,'text4Right',1,'visible',2],[],e,s,gg)
var eFB=_mz(z,'delivery-form',['id',29,'orderId',1],[],e,s,gg)
_(tEB,eFB)
_(o4,tEB)
var bGB=_mz(z,'common-drawer',['bind:clickRight',31,'desc',1,'title',2,'visible',3],[],e,s,gg)
_(o4,bGB)
var oHB=_mz(z,'common-drawer',['bind:clickRight',35,'desc',1,'visible',2],[],e,s,gg)
_(o4,oHB)
}
o4.wxXCkey=1
o4.wxXCkey=3
o4.wxXCkey=3
o4.wxXCkey=3
_(r,b3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-seller/pages/deliver/index.wxml'] = [$gwx2_XC_7, './sub-package-seller/pages/deliver/index.wxml'];else __wxAppCode__['sub-package-seller/pages/deliver/index.wxml'] = $gwx2_XC_7( './sub-package-seller/pages/deliver/index.wxml' );
	;__wxRoute = "sub-package-seller/pages/deliver/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-seller/pages/deliver/index.js";define("sub-package-seller/pages/deliver/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[7634],{"1eUA":function(e,i,d){var r=d("BDsD"),o=d("3+UJ"),t=d("8ky0");Page({query:{},data:{orderId:"",loading:!0,error:null,showLoginGuide:!1,addressData:{receiverAddressInfo:{},senderAddressInfo:{}},itemTags:"",showSelfDeliverDrawer:!1,showNoNeedDeliverConfirm:!1,confirmCpName:"",confirmMailNo:"",showDeliverConfirm:!1,navMarginRight:0},onLoad:function(e){this.query=e,e.orderId?this.loginAndRender():(0,o.CF)("缺少参数 orderId")},onShow:function(){var e=wx.getMenuButtonBoundingClientRect().left,i=(0,o.E7)(o.OB.screenWidth-e)+16;this.setData({navMarginRight:i})},loginAndRender:function(){var e=this,i=this.query.orderId;o.EA.$ensureLogin((function(){e.setData({orderId:i,loading:!0,showLoginGuide:!1}),e.fetchDeliverRender(i)}),(function(){e.setData({loading:!1,showLoginGuide:!0})}))},handleSenderAddressUpdate:function(e){var i=e.detail;i&&this.setData({addressData:(0,r.pi)((0,r.pi)({},this.data.addressData),{senderAddressInfo:i})})},getValue:function(){var e,i=this.selectComponent("#deliverForm");if(i){var d=i.getValue(),a=(0,r.pi)((0,r.pi)({},d),{addressId:null===(e=this.data.addressData.senderAddressInfo)||void 0===e?void 0:e.addressId,orderId:this.data.orderId});return a.addressId?(0,o.se)(a.mailNo)?a.cpCode?a.cpCode!==t.G||a.otherCpName?a:void(0,o.CF)(t.Y.inputCompany):void(0,o.CF)(t.Y.deliverCompany):void(0,o.CF)(t.Y.deliverNum):void(0,o.CF)(t.Y.address)}},handleSelfDeliver:function(){this.setData({showSelfDeliverDrawer:!0})},handleSubmitSelfDeliver:function(){var e=this.getValue();(0,o.ki)("/idleFishWechatMiniProgram.page_expressDeliver.Button_submit",e),e&&this.setData({confirmCpName:e.cpName,confirmMailNo:e.mailNo,showDeliverConfirm:!0})},handleConfirmDeliver:function(){var e=this,i=this.getValue();wx.showLoading({title:""}),(0,o.Up)({api:"mtop.taobao.idle.logistic.consign.offline",showErrorToast:!0,data:i}).then((function(){wx.hideLoading(),(0,o.CF)("发货成功"),e.handleAfterDeliver()}),(function(){wx.hideLoading({noConflict:!0})}))},fetchDeliverRender:function(e){var i=this;(0,o.Up)({api:"mtop.taobao.idle.logistic.consign.render",data:{orderId:e}}).then((function(e){var d,r,t,a,n,s,l,u=null!==(r=null===(d=e.data.data)||void 0===d?void 0:d.senderAddressInfo)&&void 0!==r?r:{},v=null!==(a=null===(t=e.data.data)||void 0===t?void 0:t.receiverAddressInfo)&&void 0!==a?a:{};if((null===(n=e.data.data)||void 0===n?void 0:n.orderId)&&(null===(s=e.data.data)||void 0===s?void 0:s.redirectUrl))return(0,o.WO)(e.data.data.redirectUrl,{redirect:!0});u.virtual&&(u={}),v.virtual&&(v={}),i.setData({loading:!1,error:!1,addressData:{senderAddressInfo:u,receiverAddressInfo:v},itemTags:null===(l=e.data.data)||void 0===l?void 0:l.itemTags})}),(function(d){i.setData({loading:!1,error:!0},(function(){var i,r,t,a=null!==(t=null===(r=null===(i=d.ret)||void 0===i?void 0:i[0])||void 0===r?void 0:r.split("::"))&&void 0!==t?t:[],n=a[0],s=a[1];"ORDER_ALREADY_DELIVERY"===n?((0,o.CF)("已发货成功，即将自动刷新页面"),setTimeout((function(){(0,o.xN)({orderId:e},!0)}),2e3)):s&&(0,o.CF)(s)}))}))},handleNoNeedDeliver:function(){(0,o.ki)("/idleFishWechatMiniProgram.page_expressDeliver.Button_noExpress",{orderId:this.data.orderId}),this.setData({showNoNeedDeliverConfirm:!0})},handleConfirmNoNeedDeliver:function(){var e=this;wx.showLoading({title:""}),(0,o.Up)({api:"mtop.taobao.idle.logistic.consign.dummy",data:{orderId:this.data.orderId}}).then((function(){wx.hideLoading(),(0,o.CF)("发货成功"),e.handleAfterDeliver()}),(function(){wx.hideLoading()}))},handleAfterDeliver:function(){var e=this;setTimeout((function(){getCurrentPages().length>1?wx.navigateBack():(0,o.xN)({orderId:e.data.orderId},!0)}),500)}})}},function(e){e.O(0,[9986,2993,8622],(function(){return"1eUA",e(e.s="1eUA")})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-seller/pages/deliver/index.js'});require("sub-package-seller/pages/deliver/index.js");