$gwx89_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx89_XC_2 || [];
function gz$gwx89_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx89_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx89_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx89_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share'])
Z([3,'screen-bg'])
Z([3,'widthFix'])
Z([[7],[3,'bgImageUrl']])
Z([1,false])
Z([3,'handleCancel'])
Z([[7],[3,'visible']])
Z([3,'channel-icon'])
Z([3,'https://p0.meituan.net/travelcube/def87c3896750fa0b8654aa05c5b88818086.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx89_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx89_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx89_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx89_XC_2=true;
var x=['./superseckill/share/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx89_XC_2_1()
var oH=_n('view')
_rz(z,oH,'class',0,e,s,gg)
var cI=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(oH,cI)
var oJ=_mz(z,'popup-bottom',['allowClose',4,'bindclosed',1,'visible',2],[],e,s,gg)
var lK=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(oJ,lK)
_(oH,oJ)
_(r,oH)
var aL=_n('weapp-comp-privacy')
_(r,aL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx89_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx89_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['superseckill/share/index.wxml'] = [$gwx89_XC_2, './superseckill/share/index.wxml'];else __wxAppCode__['superseckill/share/index.wxml'] = $gwx89_XC_2( './superseckill/share/index.wxml' );
	;__wxRoute = "superseckill/share/index";__wxRouteBegin = true;__wxAppCurrentFile__="superseckill/share/index.js";define("superseckill/share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/objectSpread2"),a=require("../../@babel/runtime/helpers/defineProperty"),i=e(require("../../npm/@mtfe/mt-weapp-event/lib/index.js")),r=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("superseckill",{privacyMode:!1}),n=require("../../npm/@mtfe/archer/dist/es6/index.js").page,s=require("../../npm/@analytics/wechat-sdk/lib/index.js"),o="SHARE_SUCCESS_REFRESH",l=2,c=3,d=a(a(a({},1,"分享后即可抢购该商品，快分享给小伙伴吧～"),l,"分享即可领取优惠券，快分享给小伙伴吧！"),c,"快分享给小伙伴，让TA帮你助力吧~"),u=getApp();function p(e){var t=e.content,a=e.sec_category;u.owl&&u.owl.error&&u.owl.error.pushError({sec_category:a,content:t,category:"jsError",level:"info"},!0)}n({data:{isShared:!1,pinnedDealGroupId:null,bgImageUrl:"https://p0.meituan.net/travelcube/db08cbbde8e1302237653efa7994f0d9928572.png",visible:!0,defaultShareUrl:"superseckill/pages/index?weburl=https%3A%2F%2Fawp.meituan.com%2Fdfe%2Fbiz-cross-superseckill%2Fweb%2Findex.html&f_userId=0&f_token=0&f_ci=1&f_pos=1&f_finger=1&app_version=1&barcol=ff2727&barfcol=ffffff&from=shareCoupon",tipText:""},onLoad:function(e){u.login();var t=Object.keys(e).reduce((function(t,a){return t[a]=decodeURIComponent(e[a]),t}),{});this.options=t||{},t.bgImageUrl&&this.setData({bgImageUrl:t.bgImageUrl}),this.setData({tipText:t.tipText||d[t.tipEnum]||""})},onShareAppMessage:function(){var e=this,a=this.options,i=a.title,n=a.image,o=a.path,l=a.api,c=a.requestParams,d=a.lxMV,u=a.failMsg,f=a.successMsg;if(r.hideToast(),l){var h=c?JSON.parse(c):{};console.log("请求接口:",l),console.log("请求参数:",h),r.request({url:l,method:"POST",data:h}).then((function(t){var a,i;console.log("分享回调接口:",t),null!=t&&null!==(a=t.data)&&void 0!==a&&null!==(i=a.data)&&void 0!==i&&i.shareSucc?e.setData({isShared:!0,pinnedDealGroupId:h.dealId,successMsg:f}):(r.showToast({icon:"none",title:u||"分享失败，请重新分享"}),p("分享请求失败"))})).catch((function(e){r.showToast({icon:"none",title:"分享失败，请重新分享"}),p("分享请求失败")}))}var g=d&&JSON.parse(d);return console.log("埋点参数:",g),g&&s.moduleView(g.bid,t({},g.lab),{category:g.category,cid:g.cid||"c_daodian_lowcode_g5ygz51w"}),{title:i,imageUrl:n,path:"".concat(o||this.data.defaultShareUrl)}},handleShow:function(){this.setData({visible:!0})},handleCancel:function(){r.navigateBack()},onShow:function(){this.data.isShared&&r.navigateBack()},onUnload:function(){this.data.isShared&&i.default.emit(o,{pinnedDealGroupId:this.data.pinnedDealGroupId,successMsg:this.data.successMsg})}});
},{isPage:true,isComponent:true,currentFile:'superseckill/share/index.js'});require("superseckill/share/index.js");