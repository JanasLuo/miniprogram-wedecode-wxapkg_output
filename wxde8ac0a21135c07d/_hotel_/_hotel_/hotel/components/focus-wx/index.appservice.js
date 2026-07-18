$gwx35_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_22 || [];
function gz$gwx35_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[2,'==='],[[7],[3,'type']],[1,1]])
Z([3,'clickContactWx'])
Z([3,'moduleMV'])
Z([[2,'==='],[[7],[3,'type']],[1,2]])
Z(z[2])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_22=true;
var x=['./hotel/components/focus-wx/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_22_1()
var hAG=_v()
_(r,hAG)
if(_oz(z,0,e,s,gg)){hAG.wxVkey=1
var oBG=_v()
_(hAG,oBG)
if(_oz(z,1,e,s,gg)){oBG.wxVkey=1
var oDG=_mz(z,'type-embed',['bind:clickContactWx',2,'bind:moduleMV',1],[],e,s,gg)
_(oBG,oDG)
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,4,e,s,gg)){cCG.wxVkey=1
var lEG=_mz(z,'type-float',['bind:clickContactWx',5,'bind:moduleMV',1],[],e,s,gg)
_(cCG,lEG)
}
oBG.wxXCkey=1
oBG.wxXCkey=3
cCG.wxXCkey=1
cCG.wxXCkey=3
}
hAG.wxXCkey=1
hAG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/focus-wx/index.wxml'] = [$gwx35_XC_22, './hotel/components/focus-wx/index.wxml'];else __wxAppCode__['hotel/components/focus-wx/index.wxml'] = $gwx35_XC_22( './hotel/components/focus-wx/index.wxml' );
	;__wxRoute = "hotel/components/focus-wx/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/focus-wx/index.js";define("hotel/components/focus-wx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=(require("../../npm/regenerator-runtime/runtime.js"),require("../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"));function t(e,i,t,a,d,n,r){try{var c=e[n](r),o=c.value}catch(e){return void t(e)}c.done?i(o):Promise.resolve(o).then(a,d)}var a={ORDER_DETAIL:"https://mp.weixin.qq.com/s?__biz=NjYxNTI5NjIx&mid=2744549611&idx=1&sn=9ca65d33cc579bad08c1fa85079a2271&chksm=2933f3911e447a87cd5fe124eafe3f1a0d7a9661b4e3097f09942473967a31072ec20690a159#rd",ORDER_LIST:"https://mp.weixin.qq.com/s?__biz=NjYxNTI5NjIx&mid=2744549351&idx=1&sn=ba8c3b3c6cfc886eba656f83338502ed&chksm=29330c9d1e44858b37c7a745241861f58c58fc952ceb043760d023162e02e67fc35ae5c11d70#rd"},d={ORDER_DETAIL:"https://mp.weixin.qq.com/s?__biz=NjYxNTI5NjIx&mid=2744549088&idx=1&sn=201f0a21d9e8a7a4990c986847b1bf7e&chksm=29330d9a1e44848cf85bf2c3c26b77d8eb0d361f872331e593717110c72e905ee5836dfe0b44#rd",ORDER_LIST:"https://mp.weixin.qq.com/s?__biz=NjYxNTI5NjIx&mid=2744548795&idx=1&sn=1e7d929fc18b2e942b8c2a5de3da092f&chksm=29330ec11e4487d70b45eb6f7767fcfce24590edfe0ac65d35d723c18b4580c01bf035474ef3#rd"},n={ORDER_DETAIL:"https://mp.weixin.qq.com/s?__biz=NjYxNTI5NjIx&mid=2744545567&idx=1&sn=d9373a68fb0e9b4241445f89ab7661b2&chksm=293302651e448b7381cf441209800c8b9c0c3cf48d0357d0ad294639e78c81bf19492f8682e3#rd"};Component({properties:{title:{type:String,value:"关注“美团”微信公众号"},desc:{type:String,value:"订单通知、活动优惠不错过"},pageSource:{type:String,value:""},type:{type:Number,value:0},goods_id:{type:String,value:"-999"},deal_id:{type:String,value:"-999"},poi_id:{type:String,value:"-999"},order_id:{type:String,value:"-999"}},data:{visible:!1},ready:function(){this.init()},methods:{init:function(){var a,d=this;return(a=e().mark((function t(){var a;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.Nifty.Core.login.login();case 2:a=e.sent,i.Nifty.Core.httpClient.curl({url:"https://wxfans.meituan.com/fans/api/wechat/getFansInfoByUnionId",data:{wechatAppId:"wxc72f01f43da0083b",unionId:a.unionId},notToken:!0}).then((function(e){e.data&&e.data.data&&!e.data.data.isOnline&&d.setData({visible:!0})}));case 4:case"end":return e.stop()}}),t)})),function(){var e=this,i=arguments;return new Promise((function(d,n){var r=a.apply(e,i);function c(e){t(r,d,n,c,o,"next",e)}function o(e){t(r,d,n,c,o,"throw",e)}c(void 0)}))})()},moduleMV:function(){var e=this.data,t=e.goods_id,a=e.deal_id,d=e.poi_id,n=e.order_id;i.Nifty.Core.lx.moduleView("b_tmdy4vkz",{goods_id:t,deal_id:a,poi_id:d,order_id:n})},clickContactWx:function(){var e=this.data,t=e.goods_id,r=e.poi_id,c=e.order_id;i.Nifty.Core.lx.click("b_ent9ofyh",{goods_id:t,poi_id:r,order_id:c});var o=i.Nifty.Core.env.getEnv().hostEnv,s="mt"===o?a[this.data.pageSource]:"dp"===o?n[this.data.pageSource]:d[this.data.pageSource];i.Nifty.Core.navigate.navigateTo("/pages/h5/index",{q:s})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/focus-wx/index.js'});require("hotel/components/focus-wx/index.js");