$gwx46_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_89 || [];
function gz$gwx46_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scale'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isPopupShow']],[[6],[[7],[3,'groupDetail']],[3,'groupSize']]],[[2,'==='],[[7],[3,'userType']],[1,1]]])
Z([a,[3,'popup-content '],[[2,'?:'],[[2,'>'],[[7],[3,'remainStock']],[1,100]],[1,'con-min-height'],[1,'']]])
Z([3,'pay-icon'])
Z([3,'https://p1.meituan.net/travelcube/a8f8c8168a0c2e80e4ba188f20d727ae1370.png'])
Z([[6],[[7],[3,'groupDetail']],[3,'groupExpireTime']])
Z([3,'onCountDownEnd'])
Z(z[5])
Z([1,99])
Z([[2,'<='],[[7],[3,'remainStock']],[1,100]])
Z([3,'bottom-content'])
Z([3,'onShareBtn'])
Z([3,'popup-share-btn-con'])
Z([3,'popupShareButton'])
Z([3,'hover'])
Z([3,'share'])
Z([3,'btn-icon'])
Z([3,'https://p0.meituan.net/travelcube/bcb4bfd1ae4bf7a878cc19a159d29ed81035.png'])
Z([3,'onPopupActived'])
Z([3,'popup-share-mv'])
Z([3,'close'])
Z([3,'payment-popup-close-btn'])
Z([3,'https://p0.meituan.net/scarlett/2fcd40201ae53a9c315579242c64f3db2011.png'])
Z([3,'msgAuthReject'])
Z([1,true])
Z([[7],[3,'isShowSubscribePopup']])
Z(z[24])
Z(z[24])
Z([[4],[[5],[1,'groupMessage']]])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_89=true;
var x=['./pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_89_1()
var x5UB=_mz(z,'popup',['animType',0,'isPopupShow',1],[],e,s,gg)
var o6UB=_n('view')
_rz(z,o6UB,'class',2,e,s,gg)
var h9UB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(o6UB,h9UB)
var f7UB=_v()
_(o6UB,f7UB)
if(_oz(z,5,e,s,gg)){f7UB.wxVkey=1
var o0UB=_mz(z,'goodItemCountdown',['bindonGoodTimeEnd',6,'endTime',1,'limitHours',2],[],e,s,gg)
_(f7UB,o0UB)
}
var c8UB=_v()
_(o6UB,c8UB)
if(_oz(z,9,e,s,gg)){c8UB.wxVkey=1
}
var cAVB=_n('view')
_rz(z,cAVB,'class',10,e,s,gg)
var oBVB=_mz(z,'button',['bindtap',11,'class',1,'data-fromtype',2,'hoverClass',3,'openType',4],[],e,s,gg)
var lCVB=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(oBVB,lCVB)
_(cAVB,oBVB)
var aDVB=_mz(z,'mp-dom-exposure',['bindonActived',18,'className',1],[],e,s,gg)
_(cAVB,aDVB)
_(o6UB,cAVB)
f7UB.wxXCkey=1
f7UB.wxXCkey=3
c8UB.wxXCkey=1
_(x5UB,o6UB)
var tEVB=_mz(z,'image',['bindtap',20,'class',1,'src',2],[],e,s,gg)
_(x5UB,tEVB)
_(r,x5UB)
var eFVB=_mz(z,'msgAuthPopup',['bindmsgAuthReject',23,'fromUIBtn',1,'isPopupShow',2,'justApply',3,'needAvoidBusyTime',4,'subscribeIds',5],[],e,s,gg)
_(r,eFVB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index.wxml'] = [$gwx46_XC_89, './pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index.wxml'];else __wxAppCode__['pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index.wxml'] = $gwx46_XC_89( './pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index.wxml' );
	;__wxRoute = "pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index.js";define("pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../../../@babel/runtime/helpers/interopRequireWildcard").default)(require("../../../../service/statistics/groupDetail"));Component({options:{multipleSlots:!0},properties:{isPopupShow:{type:Boolean,value:!1},groupDetail:{type:Object,value:{}},remainStock:{type:Number,value:0},userType:{type:Number,value:0},groupCheck:{type:Number,value:1}},data:{isShowSubscribePopup:!1},attached:function(){},methods:{close:function(){this.triggerEvent("onClose"),this.setData({isShowSubscribePopup:!0}),e.default.commonReport(e.groupDetailIds.payPopupCloseBtnMC)},onCountDownEnd:function(){this.triggerEvent("onCountDownEnd")},onShareBtn:function(){this.setData({isShowSubscribePopup:!0}),this.triggerEvent("onClose"),e.default.commonReport(e.groupDetailIds.payPopupShareBtnMC)},msgAuthReject:function(){this.setData({isShowSubscribePopup:!1})},onPopupActived:function(){e.default.commonReport(e.groupDetailIds.payPopupMV)}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index.js'});require("pepper/pages/goodDetail/pages/groupDetail/components/paymentSuccessfulPopup/index.js");