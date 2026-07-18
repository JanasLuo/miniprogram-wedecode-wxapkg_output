$gwx16_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_19 || [];
function gz$gwx16_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'discount-detail'])
Z([3,'shutDown'])
Z([3,'detail-mask'])
Z([3,'detail-main'])
Z([[7],[3,'supportWenhui']])
Z([[7],[3,'wenhuiActivityUrl']])
Z([[7],[3,'promotionDetails']])
Z([3,'detailItem'])
Z([[6],[[7],[3,'item']],[3,'details']])
Z([3,'text'])
Z([[6],[[7],[3,'detailItem']],[3,'remain']])
Z([[7],[3,'showDiscountTips']])
Z([[2,'&&'],[[7],[3,'preferenceList']],[[2,'>'],[[6],[[7],[3,'preferenceList']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'businessBatchList']],[[2,'>'],[[6],[[7],[3,'businessBatchList']],[3,'length']],[1,0]]])
Z([[7],[3,'businessBatchList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'changeCouponState'])
Z([3,'receiveCoupon'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_19=true;
var x=['./pages/show/detail/components/discount-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_19_1()
var eXE=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var bYE=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var oZE=_mz(z,'scroll-view',['scrollY',-1,'class',4],[],e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,5,e,s,gg)){x1E.wxVkey=1
var h5E=_v()
_(x1E,h5E)
if(_oz(z,6,e,s,gg)){h5E.wxVkey=1
}
h5E.wxXCkey=1
}
var o6E=_v()
_(oZE,o6E)
var c7E=function(l9E,o8E,a0E,gg){
var eBF=_v()
_(a0E,eBF)
var bCF=function(xEF,oDF,oFF,gg){
var cHF=_v()
_(oFF,cHF)
if(_oz(z,11,xEF,oDF,gg)){cHF.wxVkey=1
}
cHF.wxXCkey=1
return oFF
}
eBF.wxXCkey=2
_2z(z,9,bCF,l9E,o8E,gg,eBF,'detailItem','index','text')
return a0E
}
o6E.wxXCkey=2
_2z(z,7,c7E,e,s,gg,o6E,'item','index','')
var o2E=_v()
_(oZE,o2E)
if(_oz(z,12,e,s,gg)){o2E.wxVkey=1
}
var f3E=_v()
_(oZE,f3E)
if(_oz(z,13,e,s,gg)){f3E.wxVkey=1
}
var c4E=_v()
_(oZE,c4E)
if(_oz(z,14,e,s,gg)){c4E.wxVkey=1
var hIF=_v()
_(c4E,hIF)
var oJF=function(oLF,cKF,lMF,gg){
var tOF=_mz(z,'coupon-item',['batchInfo',17,'bind:changeCouponState',1,'bind:receiveCoupon',2],[],oLF,cKF,gg)
_(lMF,tOF)
return lMF
}
hIF.wxXCkey=4
_2z(z,15,oJF,e,s,gg,hIF,'item','index','index')
}
x1E.wxXCkey=1
o2E.wxXCkey=1
f3E.wxXCkey=1
c4E.wxXCkey=1
c4E.wxXCkey=3
_(bYE,oZE)
_(eXE,bYE)
_(r,eXE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/discount-detail/index.wxml'] = [$gwx16_XC_19, './pages/show/detail/components/discount-detail/index.wxml'];else __wxAppCode__['pages/show/detail/components/discount-detail/index.wxml'] = $gwx16_XC_19( './pages/show/detail/components/discount-detail/index.wxml' );
	;__wxRoute = "pages/show/detail/components/discount-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/discount-detail/index.js";define("pages/show/detail/components/discount-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../../../scripts/show/user"),o=(t=e)&&t.__esModule?t:{default:t},n=require("../../scripts/enums"),i=require("miniprogram-computed"),r=getApp();r.MovieComponent({behaviors:[i],properties:{performanceId:{type:Number,value:0},promotional:{type:Object,observer:function(t){var e=t.promotionDetails,o=t.projectGiftVO,n=t.preferenceList,i=t.supportWenhui,r=t.wenhuiActivityUrl,s=t.businessBatchList;this.setData({promotionDetails:e||[],projectGiftVO:o||[],preferenceList:n||[],supportWenhui:i,wenhuiActivityUrl:r,businessBatchList:s||[]})}}},data:{promotionDetails:[],projectGiftVO:null,preferenceList:null,businessBatchList:null,showBottom:!0,scrollTop:0,trueTop:0,supportWenhui:!1,wenhuiActivityUrl:"",typeMapToText:n.typeMapToText},computed:{showDiscountTips:function(t){return t.supportWenhui||t.promotionDetails&&t.promotionDetails.length>0}},methods:{shutDown:function(){this.triggerEvent("shutDiscountDetail")},lookActivity:function(t){var e=t.target.dataset.url;getApp().goto("/pages/showsubs/webview/webview?url="+encodeURIComponent(e))},receiveCoupon:function(t){var e=this,n={activityId:t.detail.activityId,userAgent:"wxapp",clientType:9,projectId:this.data.performanceId},i=(0,o.default)(r.$user)||{};r.request().post("/myshow/ajax/tx/performance/applyDiscountBatch").host("showApi").header({token:i.token,"content-type":"application/json"}).send(n).end().then((function(t){return t.body})).then((function(o){var n=o.code,i=o.msg;200===n?(wx.showToast({title:"领取成功\r\n优惠券正在路上~",icon:"none"}),setTimeout((function(){e.triggerEvent("changeCouponStatus")}),2e3)):403===n?e.goToLogin(t):(wx.showToast({title:i||"领取失败",icon:"none"}),e.triggerEvent("changeCouponStatus"))}))},convertText:function(t){var e=["一","双","三","四","五","六","七","八","九","十"];if(t)return e[t-1]?e[t-1]:t},changeCouponState:function(){this.triggerEvent("changeCouponStatus")},noop:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/discount-detail/index.js'});require("pages/show/detail/components/discount-detail/index.js");