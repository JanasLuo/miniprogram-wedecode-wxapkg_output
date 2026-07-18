$gwx71_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_6 || [];
function gz$gwx71_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([3,'onGoHome'])
Z([3,'onNavBack'])
Z([[7],[3,'customNavbarData']])
Z([1,true])
Z([[7],[3,'backPopVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_6=true;
var x=['./pages/marketing/socialSink/index/components/navBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_6_1()
var x5=_mz(z,'nav-bar',['bindgetnavinfo',0,'bindtriggergohome',1,'bindtriggernavback',1,'navBarData',2],[],e,s,gg)
_(r,x5)
var o6=_mz(z,'popup',['noClose',4,'show',1],[],e,s,gg)
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/socialSink/index/components/navBar/index.wxml'] = [$gwx71_XC_6, './pages/marketing/socialSink/index/components/navBar/index.wxml'];else __wxAppCode__['pages/marketing/socialSink/index/components/navBar/index.wxml'] = $gwx71_XC_6( './pages/marketing/socialSink/index/components/navBar/index.wxml' );
	;__wxRoute = "pages/marketing/socialSink/index/components/navBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/socialSink/index/components/navBar/index.js";define("pages/marketing/socialSink/index/components/navBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component"),a=require("../../../../../../common/navigator"),t=require("../../../../../../config-api"),o=function(e){if(e&&e.__esModule)return e;var a={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(a[t]=e[t]);return a.default=e,a}(require("../../../../../../common/localStorage")),i=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../utils/JDReport"));new e.JDComponent({properties:{query:{type:Object,value:{}},retainPopUpInfo:{type:Object,value:{}}},data:{customNavbarData:{capsuleType:"return",backgroundValue:"rgba(255, 255, 255, 0)",isCustom:!0,isCustomNavBack:!0,isCustomGoHome:!0},backPopVisible:!1,gotoExchangePopVisible:!1,backPopBgImage:"https://img14.360buyimg.com/imagetools/jfs/t1/95284/25/32789/380852/639055dcE7329f0c7/614e2788e15ffadd.png"},observers:{},methods:{setNavInfo:function(e){var a=e.detail,t=a.statusBarHeight,o=a.capsuleMarginTop;this.setData({statusBarHeight:t,capsuleMarginTop:o})},onNavBack:function(){this.setData({popType:"back"}),this.showBackModal()},onGoHome:function(){this.setData({popType:"home"}),this.showBackModal()},showBackModal:function(){var e=this,a=this.properties.retainPopUpInfo;if(a){var t=a.count,s=void 0===t?0:t;o.get("socialSink_backPop_count","0").then(function(a){var t=Number(a||0);if(t<s){e.setData({backPopVisible:!0}),i.default.exposure({eid:"W_jdgwxcx_sjhpd_staywindowExpo",eparam:{}});var n=new Date((new Date).setHours(0,0,0,0)+864e5-1);o.set("socialSink_backPop_count",t+1,{expire:n})}else e.goBack()}).catch(function(a){e.goBack()})}else this.goBack()},onClosePopBtn:function(){i.default.click({eid:"W_jdgwxcx_sjhpd_staywindowclose",eparam:{}}),this.setData({backPopVisible:!1}),this.goBack()},onCanclePopBtn:function(){i.default.click({eid:"W_jdgwxcx_sjhpd_staywindowleave",eparam:{}}),this.setData({backPopVisible:!1}),this.goBack()},onOkPopBtn:function(){i.default.click({eid:"W_jdgwxcx_sjhpd_staywindowstay",eparam:{}}),this.setData({backPopVisible:!1})},goBack:function(){var e=this.data,o=e.popType;"dandanfan"===e.query.source?(0,a.goto)((0,t.getHomePage)()):"back"===o?wx.navigateBack():(0,a.goto)((0,t.getHomePage)())}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/socialSink/index/components/navBar/index.js'});require("pages/marketing/socialSink/index/components/navBar/index.js");