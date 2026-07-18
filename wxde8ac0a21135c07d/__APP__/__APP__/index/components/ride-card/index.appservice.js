$gwx_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_24 || [];
function gz$gwx_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'ride-card-icon'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'smartOrder']],[3,'orderPic']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_24=true;
var x=['./index/components/ride-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_24_1()
var oVJ=_v()
_(r,oVJ)
if(_oz(z,0,e,s,gg)){oVJ.wxVkey=1
var lWJ=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(oVJ,lWJ)
}
oVJ.wxXCkey=1
oVJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/components/ride-card/index.wxml'] = [$gwx_XC_24, './index/components/ride-card/index.wxml'];else __wxAppCode__['index/components/ride-card/index.wxml'] = $gwx_XC_24( './index/components/ride-card/index.wxml' );
	;__wxRoute = "index/components/ride-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/components/ride-card/index.js";define("index/components/ride-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../utils/find-page.js"),i=e(require("../../../utils/home-prefetch-req.js")),s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),u=require("../../../npm/@analytics/wechat-sdk/lib/index.js"),o=require("../../../npm/@mtfe/mt-weapp-sdks/index.js").event,d={10:"骑行中",20:"待支付"};Component({properties:{cityId:{type:Number,value:void 0,observer:"onCityIdChange"}},data:{isShow:!1,smartOrder:{}},lifetimes:{attached:function(){this.listenRefresh()},detached:function(){o.off("pt-index-refresh",this.refreshCb)}},pageLifetimes:{show:function(){var e=this;this.getRideCardInfo().then((function(t){e.processedData(t,!0)}))}},methods:{listenRefresh:function(){var e=this;this.refreshCb=n(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.getRideCardInfo().then((function(t){e.processedData(t)}));case 1:case"end":return t.stop()}}),t)}))),o.on("pt-index-refresh",this.refreshCb.bind(this))},onCityIdChange:function(){var e=this;this.getRideCardInfo().then((function(t){e.processedData(t)}))},getRideCardInfo:function(){return n(r().mark((function e(){var t,n;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!i.default.requestFuncPre){e.next=9;break}return e.next=3,i.default.requestFuncPre();case 3:if(e.t0=e.sent,e.t0){e.next=6;break}e.t0={};case 6:return t=e.t0,n=t.data,e.abrupt("return",n);case 9:return e.abrupt("return",{data:{smartOrder:{display:!1,orders:[]}}});case 10:case"end":return e.stop()}}),e)})))()},handleClick:function(e){s.navigateTo({url:e.currentTarget.dataset.url||""}),this.reportMvOrMc("mc")},processedData:function(e){var t=arguments.length>1&&void 0!==arguments[1]&&arguments[1],r=e.data.smartOrder,n=r||{},a=n.display,i=n.orders,s=void 0===i?[]:i;if(a){var u=this.processOrder(s);this.updateData(u,t)}else this.setData({isShow:!1})},processOrder:function(e){return e.map((function(e){var t;return null===(t=e.descList)||void 0===t||t.forEach((function(e){e.className="style".concat(e.style)})),e}))},updateData:function(e,t){var r=this;this.setData({isShow:!0,smartOrder:e[0]},(function(){t&&r.reportMvOrMc("mv")}))},reportMvOrMc:function(e){var r=this.data.smartOrder,n=this.getReportParams(r);"mc"===e?(u.setTagWithCtx((0,a.findPage)(this),"group",{c_qan50600:t({bid:"b_group_jn6u2g77_mc"},n)}),u.moduleClick("b_group_jn6u2g77_mc",n)):u.moduleView("b_group_jn6u2g77_mv",n)},getReportParams:function(e){var t=e.partnerId,r=e.button,n=e.orderId,a=e.status;return{bu_type:t,button_name:r.text,order_status:d[a],order_id:n}}}});
},{isPage:false,isComponent:true,currentFile:'index/components/ride-card/index.js'});require("index/components/ride-card/index.js");