$gwx45_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_124 || [];
function gz$gwx45_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'cartSkuNum']])
Z([3,'gotoCartLanding'])
Z([3,'cart'])
Z([3,'cart-icon'])
Z([3,'https://p0.meituan.net/mpe/2b9fcf2cf9c6dcf6666b77020c3957a644783.png'])
Z([3,'display: flex'])
Z([[9],[[8],'height',[1,'146rpx']],[[8],'width',[1,'146rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_124=true;
var x=['./youxuan-sub-2/a144.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_124_1()
var xKMB=_v()
_(r,xKMB)
if(_oz(z,0,e,s,gg)){xKMB.wxVkey=1
var oLMB=_mz(z,'view',['catch:tap',1,'class',1,'id',2],[],e,s,gg)
var fMMB=_mz(z,'aebi',['src',4,'style',1,'webpConf',2],[],e,s,gg)
_(oLMB,fMMB)
_(xKMB,oLMB)
}
xKMB.wxXCkey=1
xKMB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/a144.wxml'] = [$gwx45_XC_124, './youxuan-sub-2/a144.wxml'];else __wxAppCode__['youxuan-sub-2/a144.wxml'] = $gwx45_XC_124( './youxuan-sub-2/a144.wxml' );
	;__wxRoute = "youxuan-sub-2/a144";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/a144.js";define("youxuan-sub-2/a144.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,a=e().yx_req("./7ad3.js"),n=e().yx_req("./1838.js")(e().yx_req("./9af8.js")),r=require("./24f9.js"),i=e().yx_req("./2ed2.js");e().yx_req("./8fe4.js"),e().yx_req("./b8a1.js")(t);var s=e();(0,r.defineComponent)({options:{virtualHost:!0},properties:{canJump:{type:Boolean,value:!1},pageName:{type:String,value:""}},data:{cartSkuNum:0},pageLifetimes:{show:function(){this.triggerEvent("hide")}},attached:function(){i.log.info("<cart>购物车icon符合漏出"),this.setData({cartSkuNum:s.$cart.cartTotalNum}),this.changeNumBindThis=this.changeNum.bind(this),s.$event.on(s.$event.CONTANTS.CARTTOTALNUM_CHANGE,this.changeNumBindThis)},detached:function(){i.log.info("<cart>购物车消失"),s.$event.off(s.$event.CONTANTS.CARTTOTALNUM_CHANGE,this.changeNumBindThis)},methods:{changeNum:function(e){this.setData({cartSkuNum:e.totalItemCounts})},gotoCartLanding:function(){var e=this;return(0,n.default)(a.mark((function t(){var n,r,i;return a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s.$lxLog.mc("b_youxuan_0eq6kxcj_mc",{extra_param:-999}),r=n="E",!e.data.canJump){t.next=24;break}t.prev=4,t.next=13;break;case 10:t.t0=t.sent,t.next=14;break;case 13:t.t0={};case 14:i=t.t0,i.experiments,r=n,t.next=23;break;case 20:t.prev=20,t.t1=t.catch(4);case 23:"orderDetail"===e.data.pageName?e.triggerEvent("cilckCartFloat",{ABRes:r}):"pickUpShare"===e.data.pageName&&e.triggerEvent("cilckCartFloatForLanding",{ABRes:r});case 24:case"end":return t.stop()}}),t,null,[[4,20]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/a144.js'});require("youxuan-sub-2/a144.js");