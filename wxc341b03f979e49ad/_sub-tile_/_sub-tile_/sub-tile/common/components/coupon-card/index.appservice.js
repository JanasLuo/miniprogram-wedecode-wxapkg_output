$gwx15_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_8 || [];
function gz$gwx15_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCardClick'])
Z([3,'panel coupon-card-item'])
Z([1,176])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/travelcube/49c9ed31b13492dba932b57f43cfc5562721.png'])
Z([1,702])
Z([[6],[[7],[3,'coupon']],[3,'skuDiscountCouponUpperBound']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_8=true;
var x=['./sub-tile/common/components/coupon-card/index.wxml','../../../../pages/base-component/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_8_1()
var oTC=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var cUC=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var lWC=_mz(z,'lazyload-image',['height',2,'imgMode',1,'imgSrc',2,'width',3],[],e,s,gg)
_(cUC,lWC)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,6,e,s,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
_(r,cUC)
oTC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-tile/common/components/coupon-card/index.wxml'] = [$gwx15_XC_8, './sub-tile/common/components/coupon-card/index.wxml'];else __wxAppCode__['sub-tile/common/components/coupon-card/index.wxml'] = $gwx15_XC_8( './sub-tile/common/components/coupon-card/index.wxml' );
	;__wxRoute = "sub-tile/common/components/coupon-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-tile/common/components/coupon-card/index.js";define("sub-tile/common/components/coupon-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../adapter/index.js"),r=e(require("../../../../utils/throttle.js")),s=e(require("../../../../pages/component_base_mix.js")),o=e(require("../../../../utils/mix.js")),n={data:{},properties:{status:{type:String},coupon:{type:Object,value:{}},index:{type:Number},bannerLength:{type:Number},userGroup:{type:Object,value:{}},activityType:{type:String,value:""}},observers:{coupon:function(){this.bindShowLog()}},methods:{mv:function(){this.triggerEvent("lx",{type:"view",bid:"b_waimai_8p8cxg2p_mv",custom:this.getLxCommonLab()})},islogon:function(){return!!(0,i.getStore)().getState().user.token||((0,i.Login)({afterLoginAction:"activity-page-refresh"}),!1)},onCardClick:(0,r.default)((function(){if(this.islogon()){var e=this.properties.coupon.activityUuid,t=void 0===e?"":e;this.triggerEvent("message",{type:"jumpPage",payload:{routeOptions:{activityUuid:t,activityType:"friendAssistance",clickFrom:"list"}}}),this.triggerEvent("lx",{type:"click",bid:"b_waimai_8p8cxg2p_mc",custom:this.getLxCommonLab()})}}),500),onGrayBtnClick:(0,r.default)((function(){this.toast({message:"当前奖励今日领取次数达上限，明日再来"}),this.btnClickLxReport()}),500),onBtnClick:(0,r.default)((function(){if(this.islogon()){var e=this.properties.coupon;this.triggerEvent("message",{type:"startTeam",payload:{activityUuid:e.activityUuid,isRedirect:!1,shareImg:e.share&&e.share.shareImg,shareText:e.share&&e.share.shareText}}),this.btnClickLxReport()}}),500),btnClickLxReport:function(){this.triggerEvent("lx",{type:"click",bid:"b_waimai_9uhzylxn_mc",custom:t({btn_type:"button"},this.getLxCommonLab())})},getLxCommonLab:function(){var e=this.properties.coupon||{},t=e.activityUuid,i=e.channelURLKey;return{task_id:-999,progress_state:e.reachDailyLimit?"tomorrow":"free",list_goods_position:this.properties.index+1,page_index:1,activity_id:t||"",coupon_id:i||""}},bindShowLog:function(){var e=this;this.showObservers&&this.showObservers.disconnect(),this.showObservers=[];try{this.showObservers=this.createIntersectionObserver(),this.showObservers.relativeTo(".page-container").relativeToViewport().observe(".coupon-card-item",(function(){e.mv(),e.showObservers.disconnect()}))}catch(e){console.error("监听模块曝光失败",e)}}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,o.default)(n,s.default));
},{isPage:false,isComponent:true,currentFile:'sub-tile/common/components/coupon-card/index.js'});require("sub-tile/common/components/coupon-card/index.js");