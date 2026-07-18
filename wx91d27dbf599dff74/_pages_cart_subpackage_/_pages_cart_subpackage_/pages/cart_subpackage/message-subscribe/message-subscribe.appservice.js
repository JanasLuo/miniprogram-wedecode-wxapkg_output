$gwx63_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_2 || [];
function gz$gwx63_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'subscriptionFloor']],[[6],[[7],[3,'subscriptionFloor']],[3,'tips']]],[[6],[[7],[3,'subscriptionFloor']],[3,'buttonText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_2=true;
var x=['./pages/cart_subpackage/message-subscribe/message-subscribe.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_2_1()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart_subpackage/message-subscribe/message-subscribe.wxml'] = [$gwx63_XC_2, './pages/cart_subpackage/message-subscribe/message-subscribe.wxml'];else __wxAppCode__['pages/cart_subpackage/message-subscribe/message-subscribe.wxml'] = $gwx63_XC_2( './pages/cart_subpackage/message-subscribe/message-subscribe.wxml' );
	;__wxRoute = "pages/cart_subpackage/message-subscribe/message-subscribe";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart_subpackage/message-subscribe/message-subscribe.js";define("pages/cart_subpackage/message-subscribe/message-subscribe.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/component.js"),t=require("../../../common/subscriber.js"),s=require("../../cart/pack_jd/common/zw-constant.js"),r=require("../../cart/pack_jd/common/zw-report.js");new e.JDComponent({properties:{subscriptionFloor:{type:Object,value:{tips:"",buttonText:""}},skuNums:{type:Number,value:0},otherSkuNums:{type:Number,value:0},subscribeInfo:{type:Boolean,value:!1},abData_subscribe:{type:Object,value:{buriedStr:"",expId:"",label:""}}},data:{canSubscribe:!1},observers:{subscribeInfo:function(e){this.setData({canSubscribe:e})}},ready:function(){r.REPORT.exposure({eid:s.CART_SUBSCRIBEEXPO_EXPO,eparam:{touchstone_expids:this.data.abData_subscribe.buriedStr}})},methods:{goSubscribe:function(){var e=this;if(r.REPORT.click({eid:s.CART_SUBSCRIBEEXPO_CLK,eparam:{touchstone_expids:this.data.abData_subscribe.buriedStr}}),this.data.canSubscribe)try{(0,t.callSubscribe)(function(t,c){console.log("get subscribe success=====>",t),0==t?(e.toast.show({page:e.page,icon:e.toast.ICON.SUCCESS,content:"订阅成功"}),e.triggerEvent("changSubscribeStatus",!1),r.REPORT.exposure({eid:s.CART_SUBSCRIBERESULTEXPO_EXPO,eparam:{touchstone_expids:e.data.abData_subscribe.buriedStr}})):1==t?(e.triggerEvent("changSubscribeStatus",!1),console.log("get subscribe reject(不订阅)=====>",t)):console.log("get subscribe reject(订阅消息被封禁等原因)=====>",t)},function(e){console.log("get subscribe fail(订阅消息异常)=====>",e)})}catch(e){console.log("get subscribe error(订阅错误)=====>",e)}}}});
},{isPage:false,isComponent:true,currentFile:'pages/cart_subpackage/message-subscribe/message-subscribe.js'});require("pages/cart_subpackage/message-subscribe/message-subscribe.js");