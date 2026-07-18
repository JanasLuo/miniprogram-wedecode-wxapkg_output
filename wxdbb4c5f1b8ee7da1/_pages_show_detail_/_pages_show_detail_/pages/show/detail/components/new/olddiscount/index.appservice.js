$gwx16_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_41 || [];
function gz$gwx16_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'togglePromotion'])
Z([3,'showDiscountInfo'])
Z([a,[3,'tagCon '],[[2,'?:'],[[7],[3,'showMask']],[1,'scroll'],[1,'']]])
Z([3,'discountTagCon'])
Z([[7],[3,'discountNum']])
Z([[7],[3,'setTicketNum']])
Z([[7],[3,'businessBatchNum']])
Z([[7],[3,'showMask']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_41=true;
var x=['./pages/show/detail/components/new/olddiscount/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_41_1()
var aPK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eRK=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,4,e,s,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(eRK,oTK)
if(_oz(z,5,e,s,gg)){oTK.wxVkey=1
}
var xUK=_v()
_(eRK,xUK)
if(_oz(z,6,e,s,gg)){xUK.wxVkey=1
}
bSK.wxXCkey=1
oTK.wxXCkey=1
xUK.wxXCkey=1
_(aPK,eRK)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,7,e,s,gg)){tQK.wxVkey=1
}
tQK.wxXCkey=1
_(r,aPK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/new/olddiscount/index.wxml'] = [$gwx16_XC_41, './pages/show/detail/components/new/olddiscount/index.wxml'];else __wxAppCode__['pages/show/detail/components/new/olddiscount/index.wxml'] = $gwx16_XC_41( './pages/show/detail/components/new/olddiscount/index.wxml' );
	;__wxRoute = "pages/show/detail/components/new/olddiscount/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/new/olddiscount/index.js";define("pages/show/detail/components/new/olddiscount/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("miniprogram-computed"),o=getApp(),n={AVAILABLE:1,RECEIVED:2,ROBBED:3};o.MovieComponent({behaviors:[t],properties:{promotional:Object},data:{showName:"",nameMore:!1,openName:!1,showMask:!1},ready:function(){this.triggerEvent("statsView"),this.setShowMask()},computed:{discountNum:function(t){return t.promotional&&t.promotional&&t.promotional.discountList&&t.promotional.discountList.length||0},setTicketNum:function(t){return t.promotional&&t.promotional&&t.promotional.setTicketList&&t.promotional.setTicketList.length||0},businessBatchNum:function(t){return t.promotional&&t.promotional&&t.promotional.businessBatchList&&t.promotional.businessBatchList.length||0},getbusinessBatchList:function(t){return t.promotional&&t.promotional.businessBatchList?t.promotional.businessBatchList.reduce((function(t,o){return t.find((function(t){return t.batchId===o.batchId}))||(t=t.concat(o)),t}),[]):[]},canReceive:function(t){return!!t.businessBatchNum&&t.promotional.businessBatchList.some((function(t){return![n.RECEIVED,n.ROBBED].includes(t.status)}))}},methods:{togglePromotion:function(){this.triggerEvent("popupDiscountDetail")},setShowMask:function(){var t=this;wx.createSelectorQuery().in(this).select("#discountTagCon").boundingClientRect((function(o){if(o){var n=wx.getSystemInfoSync().windowWidth-80,i=!1;o.width>n&&(i=!0),t.setData({showMask:i})}})).exec()}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/new/olddiscount/index.js'});require("pages/show/detail/components/new/olddiscount/index.js");