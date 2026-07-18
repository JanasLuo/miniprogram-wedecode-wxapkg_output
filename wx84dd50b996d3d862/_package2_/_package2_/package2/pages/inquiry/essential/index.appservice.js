$gwx6_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_21 || [];
function gz$gwx6_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_21=true;
var x=['./package2/pages/inquiry/essential/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package2/pages/inquiry/essential/index.wxml'] = [$gwx6_XC_21, './package2/pages/inquiry/essential/index.wxml'];else __wxAppCode__['package2/pages/inquiry/essential/index.wxml'] = $gwx6_XC_21( './package2/pages/inquiry/essential/index.wxml' );
	;__wxRoute = "package2/pages/inquiry/essential/index";__wxRouteBegin = true;__wxAppCurrentFile__="package2/pages/inquiry/essential/index.js";define("package2/pages/inquiry/essential/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../requests/request"),t=require("../../../../utils/util.js"),e=["1.0L（含）以下","1.0~1.6L（含）","1.6~2.0L（含）","2.0~2.5L（含）","2.5~3.0L（含）","3.0~4.0L（含）","4.0以上"],s=["家用6座以下","家用6座及以上"];Page({data:{},onLoad:function(a){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_tools_inquiry_buycar_ess_pv",a);var t=a.params;t&&(t=JSON.parse(t)),this.setData({params:t}),this.buyCalculator()},onShow:function(){try{getApp().ah_stat().pvBegin("package2/pages/inquiry/essential/index")}catch(a){}var a=this.data.params,t=getCurrentPages(),e=t[t.length-1];e.data.displacementType&&e.data.displacementType!=a.data.displacementType&&(this.data.params.data.displacementType=e.data.displacementType,this.buyCalculator(),this.data.displacementType=""),e.data.seatType&&e.data.seatType!=a.data.seatType&&(this.data.params.data.seatType=e.data.seatType,this.buyCalculator(),this.data.seatType="")},onHide:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/essential/index",{seriesid:this.data.seriesid})}catch(a){}},onUnload:function(){try{getApp().ah_stat().pvEnd("package2/pages/inquiry/essential/index",{seriesid:this.data.seriesid})}catch(a){}},buyCalculator:function(){var n=this,i=this.data.params,p=parseInt(i.data.displacementType),r=parseInt(i.data.seatType);this.setData({displacementTypeLabel:e[p-1],seatTypeLabel:s[r-1]});var d=getCurrentPages();d[d.length-2].setData({paramsReturn:i}),a.buyCalculator(i).then((function(a){console.log(a);var e=a.data;n.setData({purchaseTax:t.outputdollars(e.needCost.purchaseTax),consumptionTax:t.outputdollars(e.needCost.consumptionTax),licenseTax:t.outputdollars(e.needCost.licenseTax),usageTax:t.outputdollars(e.needCost.usageTax),trafficInsurance:t.outputdollars(e.needCost.trafficInsurance)})})).catch((function(a){wx.hideToast()}))},itemTap:function(a){console.log(a);var t=a.currentTarget.dataset.type,n="",i=[],p=0,r=this.data.params,d=parseInt(r.data.displacementType),c=parseInt(r.data.seatType),u="";"usageTax"==t?(n="车船使用税",i=e,p=d-1,u="displacementType"):"trafficInsurance"==t&&(n="交通事故责任强制保险",i=s,p=c-1,u="seatType"),i=i.join(","),wx.navigateTo({url:"/package2/pages/inquiry/select/index?seriesid=".concat(this.data.seriesid,"&selindex=").concat(p,"&pagename=").concat(n,"&listdata=").concat(i,"&typename=").concat(u)})}});
},{isPage:true,isComponent:true,currentFile:'package2/pages/inquiry/essential/index.js'});require("package2/pages/inquiry/essential/index.js");