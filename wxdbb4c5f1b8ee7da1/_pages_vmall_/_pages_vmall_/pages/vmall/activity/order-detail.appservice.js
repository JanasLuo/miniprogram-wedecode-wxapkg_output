$gwx22_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_0 || [];
function gz$gwx22_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoLogistic'])
Z([3,'info-container'])
Z([[7],[3,'logisticsDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_0=true;
var x=['./pages/vmall/activity/order-detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var xC=e_[x[0]].j
var oD=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(r,oD)
_ic(x[1],e_,x[0],e,s,r,gg);
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/activity/order-detail.wxml'] = [$gwx22_XC_0, './pages/vmall/activity/order-detail.wxml'];else __wxAppCode__['pages/vmall/activity/order-detail.wxml'] = $gwx22_XC_0( './pages/vmall/activity/order-detail.wxml' );
	;__wxRoute = "pages/vmall/activity/order-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/activity/order-detail.js";define("pages/vmall/activity/order-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{orderInfo:{},skuList:{},address:null,logisticsDetail:null,faultImage:"https://p0.meituan.net/scarlett/b1ed9c8a648bc978af752f5a36e1f54220039.png"},onLoad:function(e){this.fetchOrderDetail(),this.fetchLogisticsDetail()},fetchOrderDetail:function(){var t=this,s=this.options.vorderId,r=e.$user,o=r.userId,a=r.token;e.request().get("/merchandise/vtrade/service/vorder/detail.json").query({userId:o,vorderId:s}).header({token:a,"content-type":"application/json"}).proxy("api").end().then((function(e){if(e.body.success)return e.body.data;throw new Error(e.error)})).then((function(e){e.created&&(e.created=e.created.split(" ")[0]),e.address&&(e.address.hasValue=Object.keys(e.address).some((function(t){return e.address[t]}))),t.setData({orderInfo:e,skuList:e.skuList&&e.skuList.length&&e.skuList[0],address:e.address.hasValue&&e.address})})).catch((function(e){t.toast("订单数据获取失败~")}))},fetchLogisticsDetail:function(){var t=this,s=this.options.vorderId,r=e.$user,o=r.userId,a=r.token;this.loading(),e.request().get("/logistics/expressTracking").config("loading",!0).header({"x-ta":"true",token:a,userId:o}).query("orderId",s).proxy("api").end().then((function(e){t.loading(!1);var s=e.body,r=s.data;s.success?t.setData({logisticsDetail:r}):t.toast(e.body.errMsg)}))},onPullDownRefresh:function(){this.fetchOrderDetail()},gotoLogistic:function(){var t=this.options.vorderId;e.goto("/pages/vmall/vorder/transport?orderId="+t+"&mode=activity")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/activity/order-detail.js'});require("pages/vmall/activity/order-detail.js");