$gwx46_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_70 || [];
function gz$gwx46_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'group-info'])
Z([[6],[[7],[3,'skuInfo']],[3,'groupAssistanceUsers']])
Z([[6],[[7],[3,'skuInfo']],[3,'groupLimitCount']])
Z([1,false])
Z([1,28])
Z([3,'addGroup'])
Z([3,'group-btn'])
Z([3,'hover'])
Z([3,'onTimeEnd'])
Z([[6],[[7],[3,'skuInfo']],[3,'canBuy']])
Z([[6],[[7],[3,'skuInfo']],[3,'groupExpireTime']])
Z([1,0])
Z([3,'group-buy-btn'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_70=true;
var x=['./pepper/pages/goodDetail/components/groupAddWechatGroup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_70_1()
var eDJB=_n('view')
_rz(z,eDJB,'class',0,e,s,gg)
var bEJB=_mz(z,'groupAvatar',['avatarList',1,'groupSize',1,'isAddIcon',2,'marginLeft',3],[],e,s,gg)
_(eDJB,bEJB)
var oFJB=_mz(z,'view',['bindtap',5,'class',1,'hoverClass',2],[],e,s,gg)
var xGJB=_mz(z,'goodItemCountdown',['isMillisecond',-1,'isSingleMillsecond',-1,'bindonGoodTimeEnd',8,'canBuy',1,'endTime',2,'limitHours',3,'timeStyle',4],[],e,s,gg)
_(oFJB,xGJB)
_(eDJB,oFJB)
_(r,eDJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/goodDetail/components/groupAddWechatGroup/index.wxml'] = [$gwx46_XC_70, './pepper/pages/goodDetail/components/groupAddWechatGroup/index.wxml'];else __wxAppCode__['pepper/pages/goodDetail/components/groupAddWechatGroup/index.wxml'] = $gwx46_XC_70( './pepper/pages/goodDetail/components/groupAddWechatGroup/index.wxml' );
	;__wxRoute = "pepper/pages/goodDetail/components/groupAddWechatGroup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/goodDetail/components/groupAddWechatGroup/index.js";define("pepper/pages/goodDetail/components/groupAddWechatGroup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../../../@babel/runtime/helpers/interopRequireWildcard").default)(require("../../../../services/statistics/lx/good"));Component({properties:{skuInfo:{type:Object,value:null},groupCheck:{type:Number,value:1}},data:{},attached:function(){var e=(this.properties.skuInfo||{}).groupTaskProgressInfo;t.default.commonReport(t.LxGoodIds.groupJoinBtnMV,{data:{button_type:{data:{button_type:30===e.stepStatus?1:0}}}})},methods:{onTimeEnd:function(){this.triggerEvent("onTimeEnd")},addGroup:function(){var e=(this.properties.skuInfo||{}).groupTaskProgressInfo;this.triggerEvent("goWechatGroup"),t.default.commonReport(t.LxGoodIds.groupJoinBtnMC,{data:{button_type:30===e.stepStatus?1:0}})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/goodDetail/components/groupAddWechatGroup/index.js'});require("pepper/pages/goodDetail/components/groupAddWechatGroup/index.js");