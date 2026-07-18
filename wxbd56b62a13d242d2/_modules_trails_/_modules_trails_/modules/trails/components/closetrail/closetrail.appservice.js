$gwx17_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_0 || [];
function gz$gwx17_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'closeMaskShow']])
Z([3,'cancelCloseTrail'])
Z([3,'close-mask'])
Z([1,false])
Z([[7],[3,'settingCard']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_0=true;
var x=['./modules/trails/components/closetrail/closetrail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_0_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,3,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(xC,fE)
}
var oD=_v()
_(r,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/components/closetrail/closetrail.wxml'] = [$gwx17_XC_0, './modules/trails/components/closetrail/closetrail.wxml'];else __wxAppCode__['modules/trails/components/closetrail/closetrail.wxml'] = $gwx17_XC_0( './modules/trails/components/closetrail/closetrail.wxml' );
	;__wxRoute = "modules/trails/components/closetrail/closetrail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/components/closetrail/closetrail.js";define("modules/trails/components/closetrail/closetrail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../TrailsModel"));function n(e){return e&&e.__esModule?e:{default:e}}var r=getApp({allowDefault:!0}).tms;Component({properties:{closeMaskShow:{type:Boolean,value:!0},settingCard:{type:Boolean,value:!1},wecarId:{type:String,value:""}},data:{selected:!1},methods:{cancelCloseTrail:function(){this.setData({closeMaskShow:!1})},confirmCloseTrail:function(){var n=this;return t(e.default.mark((function t(){var o,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"加载中"}),e.prev=1,e.next=4,r.getCarManager().getCarList();case 4:return o=e.sent,s=n.data.wecarId,i=o.find((function(e){return e.wecarId===s})),e.next=9,a.default.setTrailSetting({channel:i.channel,switchStat:3,wecarId:s}).then((function(e){var t=e.errorCode;wx.hideLoading(),0===t?wx.navigateBack():wx.showToast({title:"加载失败",icon:"none"})}));case 9:e.next=15;break;case 11:e.prev=11,e.t0=e.catch(1),wx.hideLoading(),wx.showToast({title:"加载失败",icon:"none"});case 15:n.setData({closeMaskShow:!1});case 16:case"end":return e.stop()}}),t,null,[[1,11]])})))()},clickCloseTrail:function(){this.setData({closeMaskShow:!0,settingCard:!1})},clickCancelSetting:function(){this.setData({settingCard:!1})}}});
},{isPage:false,isComponent:true,currentFile:'modules/trails/components/closetrail/closetrail.js'});require("modules/trails/components/closetrail/closetrail.js");