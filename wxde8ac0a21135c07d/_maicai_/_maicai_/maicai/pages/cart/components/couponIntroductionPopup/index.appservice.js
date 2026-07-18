$gwx61_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_86 || [];
function gz$gwx61_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onHided'])
Z([3,'closePopup'])
Z([3,'stopPropagation'])
Z([1,true])
Z([3,'bottom'])
Z([3,'coupon-intro-container'])
Z(z[1])
Z([3,'title-img'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/close-modal.51f4fb.png'])
Z([3,'onMvReport'])
Z([3,'b_chaoshi_fzcs3gox_mv'])
Z([3,'content'])
Z([3,'onCouponUse'])
Z([[7],[3,'couponCardInfo']])
Z([[8],'bizType',[1,1]])
Z([3,'border:1rpx solid rgba(0,0,0,0.08);box-shadow:none;'])
Z([3,'width:430rpx;overflow:hidden;'])
Z([[6],[[7],[3,'usefulSkus']],[3,'length']])
Z([[7],[3,'usefulSkus']])
Z([3,'onSelectSku'])
Z([1,1])
Z([3,'sku-item'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'couponCardInfo']],[3,'couponCode']])
Z([[6],[[7],[3,'uselessSkus']],[3,'length']])
Z([[7],[3,'uselessSkus']])
Z(z[19])
Z([1,2])
Z(z[21])
Z(z[22])
Z(z[23])
Z([3,'openCouponPop'])
Z([3,'view-all'])
Z([3,'right-i'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/coupon-intro-arrow.b14cb6.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_86=true;
var x=['./maicai/pages/cart/components/couponIntroductionPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_86_1()
var o6EB=_mz(z,'popup',['bind:after-leave',0,'bind:close',1,'catchtouchmove',1,'show',2,'type',3],[],e,s,gg)
var x7EB=_n('view')
_rz(z,x7EB,'class',5,e,s,gg)
var o8EB=_mz(z,'image',['bind:tap',6,'class',1,'src',2],[],e,s,gg)
_(x7EB,o8EB)
var f9EB=_mz(z,'mv-component',['bindmvReport',9,'mvBid',1],[],e,s,gg)
var c0EB=_n('view')
_rz(z,c0EB,'class',11,e,s,gg)
var cCFB=_mz(z,'coupon-item-in-cart',['bind:use',12,'coupon',1,'couponParams',2,'couponItemStyleStr',3,'instructionStyleStr',4],[],e,s,gg)
_(c0EB,cCFB)
var hAFB=_v()
_(c0EB,hAFB)
if(_oz(z,17,e,s,gg)){hAFB.wxVkey=1
var oDFB=_n('scroll-view')
oDFB.attr['scrollX']=true
var lEFB=_v()
_(oDFB,lEFB)
var aFFB=function(eHFB,tGFB,bIFB,gg){
var xKFB=_mz(z,'couponGoodsCard',['bind:selectSku',19,'cardType',1,'class',2,'info',3,'remindCouponCode',4],[],eHFB,tGFB,gg)
_(bIFB,xKFB)
return bIFB
}
lEFB.wxXCkey=4
_2z(z,18,aFFB,e,s,gg,lEFB,'item','index','')
_(hAFB,oDFB)
}
var oBFB=_v()
_(c0EB,oBFB)
if(_oz(z,24,e,s,gg)){oBFB.wxVkey=1
var oLFB=_n('scroll-view')
oLFB.attr['scrollX']=true
var fMFB=_v()
_(oLFB,fMFB)
var cNFB=function(oPFB,hOFB,cQFB,gg){
var lSFB=_mz(z,'couponGoodsCard',['bind:selectSku',26,'cardType',1,'class',2,'info',3,'remindCouponCode',4],[],oPFB,hOFB,gg)
_(cQFB,lSFB)
return cQFB
}
fMFB.wxXCkey=4
_2z(z,25,cNFB,e,s,gg,fMFB,'item','index','')
_(oBFB,oLFB)
}
var aTFB=_mz(z,'view',['bind:tap',31,'class',1],[],e,s,gg)
var tUFB=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(aTFB,tUFB)
_(c0EB,aTFB)
hAFB.wxXCkey=1
hAFB.wxXCkey=3
oBFB.wxXCkey=1
oBFB.wxXCkey=3
_(f9EB,c0EB)
_(x7EB,f9EB)
_(o6EB,x7EB)
_(r,o6EB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/pages/cart/components/couponIntroductionPopup/index.wxml'] = [$gwx61_XC_86, './maicai/pages/cart/components/couponIntroductionPopup/index.wxml'];else __wxAppCode__['maicai/pages/cart/components/couponIntroductionPopup/index.wxml'] = $gwx61_XC_86( './maicai/pages/cart/components/couponIntroductionPopup/index.wxml' );
	;__wxRoute = "maicai/pages/cart/components/couponIntroductionPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/pages/cart/components/couponIntroductionPopup/index.js";define("maicai/pages/cart/components/couponIntroductionPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../../mt-app-adaptor").getApp,e=(0,require("../../../../npm/@babel/runtime/helpers/interopRequireDefault.js").default)(require("../../lxReport.js")),t=require("../../../../utils/component.js"),u=require("../../../../utils/parse.js").parse,p=o();t(new function(){this.methods={onMvReport:function(){var o=this.data,t=o.couponCardInfo,u=o.guideType,p=o.couponType;e.default.showCouponIntroductionPopMv({coupon_type:u||"",coupon_activity_type:p||"",coupon_code:null==t?void 0:t.couponCode})},onCouponUse:function(o){var t;this.triggerEvent("closePopup");var u=this.data,p=u.couponCardInfo,n=u.guideType,i=u.couponType;e.default.tapCouponMc({button_text:(null==o||null===(t=o.detail)||void 0===t?void 0:t.btnLabel)||"",coupon_type:n||"",coupon_activity_type:i||"",coupon_code:null==p?void 0:p.couponCode})},onSelectSku:function(o){if(null==o?void 0:o.detail)if(this.noCouponInfo)p.page().toast("当前网络信号弱，请点击右上角关闭按钮并重试");else{var t=o.detail,u=t.operateCartParams,n=t.skuId,i=t.cardType,a=t.clickStatus;this.triggerEvent("selectSku",u);var s=this.data,c=s.couponCardInfo,r=s.guideType,l=s.couponType;e.default.selectSkuMc({sku_id:n,card_type:i,coupon_type:r||"",coupon_activity_type:l||"",coupon_code:null==c?void 0:c.couponCode,click_status:a})}else p.page().toast("当前网络信号弱，请重试")},openCouponPop:function(){this.triggerEvent("closePopup",{withOpenCouponPop:!0});var o=this.data,t=o.couponCardInfo,u=o.guideType,p=o.couponType;e.default.tapAllCouponMc({coupon_type:u||"",coupon_activity_type:p||"",coupon_code:null==t?void 0:t.couponCode})},closePopup:function(){this.triggerEvent("closePopup")}},this.properties={info:{type:Object,observer:function(o){if(!(null==o?void 0:o.couponCardInfo))return this.noCouponInfo=!0,void p.page().toast("当前网络信号弱，请点击右上角关闭按钮并重试");this.noCouponInfo=!1;var e=JSON.parse(o.couponCardInfo)||{},t=e.gatherSimpleTip,n=e.reachThreshold;t&&(e.gatherSimpleTip=u("<text>"+t+"</text>")),e.ifGhostBtn=!!n,this.setData({couponCardInfo:e,usefulSkus:(null==o?void 0:o.usefulSkus)||[],uselessSkus:(null==o?void 0:o.uselessSkus)||[]})}},guideType:{type:Number,value:0},couponType:{type:Number,value:0}},this.data={couponCardInfo:{},usefulSkus:[],uselessSkus:[]}});
},{isPage:false,isComponent:true,currentFile:'maicai/pages/cart/components/couponIntroductionPopup/index.js'});require("maicai/pages/cart/components/couponIntroductionPopup/index.js");