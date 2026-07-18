$gwx40_XC_133=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx40_XC_133 || [];
function gz$gwx40_XC_133_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_XC_133_1)return __WXML_GLOBAL__.ops_cached.$gwx40_XC_133_1
__WXML_GLOBAL__.ops_cached.$gwx40_XC_133_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'box-sizing: border-box;height: 132rpx;border-radius: 20rpx;background: #fff;width:100%;display: flex;justify-content: space-between;align-items: center;'])
Z([3,'c-subscribe-button'])
Z([1,true])
Z([3,'abnormal-status'])
Z([3,'https://p1.meituan.net/travelcube/c1e23d86405c826bd64f89caeffd5c6810391.png'])
Z([[9],[[8],'width',[1,'160rpx']],[[8],'height',[1,'114rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_XC_133_1);return __WXML_GLOBAL__.ops_cached.$gwx40_XC_133_1
}
__WXML_GLOBAL__.ops_set.$gwx40_XC_133=z;
__WXML_GLOBAL__.ops_init.$gwx40_XC_133=true;
var x=['./youxuan-sub-3/f9ae.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_XC_133_1()
var aFTB=_mz(z,'ebdf',['blockStyle',-1,'inlineStyle',0,'lxId',1,'newAdd',1],[],e,s,gg)
var tGTB=_mz(z,'aebi',['isBlockImg',-1,'class',3,'src',1,'webpConf',2],[],e,s,gg)
_(aFTB,tGTB)
_(r,aFTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx40_XC_133";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx40_XC_133();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-3/f9ae.wxml'] = [$gwx40_XC_133, './youxuan-sub-3/f9ae.wxml'];else __wxAppCode__['youxuan-sub-3/f9ae.wxml'] = $gwx40_XC_133( './youxuan-sub-3/f9ae.wxml' );
	;__wxRoute = "youxuan-sub-3/f9ae";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-3/f9ae.js";define("youxuan-sub-3/f9ae.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,S,e=require("./_api.js").qw.getApp,s=require("./_api.js").qw.Component,u=e().yx_req("./7ad3.js"),a=e().yx_req("./1838.js")(e().yx_req("./9af8.js")),r=e().yx_req("./fd1c.js"),B=require("./24f9.js"),n=(e().yx_req("./b8a1.js")(s),e().yx_req("./2873.js")),_=n.subscribeAll,R=n.unsubscribeAll,E=require("./3feb.js"),U=E.getSeckillActivitySubscribeRequest,T=E.getTakeOnSubscribeRequest,C=E.getSkuArriveSubscribeRequest,i=E.getCouponExpirationSubscribeRequest;(S=t||(t={}))[S.STOCK_REMIND=1]="STOCK_REMIND",S[S.CANCEL_STOCK_REMIND=2]="CANCEL_STOCK_REMIND",S[S.TAKE_ON_SUBSCRIBE=3]="TAKE_ON_SUBSCRIBE",S[S.TAKE_ON_UNSUBSCRIBE=4]="TAKE_ON_UNSUBSCRIBE",(0,B.defineComponent)(new function(){this.methods={onTapSubscribeButton:function(){switch(this.data.remindButtonStatus){case 1:case 2:this.subscribeCurrentSku();break;case 3:case 4:this.subscribeSkuTakeOn();break;default:e().page().toast("商品到货会立即通知您")}},subscribeCurrentSku:function(){var t=this;return(0,a.default)(u.mark((function S(){var e,s,a,B,n;return u.wrap((function(S){for(;;)switch(S.prev=S.next){case 0:if(2!==t.data.remindButtonStatus){S.next=12;break}return e=C(t.data.skuId||"",r.SUBSCRIBE_MAJOR_TYPE.MAJOR,r.SKU_ARRIVE_SUBSCRIBE_STATUS.UNSUBSCRIBE),s=U(r.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),i(t.data.skuId||"",r.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),B=[e,s],S.next=8,R(B);case 8:(a=S.sent).success===r.SUBSCRIBE_REQUEST_STATUS.SUCCESS&&a.status===r.SUBSCRIBE_STATUS.UNSUBSCRIBED&&t.setButtonStatus(1),S.next=21;break;case 12:return e=C(t.data.skuId||"",r.SUBSCRIBE_MAJOR_TYPE.MAJOR,r.SKU_ARRIVE_SUBSCRIBE_STATUS.SUBSCRIBE),s=U(r.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),i(t.data.skuId||"",r.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),n=[e,s],S.next=19,_(n);case 19:(a=S.sent).success===r.SUBSCRIBE_REQUEST_STATUS.SUCCESS&&a.status===r.SUBSCRIBE_STATUS.SUBSCRIBED&&t.setButtonStatus(2);case 21:case"end":return S.stop()}}),S)})))()},subscribeSkuTakeOn:function(){var t=this;return(0,a.default)(u.mark((function S(){var e,s,a,B;return u.wrap((function(S){for(;;)switch(S.prev=S.next){case 0:S.t0=t.data.remindButtonStatus,S.next=3===S.t0?3:4===S.t0?11:19;break;case 3:return e=T(t.data.skuId||"",r.SUBSCRIBE_MAJOR_TYPE.MAJOR,r.TAKE_ON_SUBSCRIBE_STATUS.SUBSCRIBE),s=U(r.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),a=i(t.data.skuId||"",r.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),S.next=8,_([e,s,a]);case 8:return(B=S.sent).success===r.SUBSCRIBE_REQUEST_STATUS.SUCCESS&&B.status===r.SUBSCRIBE_STATUS.SUBSCRIBED&&t.setButtonStatus(4),S.abrupt("break",19);case 11:return e=T(t.data.skuId||"",r.SUBSCRIBE_MAJOR_TYPE.MAJOR,r.TAKE_ON_SUBSCRIBE_STATUS.UNSUBSCRIBE),s=U(r.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),a=i(t.data.skuId||"",r.SUBSCRIBE_MAJOR_TYPE.NOT_MAJOR),S.next=16,R([e,s,a]);case 16:return(B=S.sent).success===r.SUBSCRIBE_REQUEST_STATUS.SUCCESS&&B.status===r.SUBSCRIBE_STATUS.UNSUBSCRIBED&&t.setButtonStatus(3),S.abrupt("break",19);case 19:case"end":return S.stop()}}),S)})))()},setButtonStatus:function(t){this.setData({remindButtonStatus:t})}},this.properties={navigationHeight:{type:Number,value:0},remindButtonStatus:{type:Number,value:0},skuId:{type:Number,value:0}},this.data={}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-3/f9ae.js'});require("youxuan-sub-3/f9ae.js");