$gwx56_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_24 || [];
function gz$gwx56_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preventTouchMove'])
Z([3,'container'])
Z([[2,'!'],[[7],[3,'showed']]])
Z([[2,'&&'],[[7],[3,'headerImageUrl']],[[2,'>'],[[6],[[7],[3,'headerImageUrl']],[3,'length']],[1,0]]])
Z([3,'header-img'])
Z([[7],[3,'headerImageUrl']])
Z([3,'envelope-area'])
Z([a,[3,'background: '],[[7],[3,'backgroundColor']],[3,';']])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'envelopeList']])
Z([[7],[3,'idx']])
Z([[6],[[7],[3,'item']],[3,'floatValue']])
Z([[6],[[7],[3,'item']],[3,'goToUseBackgroundColor']])
Z([[6],[[7],[3,'item']],[3,'goToUseBackgroundTextColor']])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'integerValue']])
Z([[6],[[7],[3,'item']],[3,'isSpecialDelivery']])
Z([[6],[[7],[3,'item']],[3,'redEnvelopeName']])
Z([[6],[[7],[3,'item']],[3,'showCurrencySymbol']])
Z([[6],[[7],[3,'item']],[3,'showDiscountSymbol']])
Z([[6],[[7],[3,'item']],[3,'termOfValidity']])
Z([[6],[[7],[3,'item']],[3,'useRestrictions']])
Z([3,'onClickAd'])
Z([3,'ad-image'])
Z([[7],[3,'adPicUrl']])
Z([3,'hide'])
Z([3,'close'])
Z([3,'https://p0.meituan.net/waimaiwxapp/5355659b70c52fa2d79297e44b048f7c2521.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_24=true;
var x=['./shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_24_1()
var oXO=_mz(z,'view',['catchtouchmove',0,'class',1,'hidden',1],[],e,s,gg)
var lYO=_n('view')
var aZO=_v()
_(lYO,aZO)
if(_oz(z,3,e,s,gg)){aZO.wxVkey=1
var t1O=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(aZO,t1O)
var e2O=_mz(z,'scroll-view',['scrollY',-1,'class',6,'style',1],[],e,s,gg)
var b3O=_v()
_(e2O,b3O)
var o4O=function(o6O,x5O,f7O,gg){
var h9O=_mz(z,'red-envelope-item',['floatValue',12,'goToUseBackgroundColor',1,'goToUseBackgroundTextColor',2,'index',3,'integerValue',4,'isSpecialDelivery',5,'redEnvelopeName',6,'showCurrencySymbol',7,'showDiscountSymbol',8,'termOfValidity',9,'useRestrictions',10],[],o6O,x5O,gg)
_(f7O,h9O)
return f7O
}
b3O.wxXCkey=4
_2z(z,10,o4O,e,s,gg,b3O,'item','idx','{{idx}}')
_(aZO,e2O)
}
else{aZO.wxVkey=2
var o0O=_mz(z,'image',['bindtap',23,'class',1,'src',2],[],e,s,gg)
_(aZO,o0O)
}
aZO.wxXCkey=1
aZO.wxXCkey=3
aZO.wxXCkey=3
_(oXO,lYO)
var cAP=_mz(z,'image',['bindtap',26,'class',1,'src',2],[],e,s,gg)
_(oXO,cAP)
_(r,oXO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml'] = [$gwx56_XC_24, './shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml'];else __wxAppCode__['shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml'] = $gwx56_XC_24( './shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.wxml' );
	;__wxRoute = "shangou/components/drop-red-envelope-popup/drop-red-envelope-popup";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.js";define("shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../app.js"));var e=require("../../adapter/index.js").wxAPI.navigateTo;Component({properties:{showed:{type:Boolean,value:!1},adPicUrl:{type:String,value:""},headerImageUrl:{type:String,value:""},adRedirectUrl:{type:String,value:""},envelopeList:{type:Array,value:[]},backgroundColor:{type:String,value:""}},data:{},ready:function(){this.bindAdImgShow(),this.bindShowLog()},methods:{bindShowLog:function(){var e=this;this.showObservers=[];try{this.data.envelopeList.forEach((function(r,t){e.showObservers[t]=e.createIntersectionObserver(),e.showObservers[t].relativeTo(".envelope-area").relativeToViewport().observe(".envelope-item-".concat(t),(function(){e.triggerEvent("dropRedShow",{index:t}),e.showObservers[t].disconnect()}))}))}catch(e){console.error("监听模块曝光失败",e)}},bindAdImgShow:function(){var e=this;try{this.showImgObserve=this.createIntersectionObserver(),this.showImgObserve.relativeTo(".envelope-area").relativeToViewport().observe(".ad-image",(function(){e.triggerEvent("onViewAdImg"),e.showImgObserve.disconnect()}))}catch(e){console.error("监听模块曝光失败",e)}},onClickAd:function(){var r=this.data.adRedirectUrl.indexOf("http")>-1;this.triggerEvent("onClickAdImg"),e({url:r?"/pages/web-view/web-view".concat("?redirectUrl=",encodeURIComponent(this.data.adRedirectUrl)):this.data.adRedirectUrl,notNeedAdapter:!1})},hide:function(){this.triggerEvent("dropRedEnvelopePopupHide")}}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.js'});require("shangou/components/drop-red-envelope-popup/drop-red-envelope-popup.js");