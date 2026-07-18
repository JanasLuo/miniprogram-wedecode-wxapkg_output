$gwx1_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_11 || [];
function gz$gwx1_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'点歌人数达到上限,请稍后再试'])
Z([1,true])
Z([3,'0'])
Z([[7],[3,'modalShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_11=true;
var x=['./modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_11_1()
var tKC=_mz(z,'tms-dialog',['bind:on-confirm',0,'content',1,'customConfirm',1,'duration',2,'show',3],[],e,s,gg)
_(r,tKC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml'] = [$gwx1_XC_11, './modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml'];else __wxAppCode__['modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml'] = $gwx1_XC_11( './modules/aiquting/components/orderlimitdialog/orderlimitdialog.wxml' );
	;__wxRoute = "modules/aiquting/components/orderlimitdialog/orderlimitdialog";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/orderlimitdialog/orderlimitdialog.js";define("modules/aiquting/components/orderlimitdialog/orderlimitdialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var o=null;Component({behaviors:[],properties:{},data:{modalShow:!1},created:function(){},attached:function(){},detached:function(){console.log("~~~orderlimitdialog detached"),clearInterval(o)},pageLifetimes:{hide:function(){console.log("~~~orderlimitdialog hide"),clearInterval(o)},show:function(){var r=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("~~~orderlimitdialog show"),r.getTimeInterVersion();case 2:case"end":return e.stop()}}),t)})))()}},methods:{getTimeInterVersion:function(){var r=this;this.getOrderedSongListVersion(),o&&clearInterval(o),o=setInterval(t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.getOrderedSongListVersion();case 1:case"end":return e.stop()}}),t)}))),5e3)},getOrderedSongListVersion:function(){var n=this;return t(e.default.mark((function t(){var o,a,i,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o={},(a=wx.getStorageSync("ordersong.leaseTime"))&&(o.leaseTime=a),e.next=6,r.default.getOrderedSongListVersion(o);case 6:i=e.sent,n.triggerEvent("updateVersion",i),wx.setStorageSync("ordersong.leaseTime",i.leaseTime),n.setData({modalShow:!1}),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(0),s=e.t0.errCode,16e3===(void 0===s?0:s)&&n.setData({modalShow:!0});case 16:case"end":return e.stop()}}),t,null,[[0,12]])})))()},closeModal:function(){}},tmsAutoReport:!0,tmsReportEvents:[{name:"closeModal",type:"bind:on-confirm"}],tmsComponentName:"orderlimitdialog"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/orderlimitdialog/orderlimitdialog.js'});require("modules/aiquting/components/orderlimitdialog/orderlimitdialog.js");