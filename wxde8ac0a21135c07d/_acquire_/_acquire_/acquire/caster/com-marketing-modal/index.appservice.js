$gwx84_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx84_XC_10 || [];
function gz$gwx84_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preventTouchMove'])
Z([3,'ctr-overlay'])
Z([a,[3,'ctr-modal '],[[2,'+'],[1,'ctr-modal-'],[[7],[3,'couponNum']]]])
Z([3,'ctr-avatar'])
Z([3,'false'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'payResult']],[3,'mchImg']])
Z([[2,'+'],[1,'coupon-box-'],[[7],[3,'couponNum']]])
Z([3,'true'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx84_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx84_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx84_XC_10=true;
var x=['./acquire/caster/com-marketing-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx84_XC_10_1()
var b3=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',2,e,s,gg)
var x5=_mz(z,'image',['class',3,'lazyLoad',1,'mode',2,'src',3],[],e,s,gg)
_(o4,x5)
var o6=_mz(z,'scroll-view',['class',7,'enableFlex',1,'scrollY',2],[],e,s,gg)
_(o4,o6)
_(b3,o4)
_(r,b3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx84_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx84_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['acquire/caster/com-marketing-modal/index.wxml'] = [$gwx84_XC_10, './acquire/caster/com-marketing-modal/index.wxml'];else __wxAppCode__['acquire/caster/com-marketing-modal/index.wxml'] = $gwx84_XC_10( './acquire/caster/com-marketing-modal/index.wxml' );
	;__wxRoute = "acquire/caster/com-marketing-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="acquire/caster/com-marketing-modal/index.js";define("acquire/caster/com-marketing-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../js-lx-config/index").pageMarketingCode,a=require("../js-lx/index").LX,i=require("../js-util/index").log;Component({properties:{payResult:Object},data:{payResult:{},title:"",bottomTip:"",couponList:[],couponNum:0,popUpType:0},attached:function(){var t,a,i,o,e,n;this.setData({payResult:this.properties.payResult||{}}),this.setData({couponList:null===(t=this.data.payResult)||void 0===t||null===(a=t.rightsData)||void 0===a?void 0:a.couponDataVoList}),this.setData({couponNum:null===(i=this.data.payResult)||void 0===i||null===(o=i.rightsData)||void 0===o||null===(e=o.couponDataVoList)||void 0===e?void 0:e.length}),this.setData({popUpType:null===(n=this.data.payResult)||void 0===n?void 0:n.popUpType}),this.setTips(),this.reportMV()},methods:{callback:function(){this.triggerEvent("callback")},hideModal:function(){this.triggerEvent("hideModal")},setTips:function(){var t,a,i="老板送你".concat(null===(t=this.data.payResult)||void 0===t||null===(a=t.rightsData)||void 0===a?void 0:a.couponAmountSum,"元美团好券"),o="",e="";switch(this.data.popUpType){case 10:o="收藏本店并领券",e="优惠券可至【美团-我的-红包卡券】查看并使用\n收藏信息可至【美团-我的-收藏】查看";break;case 20:o="领取优惠并进店逛逛",e="优惠券可至【美团-我的-红包卡券】查看并使用";break;case 21:o="领取优惠",e="优惠券可至【美团-我的-红包卡券】查看并使用";break;case 60:o="开心收下",e="优惠券可至【美团-我的-红包卡券】查看并使用"}this.setData({title:i,btnText:o,bottomTip:e})},reportMV:function(){var o=this.properties.payResult||{},e=null==o?void 0:o.merchantNo,n=this.data.btnText,s=this.getRightsDataPlayId(o);i.info("上报MV-弹框券信息",e,s,n),a.mv(t.couponModal.MV,{button_name:n,play_id:s,merchant_id:e})},getRightsDataPlayId:function(t){var a,i;return(null==t||null===(a=t.rightsData)||void 0===a||null===(i=a.couponDataVoList)||void 0===i?void 0:i.map((function(t){var a=t.playId,i=t.typeName,o=t.amountOrDiscount;return"".concat(a,"_").concat(i,"_").concat(o)})))||[]}}});
},{isPage:false,isComponent:true,currentFile:'acquire/caster/com-marketing-modal/index.js'});require("acquire/caster/com-marketing-modal/index.js");