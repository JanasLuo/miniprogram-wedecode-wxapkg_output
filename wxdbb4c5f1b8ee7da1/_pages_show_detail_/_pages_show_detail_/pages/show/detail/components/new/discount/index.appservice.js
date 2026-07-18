$gwx16_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_38 || [];
function gz$gwx16_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePromotion'])
Z([3,'showDiscountInfo'])
Z([a,[3,'discount '],[[2,'?:'],[[2,'!'],[[7],[3,'hasDiscount']]],[1,'limitDiscount'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'businessBatchNum']],[1,'mb10'],[1,'']]])
Z([[7],[3,'hasDiscount']])
Z([[7],[3,'businessBatchNum']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_38=true;
var x=['./pages/show/detail/components/new/discount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_38_1()
var xGK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oHK=_n('view')
_rz(z,oHK,'class',2,e,s,gg)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,3,e,s,gg)){fIK.wxVkey=1
}
var cJK=_v()
_(oHK,cJK)
if(_oz(z,4,e,s,gg)){cJK.wxVkey=1
}
fIK.wxXCkey=1
cJK.wxXCkey=1
_(xGK,oHK)
_(r,xGK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/discount/index.wxml'] = [$gwx16_XC_38, './pages/show/detail/components/new/discount/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/discount/index.wxml'] = $gwx16_XC_38( './pages/show/detail/components/new/discount/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/discount/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/discount/index.js";define("pages/show/detail/components/new/discount/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){if(Array.isArray(t)){for(var n=0,e=Array(t.length);n<t.length;n++)e[n]=t[n];return e}return Array.from(t)}var n=require("miniprogram-computed"),e=require("../../../scripts/enums").typeMapToText,o=getApp(),i={AVAILABLE:1,RECEIVED:2,ROBBED:3};o.MovieComponent({behaviors:[n],properties:{promotional:{type:Object}},data:{showName:"",nameMore:!1,openName:!1,showMask:!1,typeMapToText:e},ready:function(){this.triggerEvent("statsView"),this.setShowMask()},computed:{hasDiscount:function(t){var n=(t.promotional||{}).promotionDetails;return n&&n.length>0},sliceDiscountList:function(t){var n=(t.promotional||{}).promotionDetails;return n&&n.length>0?n.slice(0,2):[]},businessBatchNum:function(t){return t.promotional&&t.promotional&&t.promotional.businessBatchList&&t.promotional.businessBatchList.length||0},getbusinessBatchList:function(n){if(!n.promotional||!n.promotional.businessBatchList)return[];var e=n.promotional.businessBatchList.filter((function(t){return 2!==t.type})).reduce((function(t,n){return t.find((function(t){return t.batchId===n.batchId}))||(n.receive=1!==n.status,t=t.concat(n)),t}),[]),o=n.promotional.businessBatchList.filter((function(t){return 2===t.type}));if(0===o.length)return e;var i=o.filter((function(t){return 1===t.status})),r=i.length>0?[{type:2,couponTagStr:i.length+"张兑换券",status:1}]:[],s=o.filter((function(t){return 2===t.status})),u=s.length>0?[{type:2,couponTagStr:s.length+"张兑换券",status:2,receive:!0}]:[],a=e.filter((function(t){return 1===t.status})),c=e.filter((function(t){return 2===t.status}));return[].concat(r,t(a),u,t(c))},canReceive:function(t){return!!t.businessBatchNum&&t.promotional.businessBatchList.some((function(t){return![i.RECEIVED,i.ROBBED].includes(t.status)}))}},methods:{togglePromotion:function(){this.triggerEvent("popupDiscountDetail")},setShowMask:function(){var t=this;wx.createSelectorQuery().in(this).select("#discountTagCon").boundingClientRect((function(n){if(n){var e=wx.getSystemInfoSync().windowWidth-80,o=!1;n.width>e&&(o=!0),t.setData({showMask:o})}})).exec()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/discount/index.js'});require("pages/show/detail/components/new/discount/index.js");