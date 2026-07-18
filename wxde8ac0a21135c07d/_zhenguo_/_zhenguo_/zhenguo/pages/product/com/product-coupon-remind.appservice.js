$gwx29_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_65 || [];
function gz$gwx29_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowBottomRemind']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_65=true;
var x=['./zhenguo/pages/product/com/product-coupon-remind.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_65_1()
var c5N=_v()
_(r,c5N)
if(_oz(z,0,e,s,gg)){c5N.wxVkey=1
}
c5N.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/product/com/product-coupon-remind.wxml'] = [$gwx29_XC_65, './zhenguo/pages/product/com/product-coupon-remind.wxml'];else __wxAppCode__['zhenguo/pages/product/com/product-coupon-remind.wxml'] = $gwx29_XC_65( './zhenguo/pages/product/com/product-coupon-remind.wxml' );
	;__wxRoute = "zhenguo/pages/product/com/product-coupon-remind";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/product/com/product-coupon-remind.js";define("zhenguo/pages/product/com/product-coupon-remind.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,n=require("../../../npm/@mtfe/weapp-privacy-api/index.js").default,i=require("../../../npm/apis/phx.js"),a=(e=require("../../../npm/core/io.js"))&&e.__esModule?e:{default:e};t({properties:{benefit:Object,productId:Number},data:{message:"",isShowRemind:!1,isShowBottomRemind:!1},lifetimes:{attached:function(){var e=(this.properties||{}).benefit;if(console.log("benefit...",e),e&&"save_money_card"!==e.marketplaceKey){var t=(e&&e.detailRemindInfo||{}).bottomRemindBannerInfo;this.setData({isShowBottomRemind:!!t,iconUrl:t&&t.iconUrl,majorMessage:t&&t.majorMessage,subMessage:t&&t.subMessage,subtitle:t&&t.subtitle,url:t&&t.url,isDeadLine:t&&5==t.type}),t&&t.deadLine&&(this._deadline=t.deadLine,this.setupInterval())}},detached:function(){this._interval&&clearInterval(this._interval)}},methods:{bindCloseTap:function(){this.setData({isShowBottomRemind:!1})},bindLinkTap:function(){var e=getApp.default&&getApp.default(),t=e?e.phxNavigator.getUrl("web"):"/zhenguo/pages/web/web",i=/case/.test(t)?"&":"?";n.navigateTo({url:""+t+i+"openUrl="+this.data.url})},getCouponRemind:function(){var e=this;(0,i.phxIOWrap)(a.default.post("/benefit/api/v1/discountRemind/query",{productId:this.properties.productId})).then((function(t){t&&(e.setData({message:t.majorMessage,isShowRemind:!0}),t.deadLine&&(e._deadline=t.deadLine,e.setupInterval()))}))},setupInterval:function(){var e=this;this._interval=setInterval((function(){var t=(e._deadline-Date.now())/1e3,n=parseInt(t/3600),i=parseInt((t-3600*n)/60),a=parseInt(t-3600*n-60*i),s=function(e){return("0"+e).slice(-2)};e.setData({second:s(a),minute:s(i),hour:s(n)})}),1e3)}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/pages/product/com/product-coupon-remind.js'});require("zhenguo/pages/product/com/product-coupon-remind.js");